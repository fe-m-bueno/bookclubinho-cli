"""Seed and remove one disposable Bookclubinho CLI user in the real E2E DB."""

from __future__ import annotations

import argparse
import asyncio
import json
import os
import uuid
from pathlib import Path

from sqlalchemy import delete

from app.core.security import hash_password
from app.db.engine import AsyncSessionLocal, engine
from app.db.models.badge import UserBadge
from app.db.models.group import Group
from app.db.models.user import User
from app.services.pat import create_token


async def seed(output: Path) -> None:
    suffix = uuid.uuid4().hex[:10]
    user = User(
        email=f"cli-e2e-{suffix}@example.com",
        username=f"cli_e2e_{suffix}",
        display_name="CLI E2E User",
        hashed_password=hash_password("Disposable!2026"),
        auth_provider="local",
        email_verified=True,
        is_active=True,
        onboarding_completed=True,
        timezone="America/Sao_Paulo",
    )
    async with AsyncSessionLocal() as session:
        session.add(user)
        await session.flush()
        _row, raw = await create_token(session, user.id, "bookclubinho-cli-e2e")
        await session.commit()

    output.write_text(
        json.dumps({"email": user.email, "token": raw, "user_id": str(user.id)}),
        encoding="utf-8",
    )
    os.chmod(output, 0o600)


async def cleanup(user_id: uuid.UUID) -> None:
    async with AsyncSessionLocal() as session:
        # The API soft-deletes groups; remove disposable rows physically before
        # deleting their creator so the non-cascading created_by FK is satisfied.
        await session.execute(delete(Group).where(Group.created_by == user_id))
        await session.execute(delete(UserBadge).where(UserBadge.user_id == user_id))
        await session.execute(delete(User).where(User.id == user_id))
        await session.commit()


async def main() -> None:
    parser = argparse.ArgumentParser()
    subparsers = parser.add_subparsers(dest="command", required=True)
    seed_parser = subparsers.add_parser("seed")
    seed_parser.add_argument("--output", type=Path, required=True)
    cleanup_parser = subparsers.add_parser("cleanup")
    cleanup_parser.add_argument("--user-id", type=uuid.UUID, required=True)
    arguments = parser.parse_args()
    try:
        if arguments.command == "seed":
            await seed(arguments.output)
        else:
            await cleanup(arguments.user_id)
    finally:
        await engine.dispose()


if __name__ == "__main__":
    asyncio.run(main())

from datetime import datetime, timezone
from pathlib import Path
import sqlite3


def _connect(db_path: Path) -> sqlite3.Connection:
    db_path.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(db_path)
    conn.row_factory = sqlite3.Row
    return conn


def init_db(db_path: Path) -> None:
    """Create application tables if they do not already exist."""
    with _connect(db_path) as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS inquiries (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL,
                company TEXT,
                service TEXT,
                message TEXT NOT NULL,
                created_at TEXT NOT NULL
            )
            """
        )
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS newsletter_subscribers (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                email TEXT NOT NULL UNIQUE,
                created_at TEXT NOT NULL
            )
            """
        )
        conn.commit()


def save_inquiry(
    db_path: Path,
    *,
    name: str,
    email: str,
    company: str | None,
    service: str | None,
    message: str,
) -> tuple[int, str]:
    created_at = datetime.now(timezone.utc).isoformat()
    with _connect(db_path) as conn:
        cursor = conn.execute(
            """
            INSERT INTO inquiries (name, email, company, service, message, created_at)
            VALUES (?, ?, ?, ?, ?, ?)
            """,
            (name, email.lower(), company or None, service or None, message, created_at),
        )
        conn.commit()
        return int(cursor.lastrowid), created_at


def save_newsletter_subscriber(db_path: Path, email: str) -> bool:
    """Return True when newly subscribed, False if already present."""
    created_at = datetime.now(timezone.utc).isoformat()
    normalized = email.lower()
    with _connect(db_path) as conn:
        cursor = conn.execute(
            """
            INSERT OR IGNORE INTO newsletter_subscribers (email, created_at)
            VALUES (?, ?)
            """,
            (normalized, created_at),
        )
        conn.commit()
        return cursor.rowcount > 0

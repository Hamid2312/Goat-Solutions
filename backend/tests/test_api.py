from pathlib import Path
from fastapi.testclient import TestClient
import pytest

from app.config import settings
from app.main import create_app


@pytest.fixture()
def client(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> TestClient:
    db_file = tmp_path / "test_goat_solutions.db"
    monkeypatch.setattr(settings, "database_path", db_file)
    app = create_app()
    with TestClient(app) as test_client:
        yield test_client


def test_root_endpoint(client: TestClient) -> None:
    response = client.get("/")
    assert response.status_code == 200
    body = response.json()
    assert body["service"] == settings.app_name
    assert body["docs"] == "/docs"


def test_health_endpoint(client: TestClient) -> None:
    response = client.get("/api/health")
    assert response.status_code == 200
    body = response.json()
    assert body["status"] == "ok"
    assert body["version"] == settings.app_version


def test_services_endpoint(client: TestClient) -> None:
    response = client.get("/api/services")
    assert response.status_code == 200
    services = response.json()
    assert len(services) == 4
    assert services[0]["id"] == "web-platforms"


def test_contact_submission_persists(client: TestClient) -> None:
    payload = {
        "name": "Alex Morgan",
        "email": "alex@example.com",
        "company": "Northstar Labs",
        "service": "Web Platforms & SaaS",
        "message": "We would like to discuss rebuilding our customer portal.",
    }
    response = client.post("/api/contact", json=payload)
    assert response.status_code == 201
    body = response.json()
    assert body["id"] == 1
    assert "created_at" in body


def test_contact_validation_rejects_short_message(client: TestClient) -> None:
    payload = {
        "name": "Alex",
        "email": "not-an-email",
        "message": "Hi",
    }
    response = client.post("/api/contact", json=payload)
    assert response.status_code == 422


def test_newsletter_handles_duplicates(client: TestClient) -> None:
    first = client.post("/api/newsletter", json={"email": "team@example.com"})
    assert first.status_code == 201
    assert first.json()["already_subscribed"] is False

    second = client.post("/api/newsletter", json={"email": "TEAM@example.com"})
    assert second.status_code == 201
    assert second.json()["already_subscribed"] is True

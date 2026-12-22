from collections.abc import AsyncIterator
from contextlib import asynccontextmanager
import logging

from fastapi import APIRouter, FastAPI, status
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.data import SERVICES
from app.schemas import (
    ContactRequest,
    ContactResponse,
    HealthResponse,
    NewsletterRequest,
    NewsletterResponse,
    ServiceItem,
)
from app.storage import init_db, save_inquiry, save_newsletter_subscriber

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s %(levelname)s %(name)s: %(message)s",
)
logger = logging.getLogger("goat_solutions")


@asynccontextmanager
async def lifespan(_: FastAPI) -> AsyncIterator[None]:
    init_db(settings.database_path)
    logger.info("Initialized database at %s", settings.database_path)
    yield


def create_app() -> FastAPI:
    app = FastAPI(
        title=settings.app_name,
        version=settings.app_version,
        description="Backend API powering the Goat Solutions website.",
        lifespan=lifespan,
    )

    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.allowed_origins,
        allow_credentials=True,
        allow_methods=["GET", "POST", "OPTIONS"],
        allow_headers=["*"],
    )

    router = APIRouter(prefix=settings.api_prefix)

    @app.get("/", tags=["meta"])
    def root() -> dict[str, str]:
        return {
            "service": settings.app_name,
            "version": settings.app_version,
            "docs": "/docs",
            "health": f"{settings.api_prefix}/health",
        }

    @router.get("/health", response_model=HealthResponse, tags=["meta"])
    def health_check() -> HealthResponse:
        return HealthResponse(
            status="ok",
            service=settings.app_name,
            version=settings.app_version,
            environment=settings.environment,
        )

    @router.get("/services", response_model=list[ServiceItem], tags=["catalog"])
    def list_services() -> list[ServiceItem]:
        return SERVICES

    @router.post(
        "/contact",
        response_model=ContactResponse,
        status_code=status.HTTP_201_CREATED,
        tags=["inquiries"],
    )
    def submit_contact(payload: ContactRequest) -> ContactResponse:
        inquiry_id, created_at = save_inquiry(
            settings.database_path,
            name=payload.name,
            email=str(payload.email),
            company=payload.company,
            service=payload.service,
            message=payload.message,
        )
        logger.info("Saved contact inquiry id=%s", inquiry_id)
        return ContactResponse(
            id=inquiry_id,
            message="Thank you for reaching out. Our team will respond within one business day.",
            created_at=created_at,
        )

    @router.post(
        "/newsletter",
        response_model=NewsletterResponse,
        status_code=status.HTTP_201_CREATED,
        tags=["inquiries"],
    )
    def subscribe_newsletter(payload: NewsletterRequest) -> NewsletterResponse:
        created = save_newsletter_subscriber(settings.database_path, str(payload.email))
        if created:
            logger.info("New newsletter subscriber recorded")
            return NewsletterResponse(
                message="You're subscribed to updates from Goat Solutions.",
                already_subscribed=False,
            )
        return NewsletterResponse(
            message="This email is already subscribed to Goat Solutions updates.",
            already_subscribed=True,
        )

    app.include_router(router)
    return app


app = create_app()

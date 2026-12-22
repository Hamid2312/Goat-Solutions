from pydantic import BaseModel, ConfigDict, EmailStr, Field


class HealthResponse(BaseModel):
    status: str
    service: str
    version: str
    environment: str


class ServiceItem(BaseModel):
    id: str
    title: str
    category: str
    summary: str
    highlights: list[str]


class ContactRequest(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    name: str = Field(..., min_length=2, max_length=120)
    email: EmailStr
    company: str | None = Field(default=None, max_length=120)
    service: str | None = Field(default=None, max_length=80)
    message: str = Field(..., min_length=10, max_length=3000)


class ContactResponse(BaseModel):
    id: int
    message: str
    created_at: str


class NewsletterRequest(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    email: EmailStr


class NewsletterResponse(BaseModel):
    message: str
    already_subscribed: bool = False

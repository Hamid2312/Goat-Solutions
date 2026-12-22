from app.schemas import ServiceItem

SERVICES: list[ServiceItem] = [
    ServiceItem(
        id="web-platforms",
        title="Web Platforms & SaaS",
        category="Engineering",
        summary=(
            "Fast, accessible web applications built with modern React, Next.js, "
            "and resilient API architectures designed to scale with your business."
        ),
        highlights=[
            "Next.js App Router & TypeScript frontends",
            "Design systems & responsive UI engineering",
            "Performance, SEO & Core Web Vitals optimization",
        ],
    ),
    ServiceItem(
        id="backend-apis",
        title="Backend & API Architecture",
        category="Systems",
        summary=(
            "Clean, well-documented services powered by FastAPI and Python, "
            "engineered for reliability, security, and straightforward maintenance."
        ),
        highlights=[
            "REST APIs with OpenAPI documentation",
            "Database modeling & migration workflows",
            "Authentication, rate limiting & automated testing",
        ],
    ),
    ServiceItem(
        id="cloud-delivery",
        title="Cloud & Delivery Automation",
        category="Infrastructure",
        summary=(
            "Repeatable deployments, CI/CD pipelines, and observability practices "
            "that help engineering teams ship confidently."
        ),
        highlights=[
            "Containerized builds & environment parity",
            "Automated test & release pipelines",
            "Monitoring, logging & operational runbooks",
        ],
    ),
    ServiceItem(
        id="technical-advisory",
        title="Product & Technical Advisory",
        category="Strategy",
        summary=(
            "Pragmatic guidance on architecture reviews, MVP scoping, and modernization "
            "roadmaps aligned with measurable business outcomes."
        ),
        highlights=[
            "Architecture & codebase audits",
            "MVP scoping & delivery roadmaps",
            "Team enablement & engineering standards",
        ],
    ),
]

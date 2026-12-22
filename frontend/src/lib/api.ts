export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  highlights: string[];
}

export interface HealthResponse {
  status: string;
  service: string;
  version: string;
  environment: string;
}

export interface ContactPayload {
  name: string;
  email: string;
  company?: string;
  service?: string;
  message: string;
}

export interface ContactResponse {
  id: number;
  message: string;
  created_at: string;
}

export interface NewsletterResponse {
  message: string;
  already_subscribed: boolean;
}

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") || "http://127.0.0.1:8000";

export const FALLBACK_SERVICES: ServiceItem[] = [
  {
    id: "web-platforms",
    title: "Web Platforms & SaaS",
    category: "Engineering",
    summary:
      "Fast, accessible web applications built with modern React, Next.js, and resilient API architectures designed to scale with your business.",
    highlights: [
      "Next.js App Router & TypeScript frontends",
      "Design systems & responsive UI engineering",
      "Performance, SEO & Core Web Vitals optimization",
    ],
  },
  {
    id: "backend-apis",
    title: "Backend & API Architecture",
    category: "Systems",
    summary:
      "Clean, well-documented services powered by FastAPI and Python, engineered for reliability, security, and straightforward maintenance.",
    highlights: [
      "REST APIs with OpenAPI documentation",
      "Database modeling & migration workflows",
      "Authentication, rate limiting & automated testing",
    ],
  },
  {
    id: "cloud-delivery",
    title: "Cloud & Delivery Automation",
    category: "Infrastructure",
    summary:
      "Repeatable deployments, CI/CD pipelines, and observability practices that help engineering teams ship confidently.",
    highlights: [
      "Containerized builds & environment parity",
      "Automated test & release pipelines",
      "Monitoring, logging & operational runbooks",
    ],
  },
  {
    id: "technical-advisory",
    title: "Product & Technical Advisory",
    category: "Strategy",
    summary:
      "Pragmatic guidance on architecture reviews, MVP scoping, and modernization roadmaps aligned with measurable business outcomes.",
    highlights: [
      "Architecture & codebase audits",
      "MVP scoping & delivery roadmaps",
      "Team enablement & engineering standards",
    ],
  },
];

async function extractErrorMessage(response: Response): Promise<string> {
  try {
    const data = await response.json();
    if (typeof data?.detail === "string") {
      return data.detail;
    }
    if (Array.isArray(data?.detail) && data.detail.length > 0) {
      const first = data.detail[0];
      const field = Array.isArray(first?.loc) ? first.loc[first.loc.length - 1] : null;
      return field ? `${String(field)}: ${first.msg}` : String(first.msg);
    }
  } catch {
    // Fall through to generic status message.
  }
  return `Request failed with status ${response.status}.`;
}

export async function fetchHealth(): Promise<HealthResponse> {
  const response = await fetch(`${API_BASE_URL}/api/health`, {
    cache: "no-store",
  });
  if (!response.ok) {
    throw new Error(await extractErrorMessage(response));
  }
  return response.json();
}

export async function fetchServices(): Promise<ServiceItem[]> {
  const response = await fetch(`${API_BASE_URL}/api/services`, {
    cache: "no-store",
  });
  if (!response.ok) {
    throw new Error(await extractErrorMessage(response));
  }
  return response.json();
}

export async function submitContact(payload: ContactPayload): Promise<ContactResponse> {
  const response = await fetch(`${API_BASE_URL}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    throw new Error(await extractErrorMessage(response));
  }
  return response.json();
}

export async function subscribeNewsletter(email: string): Promise<NewsletterResponse> {
  const response = await fetch(`${API_BASE_URL}/api/newsletter`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });
  if (!response.ok) {
    throw new Error(await extractErrorMessage(response));
  }
  return response.json();
}

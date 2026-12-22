"use client";

import { useEffect, useState } from "react";
import { fetchHealth } from "@/lib/api";

type ApiState = "checking" | "online" | "offline";

export function ApiStatusBadge() {
  const [status, setStatus] = useState<ApiState>("checking");
  const [version, setVersion] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetchHealth()
      .then((data) => {
        if (!active) return;
        setStatus("online");
        setVersion(data.version);
      })
      .catch(() => {
        if (!active) return;
        setStatus("offline");
      });

    return () => {
      active = false;
    };
  }, []);

  if (status === "online") {
    return (
      <span className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-medium text-teal-800">
        <span className="h-2 w-2 rounded-full bg-teal-600" aria-hidden="true" />
        Backend API online{version ? ` · v${version}` : ""}
      </span>
    );
  }

  if (status === "offline") {
    return (
      <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600">
        <span className="h-2 w-2 rounded-full bg-amber-500" aria-hidden="true" />
        API offline · Demo mode
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-500">
      <span className="h-2 w-2 animate-pulse rounded-full bg-slate-300" aria-hidden="true" />
      Checking API status…
    </span>
  );
}

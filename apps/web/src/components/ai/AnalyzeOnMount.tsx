"use client";

import { useEffect } from "react";

export function AnalyzeOnMount() {
  useEffect(() => {
    fetch("/api/agent/analyze", { method: "POST" }).catch(() => {});
  }, []);

  return null;
}

"use client";

import { useEffect, useState, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import type { AiSuggestion } from "@sbi/shared";
import { DEMO_SUGGESTIONS } from "@/lib/demo-data";
import { ProactiveSuggestionsList } from "./ProactiveSuggestionCard";

export function ProactiveSuggestionsWidget() {
  const [suggestions, setSuggestions] = useState<AiSuggestion[]>([]);
  const [demoMode, setDemoMode] = useState(false);

  const fetchSuggestions = useCallback(async () => {
    try {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        setDemoMode(true);
        setSuggestions(DEMO_SUGGESTIONS);
        return;
      }

      const { data, error } = await supabase
        .from("ai_suggestions")
        .select("*")
        .eq("user_id", user.id)
        .eq("status", "pending")
        .order("created_at", { ascending: false });

      if (error || !data?.length) {
        setSuggestions(DEMO_SUGGESTIONS);
        setDemoMode(true);
      } else {
        setSuggestions(data as AiSuggestion[]);
      }
    } catch {
      setSuggestions(DEMO_SUGGESTIONS);
      setDemoMode(true);
    }
  }, []);

  useEffect(() => {
    fetchSuggestions();

    try {
      const supabase = createClient();
      const channel = supabase
        .channel("ai_suggestions")
        .on(
          "postgres_changes",
          { event: "*", schema: "public", table: "ai_suggestions" },
          () => fetchSuggestions()
        )
        .subscribe();

      return () => {
        supabase.removeChannel(channel);
      };
    } catch {
      // Demo mode — no realtime
    }
  }, [fetchSuggestions]);

  const handleDismiss = async (id: string) => {
    if (!demoMode) {
      try {
        const supabase = createClient();
        await supabase.from("ai_suggestions").update({ status: "dismissed" }).eq("id", id);
      } catch {
        // ignore
      }
    }
    setSuggestions((prev) => prev.filter((s) => s.id !== id));
  };

  const handleAccept = async (id: string) => {
    if (!demoMode) {
      try {
        const supabase = createClient();
        await supabase.from("ai_suggestions").update({ status: "accepted" }).eq("id", id);
        await fetch("/api/auth/audit", {
          method: "POST",
          body: JSON.stringify({ action: "suggestion_accepted", metadata: { id } }),
        });
      } catch {
        // ignore
      }
    }
  };

  return (
    <ProactiveSuggestionsList
      suggestions={suggestions}
      onDismiss={handleDismiss}
      onAccept={handleAccept}
    />
  );
}

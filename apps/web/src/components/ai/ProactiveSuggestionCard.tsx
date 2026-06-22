"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { X, Sparkles, Home, GraduationCap, TrendingUp } from "lucide-react";
import type { AiSuggestion } from "@sbi/shared";

const iconMap = {
  investment: TrendingUp,
  fd: TrendingUp,
  mf_sip: TrendingUp,
  home_loan: Home,
  education_planning: GraduationCap,
};

interface ProactiveSuggestionCardProps {
  suggestion: AiSuggestion;
  onDismiss?: (id: string) => void;
  onAccept?: (id: string) => void;
}

export function ProactiveSuggestionCard({
  suggestion,
  onDismiss,
  onAccept,
}: ProactiveSuggestionCardProps) {
  const router = useRouter();
  const Icon = iconMap[suggestion.suggestion_type as keyof typeof iconMap] || Sparkles;

  const handleAccept = () => {
    onAccept?.(suggestion.id);
    router.push(suggestion.cta_route);
  };

  return (
    <div className="sbi-card p-5 border-l-4 border-[var(--sbi-magenta)] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--sbi-purple-light)] rounded-full -translate-y-1/2 translate-x-1/2 opacity-50" />
      <div className="relative flex items-start gap-4">
        <div className="w-12 h-12 rounded-full bg-[var(--sbi-purple-light)] flex items-center justify-center shrink-0">
          <Icon size={24} className="text-[var(--sbi-purple)]" />
        </div>
        <div className="flex-1">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--sbi-magenta)]">
                AI Insight
              </span>
              <h3 className="font-semibold text-gray-900 mt-0.5">{suggestion.title}</h3>
            </div>
            <button
              onClick={() => onDismiss?.(suggestion.id)}
              className="text-gray-400 hover:text-gray-600 p-1"
            >
              <X size={16} />
            </button>
          </div>
          <p className="text-sm text-gray-600 mt-1">{suggestion.body}</p>
          <div className="flex gap-3 mt-3">
            <button
              onClick={handleAccept}
              className="bg-[var(--sbi-purple)] text-white text-sm px-4 py-2 rounded-full hover:opacity-90"
            >
              {suggestion.cta_label}
            </button>
            <button
              onClick={() => onDismiss?.(suggestion.id)}
              className="text-sm text-gray-500 hover:text-gray-700"
            >
              Remind me later
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ProactiveSuggestionsListProps {
  suggestions: AiSuggestion[];
  onDismiss: (id: string) => void;
  onAccept: (id: string) => void;
}

export function ProactiveSuggestionsList({
  suggestions,
  onDismiss,
  onAccept,
}: ProactiveSuggestionsListProps) {
  if (suggestions.length === 0) return null;

  return (
    <div className="space-y-3 mb-6">
      {suggestions.map((s) => (
        <ProactiveSuggestionCard
          key={s.id}
          suggestion={s}
          onDismiss={onDismiss}
          onAccept={onAccept}
        />
      ))}
    </div>
  );
}

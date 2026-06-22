"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { formatINR } from "@sbi/shared";

interface MaskedAmountProps {
  amount: number;
  className?: string;
  defaultVisible?: boolean;
}

export function MaskedAmount({
  amount,
  className = "",
  defaultVisible = false,
}: MaskedAmountProps) {
  const [visible, setVisible] = useState(defaultVisible);

  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span>{visible ? formatINR(amount) : "₹XXXX.XX"}</span>
      <button
        type="button"
        onClick={() => setVisible(!visible)}
        className="text-current opacity-70 hover:opacity-100"
      >
        {visible ? <EyeOff size={16} /> : <Eye size={16} />}
      </button>
    </span>
  );
}

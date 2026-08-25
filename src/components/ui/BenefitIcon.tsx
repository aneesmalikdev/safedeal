"use client";

import { Clock, FileText, Shield } from "@phosphor-icons/react";
import type { ComponentType } from "react";

import type { BenefitIcon as BenefitIconName } from "@/lib/site";

const icons: Record<
  BenefitIconName,
  ComponentType<{ size?: number; weight?: "regular" }>
> = {
  clock: Clock,
  fileText: FileText,
  shield: Shield,
};

export function BenefitIcon({ name }: { name: BenefitIconName }) {
  const Icon = icons[name];

  return (
    <span aria-hidden="true">
      <Icon size={28} weight="regular" />
    </span>
  );
}

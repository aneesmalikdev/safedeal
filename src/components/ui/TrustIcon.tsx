"use client";

import { Lock, Users } from "@phosphor-icons/react";
import type { ComponentType } from "react";

import type { TrustIconName } from "@/lib/site";

const icons: Record<
  TrustIconName,
  ComponentType<{ size?: number; weight?: "regular" }>
> = {
  users: Users,
  lock: Lock,
};

export function TrustIcon({ name }: { name: TrustIconName }) {
  const Icon = icons[name];

  return (
    <span aria-hidden="true">
      <Icon size={28} weight="regular" />
    </span>
  );
}

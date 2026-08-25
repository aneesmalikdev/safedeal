"use client";

import {
  BookOpen,
  PencilSimple,
  Shield,
  Tag,
  UploadSimple,
} from "@phosphor-icons/react";
import type { ComponentType } from "react";

import type { AgentIconName } from "@/lib/site";

const icons: Record<
  AgentIconName | "book",
  ComponentType<{ size?: number; weight?: "regular" }>
> = {
  upload: UploadSimple,
  tag: Tag,
  shield: Shield,
  pencil: PencilSimple,
  book: BookOpen,
};

export function AgentIcon({
  name,
  size = 28,
}: {
  name: AgentIconName | "book";
  size?: number;
}) {
  const Icon = icons[name];

  return (
    <span aria-hidden="true">
      <Icon size={size} weight="regular" />
    </span>
  );
}

import Link from "next/link";
import type { ReactNode } from "react";
import type { Person } from "@/lib/types";
import { displayName } from "@/lib/genealogy";

export function PersonLink({ person, children }: { person: Person; children?: ReactNode }) {
  return <Link href={`/nguoi/${person.id}`}>{children ?? displayName(person)}</Link>;
}

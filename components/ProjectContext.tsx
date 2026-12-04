"use client";
import { createContext, useContext, type ReactNode } from "react";
import type { Project } from "@/lib/projects";

const Ctx = createContext<Project | null>(null);
export const useProject = () => useContext(Ctx)!;
export function ProjectProvider({ p, children }: { p: Project; children: ReactNode }) {
  return <Ctx.Provider value={p}>{children}</Ctx.Provider>;
}

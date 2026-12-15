import type { Metadata } from "next";
import { CaseStudy } from "@/components/case-study/CaseStudy";
import { getProject } from "@/lib/projects-data";

const project = getProject("sqlscope");

export const metadata: Metadata = {
    title: `${project.name} — Case Study | Krishnan K`,
    description: project.summary,
};

export default function SqlScopeCaseStudy() {
    return <CaseStudy slug="sqlscope" />;
}

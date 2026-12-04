import ProjectPage from "@/components/ProjectPage";
import { projects } from "@/lib/projects";
import { projectMeta, projectLd } from "@/lib/meta";

const p = projects.vida;
export const metadata = projectMeta(p);

export default function Page() {
  return (
    <>
      <ProjectPage p={p} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(projectLd(p)) }} />
    </>
  );
}

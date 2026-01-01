// app/projects/[slug]/page.js
import { getAllProjects, getSingleProject } from "@/services/project"; // Assume this function exists
import ProjectDetailsClient from "./_components/ProjectDetailsClient";

// Function to generate static params (slugs)
export async function generateStaticParams() {
  try {
    const res = await getAllProjects([{ name: "limit", value: 5000000 }]);
    const projects = res?.data || [];
    return projects.map((p) => ({ slug: String(p?._id) }));
  } catch (err) {
    console.warn("generateStaticParams failed:", err);
    // Returning an empty array lets the build continue; note: static export will still fail if Server Actions are used anywhere in the app
    return [];
  }
}

const ProjectDetailsPage = async ({ params }) => {
  const project = await getSingleProject(params.slug);

  if (!project || !project.success) {
    return <div>Error loading project details.</div>;
  }

  return (
    <div>
      {/* Render the client component and pass the project data */}
      <ProjectDetailsClient project={project} />
    </div>
  );
};

export default ProjectDetailsPage;

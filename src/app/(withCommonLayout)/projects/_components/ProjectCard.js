// _components/ProjectCard.js
"use client";
import Image from "next/image";
import Link from "next/link";
import {
  Github,
  ExternalLink,
  Calendar,
  Code2,
  ExternalLinkIcon,
  GithubIcon,
} from "lucide-react";
import MyMotion from "@/ui/MyMotion";

export default function ProjectCard({ project }) {
  return (
    <div className="group relative bg-secondary backdrop-blur-2xl border border-white/20 rounded-3xl overflow-hidden hover:border-purple-500/60 transition-all duration-500 hover:-translate-y-4 hover:shadow-2xl hover:shadow-purple-600/30">
      {/* Glow Effect */}
      <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-indigo-600 opacity-0 group-hover:opacity-30 blur-xl transition duration-700" />

      <div />

      <div className="relative">
        {project?.banner ? (
          <div className="relative h-56 overflow-hidden">
            <Image
              src={project?.banner}
              alt={project.title}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          </div>
        ) : (
          <div className="h-56 bg-gradient-to-br from-purple-600/20 to-pink-600/20 flex items-center justify-center">
            <Code2 className="w-16 h-16 text-purple-400" />
          </div>
        )}

        <div className="p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between">
            <div className="flex items-center gap-2 flex-wrap">
              <figure>
                <Image
                  src={project?.logo}
                  alt={`${project?.title} logo`}
                  className="object-cover h-[40px] w-[40px]"
                  height={40}
                  width={40}
                />
              </figure>
              <h3 className="text-2xl font-bold text-white">{project.title}</h3>
            </div>
            {project.isFeatured && (
              <span className="px-3 py-1 bg-gradient-to-r from-purple-500 text-white text-xs font-bold rounded-full">
                Featured
              </span>
            )}
          </div>

          {/* <p className="text-gray-300 line-clamp-3">{project.description}</p> */}
          <h2 className="text-gray-200 text-center">
            The <strong className="text-purple-400">{project.title}</strong>{" "}
            project is a{" "}
            <strong className="text-purple-400">{project.category}</strong>{" "}
            initiative.{" "}
            {project.status === "Completed" ? (
              <span>
                This project has been successfully completed, showcasing the
                full scope of my work as a{" "}
                <strong className="text-purple-400">{project.role}</strong>.
              </span>
            ) : (
              <span>
                The project is actively being developed, and I am contributing
                as a <strong className="text-purple-400">{project.role}</strong>{" "}
                to enhance its features.
              </span>
            )}
          </h2>

          <div className="flex flex-wrap gap-2">
            {project.technologies?.slice(0, 4).map((tech, i) => (
              <span
                key={i}
                className="px-3 py-1 bg-white/10 rounded-full text-xs text-gray-300"
              >
                {tech}
              </span>
            ))}
            {project.technologies?.length > 4 && (
              <span className="text-gray-500 text-xs">
                +{project.technologies.length - 4}
              </span>
            )}
          </div>

          <div className="flex items-center justify-between pt-4">
            <div className="flex gap-4">
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  className="text-purple-400 hover:text-purple-300"
                  title="Live Link"
                >
                  <ExternalLinkIcon className="w-5 h-5" />
                </a>
              )}
              {project.githubUrl?.frontend && (
                <a
                  href={project.githubUrl?.frontend}
                  target="_blank"
                  className="text-gray-400 hover:text-white"
                  title="Frontend"
                >
                  <GithubIcon className="w-5 h-5" />
                </a>
              )}
              {project.githubUrl?.backend && (
                <a
                  href={project.githubUrl?.backend}
                  target="_blank"
                  className="text-gray-400 hover:text-white"
                  title="Backend"
                >
                  <Code2 className="w-5 h-5" />
                </a>
              )}
            </div>
            <Link
              href={`/projects/${project._id}`}
              className="text-purple-400 hover:text-white text-sm font-medium"
            >
              View Details →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

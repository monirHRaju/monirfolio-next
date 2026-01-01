// app/projects/[id]/page.js or components/ProjectDetailsClient.js
"use client";

import Image from "next/image";
import Link from "next/link";
import MyMotion from "@/ui/MyMotion";
import { Button, Tag, Tooltip } from "antd";
import {
  ExternalLink,
  Github,
  Trophy,
  Calendar,
  User,
  Tag as TagIcon,
  Rocket,
  Code2,
  Globe,
} from "lucide-react";

const ProjectDetailsClient = ({ project }) => {
  const {
    title = "Untitled Project",
    logo,
    banner,
    description = "",
    isFeatured = false,
    category = "Full Stack",
    technologies = [],
    githubUrl = {},
    demoUrl,
    status = "Completed",
    role = "Full Stack Developer",
    tags = [],
  } = project.data || {};

  return (
    <>
      {/* Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-indigo-900 to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.3),transparent_60%)]" />
      </div>

      <section className="min-h-screen py-16 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Hero Banner with 3D Tilt Effect */}
          <MyMotion y={60} delay={0.2}>
            <div className="group relative rounded-3xl overflow-hidden shadow-2xl mb-12">
              {/* Glow Background */}
              <div className="absolute -inset-2 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-40 blur-3xl transition duration-1000" />

              <div className="relative">
                {banner ? (
                  <div className="relative h-96 md:h-[550px] lg:h-[650px] overflow-hidden">
                    <Image
                      src={banner}
                      alt={`${title} banner`}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-1000"
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                  </div>
                ) : (
                  <div className="h-96 md:h-[550px] bg-gradient-to-br from-purple-600/30 to-pink-600/30 flex items-center justify-center">
                    <Rocket className="w-32 h-32 text-purple-400" />
                  </div>
                )}

                {/* Title Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 text-white">
                  <div className="flex items-end justify-between">
                    <div>
                      <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-indigo-500 to-cyan-400">
                        {title}
                      </h1>
                      <p className="text-2xl mt-3 text-gray-200 flex items-center gap-3">
                        <span className="px-4 py-2 bg-purple-600/30 backdrop-blur-md rounded-full border border-purple-400/50">
                          {category}
                        </span>
                        {isFeatured && (
                          <span className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 text-white rounded-full font-bold">
                            <Trophy className="w-5 h-5" /> Featured Project
                          </span>
                        )}
                      </p>
                    </div>

                    {/* Logo */}
                    {logo && (
                      <div className="w-24 h-24 md:w-32 md:h-32 rounded-2xl overflow-hidden ring-8 ring-white/20 shadow-2xl">
                        <Image
                          src={logo}
                          alt="logo"
                          width={128}
                          height={128}
                          className="object-cover"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </MyMotion>

          {/* Project Info Cards */}
          <MyMotion y={50} delay={0.5}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
              {[
                { icon: User, label: "Role", value: role },
                { icon: Calendar, label: "Status", value: status },
                { icon: TagIcon, label: "Category", value: category },
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-secondary backdrop-blur-xl border border-white/20 rounded-2xl p-6 text-center hover:bg-white/20 hover:border-purple-500/50 transition-all duration-500 group"
                >
                  <item.icon className="w-10 h-10 mx-auto mb-4 text-purple-400 group-hover:scale-110 transition-transform" />
                  <p className="text-gray-400 text-sm uppercase tracking-wider">
                    {item.label}
                  </p>
                  <p className="text-xl font-bold text-white mt-2">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </MyMotion>

          {/* Action Buttons */}
          <MyMotion y={60} delay={0.6}>
            <div className="flex flex-wrap gap-4 justify-center mb-16">
              {demoUrl && (
                <a href={demoUrl} target="_blank" rel="noopener noreferrer">
                  <Button
                    size="large"
                    className="px-10 py-6 text-lg font-bold bg-gradient-to-r from-purple-600 to-pink-600 border-0 shadow-2xl hover:shadow-purple-500/50 hover:scale-105 transition-all duration-300 flex items-center gap-3"
                  >
                    <Globe className="w-6 h-6" />
                    View Live Demo
                  </Button>
                </a>
              )}
              {githubUrl?.frontend && (
                <a
                  href={githubUrl.frontend}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    size="large"
                    className="px-8 py-6 text-lg flex items-center gap-3 border-white/30 hover:border-purple-400"
                  >
                    <Github className="w-5 h-5" />
                    Frontend Code
                  </Button>
                </a>
              )}
              {githubUrl?.backend && (
                <a
                  href={githubUrl.backend}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    size="large"
                    className="px-8 py-6 text-lg flex items-center gap-3 border-white/30 hover:border-purple-400"
                  >
                    <Code2 className="w-5 h-5" />
                    Backend Code
                  </Button>
                </a>
              )}
            </div>
          </MyMotion>

          {/* Technologies Showcase */}
          <MyMotion y={80} delay={0.7}>
            <div className="mb-20">
              <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-12">
                Built With
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                {technologies.map((tech, i) => (
                  <MyMotion key={i} y={30} delay={1 + i * 0.05}>
                    <div className="group relative bg-secondary backdrop-blur-md border border-white/20 rounded-2xl p-6 text-center hover:bg-purple-500/20 hover:border-purple-400 hover:scale-110 hover:shadow-2xl hover:shadow-purple-500/30 transition-all duration-500">
                      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-pink-600/20 rounded-2xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity" />
                      <span className="relative text-lg font-semibold text-white">
                        {tech}
                      </span>
                    </div>
                  </MyMotion>
                ))}
              </div>
            </div>
          </MyMotion>

          {/* Project Description */}
          <MyMotion y={100} delay={0.5}>
            <div className="bg-secondary backdrop-blur-2xl border border-white/20 rounded-3xl p-10 md:p-16 mb-20">
              <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-12">
                Project Overview
              </h2>
              <div
                className="prose prose-invert prose-lg mx-auto text-gray-300 leading-relaxed max-w-4xl text-justify"
                dangerouslySetInnerHTML={{
                  __html: description || "No description available.",
                }}
              />
            </div>
          </MyMotion>

          {/* Tags */}
          {tags.length > 0 && (
            <MyMotion y={50} delay={0.5}>
              <div className="text-center">
                <h3 className="text-2xl font-bold text-white mb-6">Tags</h3>
                <div className="flex flex-wrap justify-center gap-3">
                  {tags.map((tag, i) => (
                    <Tag
                      key={i}
                      className="px-6 py-3 text-lg bg-white/10 border-white/20 backdrop-blur-md hover:bg-purple-500/20 hover:border-purple-400 transition-all"
                    >
                      #{tag}
                    </Tag>
                  ))}
                </div>
              </div>
            </MyMotion>
          )}

          {/* Back Button */}
          <MyMotion y={60} delay={0.7}>
            <div className="text-center mt-20">
              <Link href="/projects">
                <Button size="large" className="px-8 py-6 text-lg">
                  ← Back to Projects
                </Button>
              </Link>
            </div>
          </MyMotion>
        </div>
      </section>
    </>
  );
};

export default ProjectDetailsClient;

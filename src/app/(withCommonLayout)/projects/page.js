"use client";
import React, { useState, useMemo } from "react";
import { useGetAllProjects } from "@/hooks/project.hook";
import { Empty, Skeleton, Tag } from "antd";
import ProjectCard from "./_components/ProjectCard";
import MyMotion from "@/ui/MyMotion";
import { Code2, Layers, Globe, Zap } from "lucide-react";

const ProjectsPage = () => {
  const [activeTab, setActiveTab] = useState("All");

  const { data: projects, isPending: isLoadingProjects } = useGetAllProjects([
    { name: "limit", value: 5000000 },
    { name: "page", value: 1 },
  ]);

  // Dynamically get unique categories
  const categories = useMemo(() => {
    if (!projects?.data) return ["All"];

    const cats = [
      "All",
      ...new Set(projects.data.map((p) => p.category).filter(Boolean)),
    ];
    return cats;
  }, [projects?.data]);

  const filteredProjects = useMemo(() => {
    if (activeTab === "All") return projects?.data || [];
    return projects?.data?.filter((p) => p.category === activeTab) || [];
  }, [projects?.data, activeTab]);

  const categoryIcons = {
    All: <Globe className="w-5 h-5" />,
    "Full Stack": <Layers className="w-5 h-5" />,
    Frontend: <Code2 className="w-5 h-5" />,
    Backend: <Zap className="w-5 h-5" />,
  };

  const categoryGradients = {
    All: "from-purple-500 to-indigo-500",
    "Full Stack": "from-emerald-500 to-teal-500",
    Frontend: "from-cyan-500 to-blue-500",
    Backend: "from-orange-500 to-red-500",
  };

  return (
    <>
      {/* Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-indigo-900 to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.3),transparent_60%)]" />
      </div>

      <section className="min-h-screen py-20 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Hero Header */}
          <MyMotion y={60} delay={0.2}>
            <div className="text-center mb-16 space-y-6">
              <h1 className="text-6xl md:text-8xl font-bold gradient-text">
                My Projects
              </h1>
              <p className="text-2xl md:text-3xl text-gray-300 font-light">
                Turning <span className="text-purple-400 font-bold">ideas</span>{" "}
                into <span className="text-indigo-400 font-bold">reality</span>,
                one line of code at a time.
              </p>
            </div>
          </MyMotion>

          {/* Modern Tabs with Glow */}
          <MyMotion y={40} delay={0.4}>
            <div className="flex flex-wrap justify-center gap-4 mb-16">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveTab(cat)}
                  className={`
                    relative px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-500
                    flex items-center gap-3 group
                    ${
                      activeTab === cat
                        ? "text-white shadow-2xl shadow-purple-500/50"
                        : "text-gray-400 hover:text-white"
                    }
                  `}
                >
                  <div
                    className={`
                    absolute inset-0 rounded-2xl bg-gradient-to-r ${
                      categoryGradients[cat] || "from-purple-500 to-indigo-500"
                    }
                    opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500
                    ${activeTab === cat ? "opacity-30" : ""}
                  `}
                  />
                  <span className="relative z-10 flex items-center gap-3">
                    {categoryIcons[cat] || <Layers className="w-5 h-5" />}
                    {cat}
                    <Tag className="ml-2 bg-white/10 border-0">
                      {cat === "All"
                        ? projects?.meta?.total || 0
                        : projects?.data?.filter((p) => p.category === cat)
                            .length || 0}
                    </Tag>
                  </span>
                  {activeTab === cat && (
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full" />
                  )}
                </button>
              ))}
            </div>
          </MyMotion>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {isLoadingProjects ? (
              // Loading Skeletons
              Array.from({ length: 6 }).map((_, i) => (
                <MyMotion key={i} y={50} delay={i * 0.1}>
                  <div className="bg-secondary backdrop-blur-md border border-white/10 rounded-3xl p-6">
                    <Skeleton
                      active
                      paragraph={{ rows: 6 }}
                      className="text-white"
                    />
                  </div>
                </MyMotion>
              ))
            ) : filteredProjects.length === 0 ? (
              <div className="col-span-full h-96 flex items-center justify-center">
                <Empty
                  image={Empty.PRESENTED_IMAGE_SIMPLE}
                  description={
                    <span className="text-gray-400 text-xl">
                      No projects found in this category
                    </span>
                  }
                />
              </div>
            ) : (
              filteredProjects
                ?.sort((a, b) => a.position - b.position)
                .map((project, index) => (
                  <ProjectCard project={project} key={project._id} />
                ))
            )}
          </div>

          {/* CTA at Bottom */}
          {!isLoadingProjects && filteredProjects.length > 0 && (
            <MyMotion y={100} delay={0.8}>
              <div className="text-center mt-20">
                <p className="text-2xl text-gray-300 mb-8">
                  Loved what you see? Let's build something amazing together
                </p>
                <a
                  href="/contact"
                  className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-full font-bold text-xl shadow-2xl hover:shadow-purple-500/50 hover:scale-105 transition-all duration-300"
                >
                  Start a Project
                  <span className="group-hover:translate-x-2 transition-transform">
                    →
                  </span>
                </a>
              </div>
            </MyMotion>
          )}
        </div>
      </section>
    </>
  );
};

export default ProjectsPage;

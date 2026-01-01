"use client";
import { useGetAllEducation } from "@/hooks/education.hook";
import { useGetAllExperiences } from "@/hooks/experience.hook";
import { useGetAllTechnologies } from "@/hooks/technology.hook";
import MyMotion from "@/ui/MyMotion";
import { EyeOutlined } from "@ant-design/icons";
import { Button, Empty, Modal, Skeleton } from "antd";
import { TypeAnimation } from "react-type-animation";
import {
  Calendar,
  MapPin,
  Award,
  Code2,
  Palette,
  Zap,
  Briefcase,
  GraduationCap,
  School,
  WavesIcon,
  MapIcon,
  LightbulbIcon,
} from "lucide-react";
import { useState } from "react";

const AboutPage = () => {
  const { data: technologies, isPending: isLoadingTechnology } =
    useGetAllTechnologies([{ name: "limit", value: 50000 }]);
  const { data: experiences, isPending: isLoadingExperience } =
    useGetAllExperiences([{ name: "limit", value: 50000 }]);
  const { data: educations, isPending: isLoadingEducation } =
    useGetAllEducation([{ name: "limit", value: 50000 }]);

  const [selectedExperience, setSelectedExperience] = useState(null);

  const skillCategories = [
    {
      name: "Frontend",
      icon: Palette,
      gradient: "from-purple-500 to-pink-500",
    },
    { name: "Backend", icon: Code2, gradient: "from-cyan-500 to-blue-500" },
    {
      name: "Full Stack",
      icon: Award,
      gradient: "from-emerald-500 to-teal-500",
    },
    { name: "DSA", icon: Zap, gradient: "from-orange-500 to-red-500" },
    {
      name: "Tools",
      icon: Calendar,
      gradient: "from-indigo-500 to-purple-500",
    },
  ];

  return (
    <>
      {/* Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-indigo-900 to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.3),transparent_60%)]" />
      </div>

      <section className="min-h-screen py-20 px-6">
        <div className="max-w-7xl mx-auto space-y-20">
          {/* Hero Section */}
          <MyMotion y={60} delay={0.2}>
            <div className="text-center space-y-8">
              <h1 className="text-6xl md:text-8xl font-bold gradient-text">
                About Me
              </h1>
              <div className="text-3xl md:text-5xl font-light text-gray-300">
                <span className=" font-bold">{" > "}</span>
                <TypeAnimation
                  sequence={[
                    "Full-Stack Developer",
                    2000,
                    "UI/UX Enthusiast",
                    2000,
                    "Performance Nerd",
                    2000,
                    "Clean Code Advocate",
                    2000,
                  ]}
                  wrapper="span"
                  speed={40}
                  repeat={Infinity}
                  className=" font-bold"
                />
              </div>
              <p className="max-w-4xl mx-auto text-xl text-gray-300 leading-relaxed">
                I transform ideas into pixel-perfect, high-performance web
                experiences. Passionate about clean code, modern architecture,
                and creating digital products that people love to use.
              </p>
            </div>
          </MyMotion>

          {/* Skills Section - Modern Badge Grid */}
          <MyMotion y={80}>
            <div className="space-y-12">
              <h2 className="text-4xl md:text-5xl font-bold text-center text-white">
                Technical Arsenal
              </h2>

              {isLoadingTechnology ? (
                <div className="grid grid-cols-1  gap-8">
                  {[...Array(6)].map((_, i) => (
                    <Skeleton
                      key={i}
                      active
                      paragraph={{ rows: 4 }}
                      className="bg-secondary rounded-2xl p-6"
                    />
                  ))}
                </div>
              ) : technologies?.meta?.total === 0 ? (
                <Empty description="No skills found!" className="text-white" />
              ) : (
                <div className="space-y-10">
                  {skillCategories.map((category, catIdx) => {
                    const skills = technologies?.data
                      ?.filter((tech) => tech.category === category.name)
                      ?.sort((a, b) => a.position - b.position);

                    if (!skills || skills.length === 0) return null;

                    return (
                      <MyMotion key={catIdx} y={50} delay={catIdx * 0.1}>
                        <div className="bg-secondary backdrop-blur-2xl border border-white/20 rounded-3xl p-8 hover:border-purple-500/50 transition-all duration-500">
                          <div className="flex items-center gap-4 mb-6">
                            <div
                              className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${category.gradient} flex items-center justify-center shadow-xl`}
                            >
                              <category.icon className="w-8 h-8 text-white" />
                            </div>
                            <h3 className="text-2xl font-bold text-white">
                              {category.name}
                            </h3>
                          </div>
                          <div className="flex flex-wrap gap-3">
                            {skills.map((skill, i) => (
                              <span
                                key={i}
                                className="px-5 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-sm font-medium text-gray-200 hover:bg-purple-500/20 hover:border-purple-400 hover:scale-110 transition-all duration-300"
                              >
                                {skill.name}
                              </span>
                            ))}
                          </div>
                        </div>
                      </MyMotion>
                    );
                  })}
                </div>
              )}
            </div>
          </MyMotion>

          {/* Personal Story */}
          <div className="grid lg:grid-cols-3 gap-10">
            {[
              {
                title: "Introduction",
                icon: <WavesIcon />,
                content:
                  "Hey! I'm a passionate developer who loves turning ideas into reality. When I'm not coding, you'll find me exploring new tech, watching movies, or planning my next adventure.",
              },
              {
                title: "My Journey",
                icon: <MapIcon />,
                content:
                  "I am actively trying to contributor in the web dev community. Always learning, always building.",
              },
              {
                title: "Philosophy",
                icon: <LightbulbIcon />,
                content:
                  "I believe in user-first design, performance as a feature, and writing code that’s clean, maintainable, and scalable. Every project is a chance to create something meaningful.",
              },
            ].map((section, i) => (
              <MyMotion key={i} y={60} delay={0.6 + i * 0.15}>
                <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 hover:bg-white/20 hover:border-purple-500/50 transition-all duration-500 group">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-500 text-white flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <span className="text-3xl">{section.icon}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">
                    {section.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    {section.content}
                  </p>
                </div>
              </MyMotion>
            ))}
          </div>

          {/* Timeline: Experience, Courses & Education */}
          <MyMotion y={80} delay={0.8}>
            <div className="bg-secondary backdrop-blur-2xl border border-white/20 rounded-3xl p-10">
              <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-12">
                Journey Timeline
              </h2>

              <div className="grid lg:grid-cols-3 gap-10">
                {/* Experiences */}
                <div className="space-y-8">
                  <div className="flex items-center gap-4">
                    <Briefcase className="w-8 h-8 text-purple-400" />
                    <h3 className="text-2xl font-bold text-white">
                      Experience
                    </h3>
                  </div>
                  {isLoadingExperience ? (
                    <Skeleton active paragraph={{ rows: 6 }} />
                  ) : (
                    <div className="space-y-6">
                      {experiences?.data
                        ?.filter((exp) => !exp?.isCourse)
                        ?.sort((a, b) => a.position - b.position)
                        ?.map((exp, i) => (
                          <TimelineItem
                            key={i}
                            item={exp}
                            onView={() => setSelectedExperience(exp)}
                          />
                        ))}
                    </div>
                  )}
                </div>

                {/* Courses */}
                <div className="space-y-8">
                  <div className="flex items-center gap-4">
                    <GraduationCap className="w-8 h-8 text-purple-400" />
                    <h3 className="text-2xl font-bold text-white">Courses</h3>
                  </div>
                  {experiences?.data
                    ?.filter((exp) => exp?.isCourse)
                    ?.sort((a, b) => a.position - b.position)
                    ?.map((exp, i) => (
                      <TimelineItem
                        key={i}
                        item={exp}
                        onView={() => setSelectedExperience(exp)}
                      />
                    ))}
                </div>

                {/* Education */}
                <div className="space-y-8">
                  <div className="flex items-center gap-4">
                    <School className="w-8 h-8 text-purple-400" />
                    <h3 className="text-2xl font-bold text-white">Education</h3>
                  </div>
                  {isLoadingEducation ? (
                    <Skeleton active paragraph={{ rows: 4 }} />
                  ) : (
                    <div className="space-y-6">
                      {educations?.data
                        ?.sort((a, b) => a.position - b.position)
                        ?.map((edu, i) => (
                          <div key={i} className="flex gap-4 group">
                            <div className="w-3 h-3 rounded-full bg-purple-500 mt-2 group-hover:scale-150 transition-transform" />
                            <div className="flex-1 pb-6 border-l-2 border-purple-500/30 pl-6">
                              <h4 className="text-xl font-semibold text-white">
                                {edu.instituteName}
                              </h4>
                              <p className="text-purple-400">
                                {edu.department}
                              </p>
                              <p className="text-sm text-gray-400 mt-1">
                                {edu.timePeriod}
                              </p>
                            </div>
                          </div>
                        ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </MyMotion>
        </div>
      </section>

      {/* Enhanced Modal */}
      <Modal
        open={!!selectedExperience}
        onCancel={() => setSelectedExperience(null)}
        footer={null}
        width={800}
        className="custom-modal"
      >
        <div className="bg-secondary backdrop-blur-xl rounded-2xl p-8 border border-purple-500/50">
          <h2 className="text-3xl font-bold text-white mb-2">
            {selectedExperience?.companyName || selectedExperience?.role}
          </h2>
          <p className="text-purple-400 text-lg mb-6">
            {selectedExperience?.role || selectedExperience?.companyName} •{" "}
            {selectedExperience?.timePeriod}
          </p>
          <div
            className="prose prose-invert max-w-none text-gray-300 leading-relaxed"
            dangerouslySetInnerHTML={{
              __html:
                selectedExperience?.description || "No details available.",
            }}
          />
        </div>
      </Modal>

      <style jsx global>{`
        .custom-modal .ant-modal-content {
          background: transparent;
          box-shadow: none;
        }
        .custom-modal .ant-modal-close {
          color: white;
        }
      `}</style>
    </>
  );
};

// Reusable Timeline Item Component
const TimelineItem = ({ item, onView }) => (
  <div className="flex gap-4 group cursor-pointer" onClick={() => onView?.()}>
    <div className="w-3 h-3 rounded-full bg-purple-500 mt-2 group-hover:scale-150 transition-transform" />
    <div className="flex-1 pb-6 border-l-2 border-purple-500/30 pl-6 hover:border-purple-400 transition-colors">
      <div className="flex items-start justify-between">
        <div>
          <h4 className="text-xl font-semibold text-white flex items-center gap-2">
            {item.companyName || item.role}
            {item.description && (
              <EyeOutlined className="text-purple-400 hover:text-purple-300" />
            )}
          </h4>
          <p className="text-purple-400">{item.role || item.companyName}</p>
        </div>
        <span className="text-sm text-gray-400">{item.timePeriod}</span>
      </div>
    </div>
  </div>
);

export default AboutPage;

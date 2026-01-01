"use client";
import Image from "next/image";
import React from "react";
import monir from "@/assets/img/monir.jpg";
import CountUp from "react-countup";
import Link from "next/link";
import {
  FaFacebook,
  FaGithub,
  FaLinkedin,
  FaRocket,
  FaCode,
  FaUsers,
  FaLaptopCode,
} from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { ArrowRightOutlined } from "@ant-design/icons";
import { Tooltip } from "antd";
import { useGetAllProjects } from "@/hooks/project.hook";
import MyMotion from "@/ui/MyMotion";
import { TypeAnimation } from "react-type-animation";

const Hoempage = () => {
  const { data: projects } = useGetAllProjects([
    { name: "limit", value: 5000000 },
    { name: "isFeatured", value: true },
  ]);

  const featuredProjects = projects?.data
    ?.filter((p) => p.isFeatured)
    ?.sort((a, b) => a.position - b.position)
    .slice(0, 3);

  return (
    <>
      {/* Animated Gradient Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-indigo-900 to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.3),transparent_50%)]" />
      </div>

      <section className="min-h-screen flex items-center justify-center px-4 py-16 relative">
        <div className="max-w-7xl mx-auto text-center space-y-16">
          {/* Floating Featured Projects (Left Side) */}
          {featuredProjects && featuredProjects.length > 0 && (
            <div className="absolute left-4 top-[300px] hidden lg:flex flex-col gap-5 z-20">
              {featuredProjects.map((project, i) => (
                <MyMotion key={project._id} y={30} delay={0.6 + i * 0.15}>
                  <Tooltip title={`View ${project.title}`} placement="right">
                    <Link href={`/projects/${project._id}`}>
                      <div className="group w-16 h-16 rounded-2xl shadow-2xl ring-4 ring-white/10 hover:ring-purple-400 transition-all duration-500 hover:scale-110 hover:-rotate-3 overflow-hidden relative">
                        <Image
                          src={project.logo}
                          alt={project.title}
                          fill
                          className="object-cover group-hover:scale-125 transition-transform duration-700 h-full w-full"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      </div>
                    </Link>
                  </Tooltip>
                </MyMotion>
              ))}

              <MyMotion y={30} delay={1}>
                <Link
                  href="/projects"
                  className="w-16 h-16 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white flex items-center justify-center shadow-2xl hover:shadow-purple-500/60 hover:scale-125 transition-all duration-500"
                >
                  <ArrowRightOutlined className="text-2xl" />
                </Link>
              </MyMotion>
            </div>
          )}

          {/* Hero Section */}
          <div className="space-y-10 relative">
            {/* Profile Image with Hover Glow */}
            <MyMotion y={50} delay={0.3}>
              <div className="relative inline-block group">
                <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-3xl blur-xl opacity-70 group-hover:opacity-100 transition duration-1000"></div>
                <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-3xl overflow-hidden ring-8 ring-white/20 shadow-2xl">
                  <Image
                    src={monir}
                    alt="Monir Hossain Raju"
                    fill
                    priority
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                </div>

                {/* Social Icons Bar */}
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full px-8 py-4 flex gap-6 shadow-2xl">
                  {[
                    {
                      Icon: FaLinkedin,
                      link: "https://www.linkedin.com/in/monirhraju/",
                    },
                    {
                      Icon: FaFacebook,
                      link: "https://www.facebook.com/monir.h.raju",
                    },
                    { Icon: FaGithub, link: "https://github.com/monirHRaju" },
                    {
                      Icon: SiLeetcode,
                      link: "https://leetcode.com/u/monir-h-raju",
                    },
                  ].map(({ Icon, link }, i) => (
                    <a
                      key={i}
                      href={link}
                      target="_blank"
                      className="text-2xl text-white hover:text-purple-400 hover:scale-125 transition-all duration-300"
                    >
                      <Icon />
                    </a>
                  ))}
                </div>
              </div>
            </MyMotion>

            {/* Name & Dynamic Title */}
            <div className="space-y-6">
              <MyMotion y={40} delay={0.5}>
                <h1 className="text-5xl md:text-7xl font-bold gradient-text leading-tight">
                  Monir Hossain Raju
                </h1>
              </MyMotion>

              <MyMotion y={40} delay={0.7}>
                <div className="text-2xl md:text-4xl font-medium text-gray-200 h-16 flex items-center justify-center">
                  <TypeAnimation
                    sequence={[
                      "MERN Stack Developer",
                      2000,
                      "Full-Stack Engineer",
                      2000,
                      "UI/UX Enthusiast",
                      2000,
                      "Performance Optimizer",
                      2000,
                    ]}
                    wrapper="span"
                    speed={40}
                    repeat={Infinity}
                    className="text-purple-400 font-bold"
                  />
                </div>
              </MyMotion>
            </div>

            {/* Bio */}
            <MyMotion y={50} delay={0.9}>
              <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-300 leading-relaxed px-6">
                MERN Stack Developer building fast, scalable, and
                beautiful web applications. I turn ideas into reality with clean
                code, modern design, and pixel-perfect execution.
              </p>
            </MyMotion>

            {/* CTA Buttons */}
            <MyMotion y={60} delay={1.1}>
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8">
                <Link
                  href="https://drive.google.com/file/d/1Hi3vrR_qA5jxPi_Invp6VMjOchkQmbJk/view?usp=sharing"
                  target="_blank"
                >
                  <button className="group px-10 py-5 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full font-bold text-lg shadow-2xl text-white hover:shadow-purple-500/50 transform hover:scale-105 transition-all duration-300 flex items-center gap-3">
                    <FaRocket className="group-hover:animate-pulse" />
                    Download Resume
                  </button>
                </Link>

                <Link href="/projects">
                  <button className="px-10 py-5 border-2 border-purple-500 text-white rounded-full font-bold text-lg hover:bg-purple-500/20 backdrop-blur-sm transition-all duration-300">
                    Explore Projects →
                  </button>
                </Link>
              </div>
            </MyMotion>
          </div>

          {/* Stats Grid */}
          <MyMotion y={80}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto mt-20">
              {[
                {
                  icon: FaLaptopCode,
                  value: 1,
                  label: "Years Experience",
                  color: "from-purple-500 to-pink-500",
                },
                {
                  icon: FaCode,
                  value: 5,
                  label: "Projects Completed",
                  color: "from-cyan-500 to-blue-500",
                },
                // {
                //   icon: FaUsers,
                //   value: 2,
                //   label: "Happy Clients",
                //   color: "from-green-500 to-teal-500",
                // },
                // {
                //   icon: FaRocket,
                //   value: 3,
                //   label: "Tech Stack Mastery",
                //   color: "from-orange-500 to-red-500",
                // },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="group bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 hover:bg-white/20 transition-all duration-500 hover:scale-105"
                >
                  <div
                    className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${stat.color} p-4 shadow-xl`}
                  >
                    <stat.icon className="w-full h-full text-white" />
                  </div>
                  <h3 className="text-4xl font-bold text-white">
                    <CountUp start={0} end={stat.value} duration={2.5} />+
                  </h3>
                  <p className="text-gray-300 mt-2 text-sm md:text-base">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </MyMotion>
        </div>
      </section>
    </>
  );
};

export default Hoempage;

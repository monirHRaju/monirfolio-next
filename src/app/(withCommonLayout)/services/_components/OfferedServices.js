// app/services/_components/OfferedServices.tsx
"use client";
import MyMotion from "@/ui/MyMotion";
import { Code, Palette, Zap, Rocket, Globe } from "lucide-react";

const OfferedServices = () => {
  const services = [
    {
      icon: <Code className="w-8 h-8" />,
      title: "Fullstack Web Development",
      desc: "End-to-end solutions using MERN stack — from database design to pixel-perfect, responsive frontends.",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: "UI/UX & Design Strategy",
      desc: "Beautiful, intuitive interfaces that users love. I blend aesthetics with usability and conversion-focused design.",
      gradient: "from-cyan-500 to-blue-500",
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Performance Optimization",
      desc: "Lightning-fast load times, Core Web Vitals mastery, image optimization, and lazy loading — I make speed a feature.",
      gradient: "from-yellow-500 to-orange-500",
    },
    {
      icon: <Rocket className="w-8 h-8" />,
      title: "Next.js & Modern Frameworks",
      desc: "SSR, SSG, ISR, App Router, Server Components — I leverage the latest tools to build future-proof applications.",
      gradient: "from-emerald-500 to-teal-500",
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "SEO & Accessibility",
      desc: "Rank higher, reach more people. Semantic HTML, ARIA, schema markup, and mobile-first development by default.",
      gradient: "from-rose-500 to-red-500",
    },
  ];

  return (
    <div className="space-y-8">
      {services.map((service, i) => (
        <MyMotion
          key={i}
          y={80}
          delay={0.3 + i * 0.15}
          className="group relative"
        >
          <div className="relative bg-secondary backdrop-blur-2xl border border-white/20 rounded-3xl p-8 md:p-10 hover:border-purple-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/30 hover:-translate-y-2">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              {/* Icon */}
              <div
                className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center shadow-2xl flex-shrink-0`}
              >
                <div className="text-white">{service.icon}</div>
              </div>

              {/* Content */}
              <div className="flex-1 space-y-4">
                <h3 className="text-2xl md:text-3xl font-bold text-white">
                  {service.title}
                </h3>
                <p className="text-lg text-gray-300 leading-relaxed">
                  {service.desc}
                </p>
              </div>
            </div>

            {/* Decorative Line */}
            <div
              className={`absolute bottom-0 left-10 right-10 h-1 bg-gradient-to-r ${service.gradient} rounded-full opacity-0 group-hover:opacity-100 transform scale-x-0 group-hover:scale-x-100 transition-all duration-700 origin-left`}
            />
          </div>
        </MyMotion>
      ))}
    </div>
  );
};

export default OfferedServices;

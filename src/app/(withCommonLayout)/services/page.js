// app/services/page.tsx
import Link from "next/link";
import { getAllTechnologies } from "@/services/technology";
import OfferedServices from "./_components/OfferedServices";
import MyMotion from "@/ui/MyMotion";

const ServicesPage = async () => {
  const technologies = await getAllTechnologies([
    { name: "limit", value: 50000 },
    { name: "isFeatured", value: true },
  ]);

  const featuredTechs = technologies?.data
    ?.sort((a, b) => a.position - b.position)
    .slice(0, 12);

  return (
    <section className="min-h-screen py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left Sidebar - Sticky Info */}
          <div className="lg:col-span-4 space-y-12">
            <MyMotion y={60} delay={0.2}>
              <div className="space-y-10">
                <div>
                  <h2 className="text-5xl md:text-7xl font-bold gradient-text">
                    Services
                  </h2>
                  <p className="mt-6 text-xl text-gray-300 leading-relaxed">
                    I don’t just build websites, I craft{" "}
                    <span className="text-indigo-400 font-bold">
                      digital experiences
                    </span>{" "}
                    that convert, perform, and leave a lasting impression.
                  </p>
                </div>

                {/* What I Offer */}
                <div className="space-y-6">
                  <h3 className="text-2xl font-bold text-white">
                    What You Can Expect
                  </h3>
                  <div className="grid grid-cols-1 gap-4">
                    {[
                      "Pixel-Perfect UI/UX",
                      "Blazing Fast Performance",
                      "Clean & Scalable Code",
                      "SEO & Accessibility First",
                      "End-to-End Ownership",
                    ].map((item, i) => (
                      <MyMotion key={i} x={-40} delay={0.4 + i * 0.1}>
                        <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 hover:bg-white/20 hover:border-purple-500/50 transition-all duration-300">
                          <div className="w-2 h-2 rounded-full bg-gradient-to-r from-purple-400 to-indigo-500" />
                          <span className="text-gray-200">{item}</span>
                        </div>
                      </MyMotion>
                    ))}
                  </div>
                </div>

                {/* Proficient In - Tech Badges */}
                <div className="space-y-6">
                  <h3 className="text-2xl font-bold text-white">
                    Tech Stack Mastery
                  </h3>
                  <div className="flex flex-wrap gap-4">
                    {featuredTechs?.map((tech, i) => (
                      <MyMotion key={i} y={30} delay={0.6 + i * 0.05}>
                        <div className="group relative px-5 py-3 bg-white/10 backdrop-blur-lg border border-white/20 rounded-full hover:bg-purple-500/20 hover:border-purple-400 transition-all duration-500 hover:scale-110 hover:shadow-xl hover:shadow-purple-500/25">
                          <span className="text-sm font-medium text-gray-200">
                            {tech.name}
                          </span>
                          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-30 blur-xl transition-opacity" />
                        </div>
                      </MyMotion>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <MyMotion y={50} delay={1}>
                  <Link href="/contact" className="block">
                    <button className="w-full px-10 py-5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-full font-bold text-lg shadow-2xl hover:shadow-purple-500/50 transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3 group">
                      Start a Project Together
                      <span className="group-hover:translate-x-2 transition-transform">
                        →
                      </span>
                    </button>
                  </Link>
                </MyMotion>
              </div>
            </MyMotion>
          </div>

          {/* Right Side - Offered Services */}
          <div className="lg:col-span-8">
            <OfferedServices />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesPage;

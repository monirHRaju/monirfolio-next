"use client";
import React from "react";
import { useForm } from "react-hook-form";
import { FaLocationDot, FaPhone, FaEnvelope } from "react-icons/fa6";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import MyMotion from "@/ui/MyMotion";
import { FaFacebook, FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

const ContactPage = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("Form submitted:", data);
    toast.success("Thank you! I'll get back to you soon!", {
      position: "bottom-right",
      autoClose: 4000,
      theme: "dark",
    });
    reset();
  };

  return (
    <>
      {/* Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-indigo-900 to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.3),transparent_50%)]" />
      </div>

      <section className="min-h-screen py-20 px-4 flex items-center justify-center">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <MyMotion y={50} delay={0.2}>
            <div className="text-center mb-16">
              <h2 className="text-5xl md:text-7xl font-bold gradient-text">
                Get In Touch
              </h2>
              <p className="mt-6 text-xl text-gray-300 max-w-2xl mx-auto">
                Let’s craft something innovative together! Whether it's a
                project, collaboration, or just a chat — I'm all ears.
              </p>
            </div>
          </MyMotion>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Contact Info Cards */}
            <div className="space-y-8">
              <MyMotion y={60} delay={0.4}>
                <h3 className="text-3xl font-semibold text-white mb-8">
                  Contact Information
                </h3>
              </MyMotion>

              {[
                {
                  icon: FaLocationDot,
                  title: "Location",
                  value: "Tongi, Gazipur, Bangladesh",
                  color: "from-purple-500 to-pink-500",
                },
                {
                  icon: FaPhone,
                  title: "Phone",
                  value: "+880 1712-378140",
                  color: "from-cyan-500 to-blue-500",
                },
                {
                  icon: FaEnvelope,
                  title: "Email",
                  value: "monirhraju@gmail.com",
                  color: "from-green-500 to-emerald-500",
                },
              ].map((item, i) => (
                <MyMotion key={i} y={40} delay={0.5 + i * 0.15}>
                  <div className="group relative overflow-hidden rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 p-8 hover:bg-white/20 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20">
                    <div
                      className={`absolute inset-0 bg-gradient-to-r ${item.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
                    />

                    <div className="relative flex items-center gap-6">
                      <div
                        className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-xl`}
                      >
                        <item.icon className="text-2xl text-white" />
                      </div>
                      <div>
                        <p className="text-gray-400 text-sm uppercase tracking-wider">
                          {item.title}
                        </p>
                        <p className="text-xl font-semibold text-white mt-1">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  </div>
                </MyMotion>
              ))}

              {/* Optional: Social Links */}
              <MyMotion y={50}>
                {/* Social Icons Bar */}
                <div className="w-fit mx-auto bg-white/10 backdrop-blur-xl border border-white/20 rounded-full px-8 py-4 flex gap-6 shadow-2xl">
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
                      link: "https://leetcode.com/u/monir-h-raju/",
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
              </MyMotion>
            </div>

            {/* Contact Form */}
            <MyMotion y={60} delay={0.6}>
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-3xl blur-xl opacity-60" />
                <div className="relative bg-black/40 backdrop-blur-2xl rounded-3xl border border-white/20 p-8 md:p-12 shadow-2xl">
                  <h3 className="text-3xl font-bold text-white mb-8">
                    Send Me a Message
                  </h3>

                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-gray-300 font-medium mb-2">
                          Your Name
                        </label>
                        <input
                          {...register("name", {
                            required: "Name is required",
                          })}
                          className="w-full px-5 py-4 rounded-xl bg-white/10 border border-white/20 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all duration-300 placeholder-gray-500"
                          placeholder="John Doe"
                        />
                        {errors.name && (
                          <p className="text-red-400 text-sm mt-2">
                            {errors.name.message}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="block text-gray-300 font-medium mb-2">
                          Your Email
                        </label>
                        <input
                          type="email"
                          {...register("email", {
                            required: "Email is required",
                            pattern: {
                              value: /^\S+@\S+$/i,
                              message: "Invalid email address",
                            },
                          })}
                          className="w-full px-5 py-4 rounded-xl bg-white/10 border border-white/20 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all duration-300 placeholder-gray-500"
                          placeholder="john@example.com"
                        />
                        {errors.email && (
                          <p className="text-red-400 text-sm mt-2">
                            {errors.email.message}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-gray-300 font-medium mb-2">
                        Message
                      </label>
                      <textarea
                        {...register("message", {
                          required: "Message is required",
                        })}
                        rows={6}
                        className="w-full px-5 py-4 rounded-xl bg-white/10 border border-white/20 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all duration-300 placeholder-gray-500 resize-none"
                        placeholder="Tell me about your project or just say hi..."
                      />
                      {errors.message && (
                        <p className="text-red-400 text-sm mt-2">
                          {errors.message.message}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="w-full md:w-auto px-10 py-5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-full font-bold text-lg shadow-2xl hover:shadow-purple-500/50 transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3 group mx-auto"
                    >
                      Send Message
                      <span className="group-hover:translate-x-2 transition-transform">
                        →
                      </span>
                    </button>
                  </form>
                </div>
              </div>
            </MyMotion>
          </div>
        </div>
      </section>

      <ToastContainer
        position="bottom-right"
        autoClose={4000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="dark"
        toastClassName="bg-gray-900 border border-purple-500/50"
      />
    </>
  );
};

export default ContactPage;

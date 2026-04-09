'use client';

import { useEffect, useRef, useState } from 'react';
import { Code2, GraduationCap, Heart, Sparkles, Zap, Coffee } from 'lucide-react';

export function About() {
  const [visibleItems, setVisibleItems] = useState<string[]>([]);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-animate');
            if (id && !visibleItems.includes(id)) {
              setVisibleItems((prev) => [...prev, id]);
            }
          }
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -50px 0px' }
    );

    const elements = document.querySelectorAll('[data-animate]');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [visibleItems]);

  const isVisible = (id: string) => visibleItems.includes(id);

  return (
    <section
      ref={sectionRef}
      className="relative py-16 md:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-br from-pink-50 via-white to-pink-50"
    >
      {/* Decorative blobs */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-pink-200/30 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-rose-200/20 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Header */}
        <div
          data-animate="header"
          className={`text-center mb-10 transition-all duration-700 transform ${
            isVisible('header') ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <div className="inline-flex items-center justify-center gap-3 mb-3">
            <span className="w-10 h-[2px] bg-gradient-to-r from-transparent to-pink-400" />
            <span className="text-pink-500 text-sm tracking-widest font-mono font-semibold">01.</span>
            <span className="w-10 h-[2px] bg-gradient-to-l from-transparent to-pink-400" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold">
            <span className="bg-gradient-to-r from-pink-500 via-rose-500 to-pink-500 bg-clip-text text-transparent">
              ABOUT
            </span>
          </h2>
          <div className="flex justify-center gap-2 mt-3">
            <div className="w-16 h-1 bg-pink-400 rounded-full" />
            <div className="w-6 h-1 bg-pink-300 rounded-full" />
            <div className="w-3 h-1 bg-pink-200 rounded-full" />
          </div>
        </div>

        {/* Subtitle */}
        <div
          data-animate="subtitle"
          className={`text-center mb-10 transition-all duration-700 delay-100 transform ${
            isVisible('subtitle') ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <p className="text-2xl md:text-3xl font-bold text-gray-700 tracking-tight">
            ✨ The Girl Behind the Code ✨
          </p>
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-pink-400 to-transparent mx-auto mt-3" />
        </div>

        {/* Bio Text */}
        <div
          data-animate="bio"
          className={`max-w-3xl mx-auto space-y-4 text-center mb-14 transition-all duration-700 delay-200 transform ${
            isVisible('bio') ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <p className="text-gray-600 leading-relaxed">
            Hey there! I'm <span className="text-pink-600 font-semibold">Srishti Sharma</span> — a passionate Full Stack Developer who believes that great software is born at the intersection of clean architecture and creative thinking.
          </p>
          <p className="text-gray-600 leading-relaxed">
            I thrive building scalable systems with <span className="text-pink-600 font-semibold">Java, Spring Boot, and React</span> — crafting robust RESTful APIs and beautiful responsive frontends.
          </p>
          <p className="text-gray-600 leading-relaxed">
            When I'm not coding, I'm probably marathoning a <span className="text-pink-600 font-semibold">K-drama</span> — the storytelling inspires how I design user experiences.
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {/* Tech Stack */}
          <div
            data-animate="tech"
            className={`group relative rounded-2xl p-6 bg-white shadow-md border border-pink-100 hover:shadow-lg hover:border-pink-200 transition-all duration-500 transform ${
              isVisible('tech') ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
          >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-pink-50 to-rose-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center shadow-md">
                  <Code2 className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-700">Tech I Love</h3>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {['Spring Boot', 'PostgreSQL', 'JavaScript', 'Python', 'React', 'AWS', 'Google Cloud', 'Git'].map((tech, i) => (
                  <div
                    key={tech}
                    className={`flex items-center gap-2 py-2 px-3 rounded-xl bg-pink-50 border border-pink-100 hover:bg-pink-100 transition-all duration-300 transform hover:scale-[1.02] ${
                      isVisible('tech') ? `opacity-100 translate-x-0` : `opacity-0 -translate-x-4`
                    }`}
                    style={{ transitionDelay: `${i * 50}ms` }}
                  >
                    <Sparkles className="w-3.5 h-3.5 text-pink-500" />
                    <span className="text-gray-600 text-sm font-medium">{tech}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Education */}
          <div
            data-animate="edu"
            className={`group relative rounded-2xl p-6 bg-white shadow-md border border-pink-100 hover:shadow-lg hover:border-pink-200 transition-all duration-500 transform ${
              isVisible('edu') ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
          >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-pink-50 to-rose-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center shadow-md">
                  <GraduationCap className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-700">Education</h3>
              </div>
              <div className="space-y-4">
                <div className="p-3 rounded-xl bg-pink-50/50 border border-pink-100">
                  <p className="text-gray-800 font-bold text-lg">B.Tech CSE — CGPA 8.5</p>
                  <p className="text-pink-600 text-sm mt-1">I.K. Gujral Punjab Technical University</p>
                  <p className="text-gray-400 text-xs mt-1">2026</p>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-xl bg-pink-50/30">
                  <Heart className="w-5 h-5 text-pink-500 mt-0.5 flex-shrink-0 animate-pulse" />
                  <p className="text-gray-500 text-sm italic">
                    "Code architect by day, K-drama enthusiast by night."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Row with Hover Highlight */}
        <div
          data-animate="stats"
          className={`flex flex-wrap justify-center gap-6 max-w-2xl mx-auto mt-12 pt-4 transition-all duration-700 delay-300 transform ${
            isVisible('stats') ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          {[
            { value: '10ms', label: 'DB Queries', icon: Zap },
            { value: '99.9%', label: 'API Success', icon: Zap },
            { value: '1M+', label: 'Users', icon: Coffee },
          ].map((stat, idx) => (
            <div
              key={stat.label}
              className="group text-center px-6 py-3 rounded-2xl bg-white shadow-sm border border-pink-100 hover:shadow-md hover:border-pink-300 transition-all duration-300 hover:-translate-y-1"
            >
              <stat.icon className="w-5 h-5 text-pink-400 mx-auto mb-2 group-hover:text-pink-500 transition-colors" />
              <p className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-rose-500 bg-clip-text text-transparent">
                {stat.value}
              </p>
              <p className="text-xs text-gray-400 font-medium tracking-wide mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Floating Decorative Elements */}
        <div className="absolute top-20 right-10 opacity-20 animate-bounce hidden lg:block">
          <Sparkles className="w-8 h-8 text-pink-400" />
        </div>
        <div className="absolute bottom-20 left-10 opacity-20 animate-pulse hidden lg:block">
          <Heart className="w-6 h-6 text-pink-400" />
        </div>
      </div>
    </section>
  );
}
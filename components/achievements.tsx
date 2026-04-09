'use client';

import { useEffect, useRef, useState } from 'react';
import { Trophy, Medal, Award, ExternalLink, TrendingUp, Sparkles, Code2, Users, BookOpen, Target, Brain } from 'lucide-react';

export function Achievements() {
  const [counts, setCounts] = useState({ problems: 0, mentored: 0, projects: 0, hours: 0, communities: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const stats = [
    { key: 'mentored', value: 50, label: 'Developers Mentored', icon: Users, suffix: '+' },
    { key: 'projects', value: 10, label: 'Projects Completed', icon: Code2, suffix: '+' },
    { key: 'hours', value: 1200, label: 'Learning Hours', icon: BookOpen, suffix: '+' },
    { key: 'communities', value: 25, label: 'Tech Communities', icon: Target, suffix: '+' },
  ];

  const platforms = [
    { name: 'LeetCode', url: 'https://leetcode.com/u/srishtisharma2106/', color: 'text-orange-600', bg: 'bg-orange-50' },
    { name: 'CodeChef', url: '#', color: 'text-amber-600', bg: 'bg-amber-50' },
    { name: 'HackerRank', url: '#', color: 'text-green-600', bg: 'bg-green-50' },
    { name: 'InterviewBit', url: '#', color: 'text-blue-600', bg: 'bg-blue-50' },
    { name: 'SPOJ', url: '#', color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
          const duration = 1500;
          const stepTime = 25;
          
          stats.forEach(stat => {
            const steps = duration / stepTime;
            const increment = stat.value / steps;
            let current = 0;
            const timer = setInterval(() => {
              current += increment;
              if (current >= stat.value) {
                setCounts(prev => ({ ...prev, [stat.key]: stat.value }));
                clearInterval(timer);
              } else {
                setCounts(prev => ({ ...prev, [stat.key]: Math.floor(current) }));
              }
            }, stepTime);
          });

          // 300 counter
          let problemsCurrent = 0;
          const problemsIncrement = 300 / (duration / stepTime);
          const problemsTimer = setInterval(() => {
            problemsCurrent += problemsIncrement;
            if (problemsCurrent >= 300) {
              setCounts(prev => ({ ...prev, problems: 300 }));
              clearInterval(problemsTimer);
            } else {
              setCounts(prev => ({ ...prev, problems: Math.floor(problemsCurrent) }));
            }
          }, stepTime);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [isVisible]);

  return (
    <section ref={sectionRef} className="py-16 md:py-24 bg-gradient-to-br from-pink-50 via-white to-pink-50 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center max-w-2xl mx-auto mb-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-100 to-rose-100 text-pink-600 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            <Medal className="w-4 h-4" />
            <span>Honors & Recognition</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Key <span className="bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">Achievements</span>
          </h2>
          <p className="text-gray-500 text-lg">Metrics that reflect impact, dedication, and continuous growth.</p>
        </div>

        {/* Stats Grid - 4 Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {stats.map((stat, idx) => (
            <div
              key={stat.key}
              className={`bg-white rounded-2xl shadow-md border border-pink-100 hover:shadow-xl hover:border-pink-200 hover:-translate-y-1 transition-all duration-300 p-6 text-center transform transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              <div className="flex justify-center mb-4">
                <div className="p-3 rounded-xl bg-pink-50 group-hover:bg-pink-100 transition-colors">
                  <stat.icon className="w-7 h-7 text-pink-500" />
                </div>
              </div>
              <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent mb-1">
                {counts[stat.key as keyof typeof counts].toLocaleString()}{stat.suffix}
              </div>
              <p className="text-gray-600 font-medium text-sm md:text-base">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* 300+ Algorithmic Problems - Hero Card */}
        <div className={`mb-12 transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="bg-gradient-to-r from-white to-pink-50 rounded-2xl shadow-lg border border-pink-200 overflow-hidden hover:shadow-xl transition-all duration-300">
            <div className="p-6 md:p-8">
              <div className="flex flex-col md:flex-row items-center gap-6">
                {/* Trophy Icon */}
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 bg-gradient-to-br from-pink-100 to-rose-100 rounded-2xl flex items-center justify-center">
                    <Trophy className="w-10 h-10 text-pink-500 animate-pulse" />
                  </div>
                </div>

                {/* Counter & Platforms */}
                <div className="flex-1 text-center md:text-left">
                  <div className="inline-block">
                    <div className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">
                      {counts.problems.toLocaleString()}+
                    </div>
                    <div className="text-xs text-gray-400 mt-1 flex items-center gap-1 justify-center md:justify-start">
                      <TrendingUp className="w-3 h-3 text-green-500" />
                      <span>Algorithmic Problems Solved</span>
                    </div>
                  </div>
                  
                  {/* Platform Links */}
                  <div className="flex flex-wrap justify-center md:justify-start gap-2 mt-4">
                    {platforms.map((p) => (
                      <a
                        key={p.name}
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-full ${p.bg} ${p.color} hover:shadow-md transition-all duration-300 hover:scale-105`}
                      >
                        {p.name}
                        <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </a>
                    ))}
                  </div>
                </div>

                {/* Badge */}
                <div className="flex-shrink-0 bg-gradient-to-br from-pink-100 to-rose-100 p-4 rounded-xl text-center min-w-[110px]">
                  <Brain className="w-8 h-8 text-pink-500 mx-auto mb-1" />
                  <div className="font-bold text-pink-600 text-sm">Top 5%</div>
                  <div className="text-xs text-gray-500">Global Rank</div>
                  <div className="flex justify-center gap-0.5 mt-2">
                    {[...Array(5)].map((_, i) => (
                      <Sparkles key={i} className="w-2.5 h-2.5 text-pink-400" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Empowering Women Banner */}
        <div className={`rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-pink-500 p-8 md:p-10 text-white transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-3">
              <Award className="w-6 h-6" />
              <h3 className="text-2xl md:text-3xl font-bold">Empowering Women in Tech</h3>
            </div>
            <p className="text-pink-100 text-lg leading-relaxed mb-6">
              Beyond the code, my mission is to create pathways for women to thrive in technology.
              Through mentorship, community building, and advocacy, I'm committed to changing the face
              of tech and proving that diversity drives innovation.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="px-6 py-2.5 rounded-xl bg-white text-pink-600 font-semibold hover:bg-pink-50 transition-all shadow-md flex items-center gap-2">
                Join the Movement <ExternalLink className="w-4 h-4" />
              </button>
              <button className="px-6 py-2.5 rounded-xl border border-white text-white font-semibold hover:bg-white/10 transition-all">
                Learn More
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-10 pt-6 border-t border-pink-100 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-400">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span>Public · Anyone on the internet with the URL</span>
          </div>
          <div className="flex items-center gap-4 mt-2 sm:mt-0">
            
          </div>
        </div>
      </div>
    </section>
  );
}
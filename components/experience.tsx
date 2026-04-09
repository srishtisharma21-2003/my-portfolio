'use client';

import { Briefcase, GraduationCap, ExternalLink, TrendingUp, Code, Layout, Zap, Award, GitBranch, Database, Shield, BarChart, Server, Rocket, Sparkles, Eye, Heart, Film } from 'lucide-react';
import { useState } from 'react';

export function Experience() {
  const [showCertModal, setShowCertModal] = useState(false);

  const experiences = [
    {
      role: 'Java Full Stack Developer Intern',
      company: 'Filmy Funds',
      followers: '2.7 Lakh+ LinkedIn Followers',
      period: 'Jul 2025 - Sep 2025',
      duration: '3 months',
      impactMetrics: [
        { label: 'Higher Engagement', value: '30%', icon: TrendingUp, color: '#ec4899', description: 'A/B Testing Driven' },
        { label: 'Bounce Rate Drop', value: '25%', icon: BarChart, color: '#f43f5e', description: 'UI Optimization' },
        { label: 'API Response', value: '<10ms', icon: Zap, color: '#ec4899', description: 'Query Optimization' },
        { label: 'Test Coverage', value: '100%', icon: Shield, color: '#f43f5e', description: 'JUnit + Postman' }
      ],
      achievements: [
        'Developed responsive web interfaces using HTML, CSS, JavaScript, and Bootstrap for multi-device support',
        'Implemented backend modules using Java and Spring MVC to support scalable feature development',
        'Architected and deployed RESTful APIs with optimized SQL queries, improving data retrieval performance to under 10ms',
        'Executed A/B testing on multiple UI flows, resulting in 30% higher engagement and 25% drop in bounce rate',
        'Achieved 100% REST API test coverage using Postman and JUnit for robust backend performance'
      ],
      technicalHighlights: [
        { tech: 'React.js', level: 'Advanced', icon: Code },
        { tech: 'Spring Boot', level: 'Advanced', icon: Server },
        { tech: 'REST APIs', level: 'Expert', icon: Database },
        { tech: 'Git/GitHub', level: 'Advanced', icon: GitBranch }
      ],
      certificate: {
        date: 'Sep 9, 2025',
        certNo: '2025100006',
        viewLink: 'https://drive.google.com/file/d/1ebfXtqBSORkiDmgiCs28nAzIfDxspNjd/view?usp=sharing'
      }
    }
  ];

  const projects = [
    {
      name: 'Interactive Dashboard Platform',
      description: 'Built responsive React components with real-time data visualization',
      impact: '20% increase in user retention'
    },
    {
      name: 'API Documentation Suite',
      description: 'Created comprehensive Swagger/OpenAPI documentation for 15+ endpoints',
      impact: '40% faster developer onboarding'
    }
  ];

  const education = {
    school: 'I.K. Gujral Punjab Technical University, India',
    degree: 'B.Tech Computer Science and Engineering',
    period: 'Expected Jan 2026',
    cgpa: '8.5',
    relevantCourses: ['Data Structures', 'Web Development', 'Database Management', 'Software Engineering']
  };

  return (
    <>
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-br from-white via-pink-50 to-white">
        {/* Bright pink decorative elements */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-pink-400 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-pink-400 to-transparent" />
        
        {/* Floating pink bubbles */}
        <div className="absolute top-20 left-0 w-96 h-96 bg-pink-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-0 w-96 h-96 bg-pink-300/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-pink-100/20 rounded-full blur-3xl" />
        
        {/* Film reel decorative dots */}
        <div className="absolute top-32 right-12 w-2 h-2 bg-pink-400 rounded-full opacity-60" />
        <div className="absolute bottom-32 left-12 w-3 h-3 bg-pink-500 rounded-full opacity-40" />
        <div className="absolute top-1/3 left-1/4 w-1.5 h-1.5 bg-pink-300 rounded-full opacity-50" />

        <div className="container mx-auto max-w-7xl relative z-10">
          {/* IMPACT HEADER - Matching your image */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-pink-100 to-pink-200 border border-pink-300 shadow-sm mb-6">
              <Film className="w-4 h-4 text-pink-600" />
              <span className="text-sm font-semibold text-pink-700">
                My Professional Journey
              </span>
            </div>
            
            <h2 className="text-5xl md:text-6xl font-black mb-6">
              <span className="bg-gradient-to-r from-pink-600 via-pink-500 to-rose-600 bg-clip-text text-transparent">
                Where I've Made
              </span>
              <br />
              <span className="bg-gradient-to-r from-pink-700 via-rose-600 to-pink-700 bg-clip-text text-transparent">
                Impact
              </span>
            </h2>
            
            <div className="w-32 h-1 bg-gradient-to-r from-pink-400 via-pink-500 to-pink-400 mx-auto rounded-full mb-6" />
            
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Full-stack development with measurable impact — optimized performance, 
              enhanced UX, and delivered scalable enterprise solutions
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Experience Column - Takes 2/3 width */}
            <div className="lg:col-span-2 space-y-8">
              {/* Experience Card */}
              {experiences.map((exp, idx) => (
                <div 
                  key={idx} 
                  className="group relative rounded-2xl bg-white border-2 border-pink-100 shadow-lg hover:shadow-2xl hover:shadow-pink-200/50 transition-all duration-500 hover:-translate-y-1 overflow-hidden"
                >
                  {/* Premium pink gradient border on hover */}
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-400 via-rose-400 to-pink-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" style={{ zIndex: -2 }} />
                  <div className="absolute inset-[2px] bg-white rounded-2xl" style={{ zIndex: -1 }} />
                  
                  <div className="relative p-6 md:p-8">
                    {/* Header with Company Badge */}
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                      <div>
                        <div className="flex items-center gap-2 mb-2 flex-wrap">
                          <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
                            {exp.role}
                          </h3>
                          <span className="px-3 py-1 text-xs font-semibold bg-pink-100 text-pink-600 rounded-full">
                            Full-time
                          </span>
                        </div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-pink-600 font-semibold">{exp.company}</span>
                          <span className="text-gray-400">•</span>
                          <span className="text-gray-500 text-sm">{exp.followers}</span>
                          <span className="text-gray-400">•</span>
                          <span className="text-gray-500 text-sm">{exp.period}</span>
                        </div>
                      </div>
                      
                      <button
                        onClick={() => setShowCertModal(true)}
                        className="flex items-center gap-2 px-4 py-2 bg-pink-50 hover:bg-pink-100 rounded-xl transition-all border border-pink-200 hover:border-pink-400"
                      >
                        <Eye className="w-4 h-4 text-pink-600" />
                        <span className="text-sm font-medium text-pink-700">View Internship Certificate</span>
                      </button>
                    </div>

                    {/* Impact Metrics Grid - Pink Theme */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                      {exp.impactMetrics.map((metric, midx) => {
                        const MetricIcon = metric.icon;
                        return (
                          <div 
                            key={midx} 
                            className="text-center p-3 rounded-xl bg-gradient-to-br from-pink-50 to-pink-100/50 border border-pink-200"
                          >
                            <MetricIcon className="w-6 h-6 mx-auto mb-2" style={{ color: metric.color }} />
                            <p className="text-xl font-black text-gray-900">{metric.value}</p>
                            <p className="text-xs font-semibold text-gray-700">{metric.label}</p>
                            <p className="text-[10px] text-pink-600 mt-1">{metric.description}</p>
                          </div>
                        );
                      })}
                    </div>

                    {/* Key Achievements */}
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-pink-600 uppercase tracking-wider mb-3 flex items-center gap-2">
                        <Award className="w-4 h-4" />
                        Key Contributions
                      </h4>
                      <ul className="space-y-2">
                        {exp.achievements.map((achievement, aidx) => (
                          <li key={aidx} className="flex gap-2 text-gray-700 text-sm leading-relaxed">
                            <span className="text-pink-500 text-lg leading-5 flex-shrink-0">✦</span>
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technical Stack Highlights */}
                    <div className="pt-4 border-t border-pink-100">
                      <h4 className="text-sm font-semibold text-pink-600 uppercase tracking-wider mb-3 flex items-center gap-2">
                        <Code className="w-4 h-4" />
                        Technical Stack
                      </h4>
                      <div className="flex flex-wrap gap-3">
                        {exp.technicalHighlights.map((tech, tidx) => {
                          const TechIcon = tech.icon;
                          return (
                            <div key={tidx} className="flex items-center gap-2 px-3 py-1.5 bg-pink-50 rounded-lg border border-pink-200">
                              <TechIcon className="w-4 h-4 text-pink-600" />
                              <span className="text-sm font-medium text-gray-700">{tech.tech}</span>
                              <span className="text-xs text-pink-600">{tech.level}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Certificate Footer */}
                    <div className="mt-4 pt-3 text-xs text-gray-500 border-t border-pink-100 flex justify-between items-center">
                      <span>Cert. No: {exp.certificate.certNo}</span>
                      <span>Issued: {exp.certificate.date}</span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Additional Projects Impact - Pink Theme */}
              <div className="rounded-2xl bg-gradient-to-r from-pink-50 to-rose-50 p-6 border border-pink-200">
                <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-pink-600" />
                  Additional Impact Highlights
                </h4>
                <div className="grid md:grid-cols-2 gap-4">
                  {projects.map((project, pidx) => (
                    <div key={pidx} className="p-3 bg-white rounded-lg border border-pink-100">
                      <p className="font-semibold text-gray-800">{project.name}</p>
                      <p className="text-sm text-gray-600">{project.description}</p>
                      <p className="text-xs text-pink-600 mt-1">📈 {project.impact}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Education & Skills Column */}
            <div className="space-y-6">
              {/* Education Card */}
              <div className="rounded-2xl bg-white border-2 border-pink-100 p-6 shadow-lg hover:shadow-xl transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center">
                    <GraduationCap className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">Education</h3>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider">Institution</p>
                    <p className="font-semibold text-gray-800">{education.school}</p>
                  </div>
                  
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider">Degree</p>
                    <p className="font-semibold text-gray-800">{education.degree}</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-xl bg-pink-50 border border-pink-200">
                      <p className="text-xs text-gray-500">Completion</p>
                      <p className="font-bold text-pink-600">{education.period}</p>
                    </div>
                    <div className="p-3 rounded-xl bg-pink-50 border border-pink-200">
                      <p className="text-xs text-gray-500">CGPA</p>
                      <p className="font-bold text-pink-600">{education.cgpa}</p>
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">Relevant Coursework</p>
                    <div className="flex flex-wrap gap-2">
                      {education.relevantCourses.map((course, cidx) => (
                        <span key={cidx} className="px-2 py-1 text-xs bg-pink-100 text-pink-700 rounded-full">
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Quote Card - Pink Theme */}
              <div className="rounded-2xl bg-gradient-to-br from-pink-500 to-rose-600 p-6 text-white">
                <Heart className="w-8 h-8 mb-3 opacity-80" />
                <p className="text-lg font-medium italic leading-relaxed">
                  "Passionate full-stack developer with a track record of delivering measurable impact through optimized code, intuitive UIs, and robust API architecture."
                </p>
                <div className="mt-4 pt-3 border-t border-white/20">
                  <p className="text-sm font-semibold">Open to opportunities</p>
                  <p className="text-xs opacity-80">Available for FAANG+ interviews</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certificate Modal */}
      {showCertModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" onClick={() => setShowCertModal(false)}>
          <div className="relative max-w-4xl w-full bg-white rounded-2xl shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="absolute top-4 right-4 z-10">
              <button
                onClick={() => setShowCertModal(false)}
                className="w-8 h-8 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center transition-colors"
              >
                ✕
              </button>
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-bold text-pink-600 mb-4 text-center">Internship Certificate</h3>
              <div className="relative w-full aspect-[1/1.4] bg-gray-100 rounded-lg overflow-hidden">
                <iframe
                  src="https://drive.google.com/file/d/1ebfXtqBSORkiDmgiCs28nAzIfDxspNjd/preview"
                  className="absolute inset-0 w-full h-full"
                  allow="autoplay"
                />
              </div>
              <div className="mt-4 text-center">
                <a
                  href="https://drive.google.com/file/d/1ebfXtqBSORkiDmgiCs28nAzIfDxspNjd/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-pink-500 hover:bg-pink-600 text-white rounded-lg transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  Open in New Tab
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
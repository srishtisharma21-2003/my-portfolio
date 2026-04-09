'use client';

import { Award, Calendar, Star, Sparkles, Clock, Trophy, Eye, Download } from 'lucide-react';
import { useState, useEffect } from 'react';

export function Certifications() {
  const [hoveredCert, setHoveredCert] = useState<number | null>(null);
  const [particles, setParticles] = useState<Array<{ left: string; top: string; delay: string; duration: string }>>([]);

  useEffect(() => {
    setParticles(Array.from({ length: 20 }, () => ({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: `${Math.random() * 5}s`,
      duration: `${3 + Math.random() * 4}s`,
    })));
  }, []);

  // Updated certifications: DSA card removed, all use real images from /public/images
  const certifications = [
    {
      title: 'Python & Machine Learning',
      issuer: 'Coding Club India | AI Mafia',
      date: 'Sep 2024 - Nov 2024',
      credentialId: 'ML-PY-2024',
      description: 'Completed comprehensive ML program covering regression, classification, clustering, and neural networks. Built real-world predictive models.',
      image: '/images/ml-python-certificate.jpg',
      pdfUrl: '/aiMLCertificate.jpg',          // optional original PDF
      skills: ['Python', 'Scikit-learn', 'Pandas', 'TensorFlow'],
      isPdf: false,
    },
    {
      title: 'Introduction to Generative AI',
      issuer: 'Google Cloud | Coursera',
      date: 'Sep 2025',
      credentialId: 'GCP-GENAI-2025',
      description: 'Google Cloud certified in Generative AI fundamentals, LLMs, prompt engineering, and responsible AI practices.',
      image: '/images/genai-google-certificate.jpg',
      pdfUrl: '/Coursera gen ai google certificate.pdf',
      skills: ['Generative AI', 'LLMs', 'Prompt Engineering', 'Google Cloud'],
      isPdf: false,
    },
    {
      title: 'Mobile Malware Detection & Forensics',
      issuer: 'ISEA Phase III | MeitY | IKGPTU',
      date: 'Oct 2025',
      credentialId: 'ISEA/BTC/MDS/2025/909278',
      description: '5-day bootcamp on hands-on mobile malware analysis, forensic tools, and detection techniques sponsored by Ministry of Electronics & IT.',
      image: '/images/malware-forensics-certificate.jpg',
      pdfUrl: '/QUIZ on Mobile Malware Detection and Forensics_909278_SrishtiSharma.pdf',
      skills: ['Malware Analysis', 'Mobile Security', 'Digital Forensics', 'Cybersecurity'],
      isPdf: false,
    },
    {
      title: 'Frontend & UI Design Internship',
      issuer: 'Startup',
      date: 'Mar 2025 - Aug 2025',
      credentialId: 'FF2025J20100010',
      description: '6-month internship completing frontend development and UI design projects with proven competency and dedication.',
      image: '/images/frontend-ui-certificate.jpg',
      pdfUrl: '/certi_no_202500006 (1)_page-0001.jpg',
      skills: ['React', 'UI/UX Design', 'Frontend Dev', 'Responsive Design'],
      isPdf: false,
    },
    {
      title: 'BuildWithIndia Finalist',
      issuer: 'HackWithIndia',
      date: '2025',
      credentialId: 'Top 5,000/25,000',
      description: 'Ranked among top 5,000 teams out of 25,000+ participating teams nationwide. Finale held at Google Office, recognized for outstanding achievement.',
      image: '/images/buildwithindia-certificate.jpg',
      pdfUrl: '/certificates.png',
      skills: ['Hackathon', 'Team Collaboration', 'Innovation', 'Project Building'],
      isPdf: false,
    },
    {
      title: 'Data Analytics Simulation',
      issuer: 'Deloitte',
      date: 'Aug 2025',
      credentialId: 'Deloitte-2025',
      description: 'Completed Deloitte Data Analytics Job Simulation with focus on forensic technology and data analysis practical tasks.',
      image: '/images/deloitte-analytics-certificate.jpg',
      pdfUrl: '/deloit certificate_page-0001.jpg',
      skills: ['Data Analytics', 'Forensic Tech', 'Business Intelligence', 'Analysis'],
      isPdf: false,
    },
    {
      title: 'GenAI Powered Data Analytics',
      issuer: 'Tata',
      date: 'Aug 2025',
      credentialId: 'Tata-GenAI-2025',
      description: 'Tata job simulation focusing on GenAI-powered data analytics workflows and modern analytical techniques.',
      image: '/images/tata-genai-certificate.jpg',
      pdfUrl: '/tata certification_page-0001.jpg',
      skills: ['GenAI', 'Data Analytics', 'AI Integration', 'Business Analytics'],
      isPdf: false,
    },
  ];

  return (
    <section id="certifications" className="py-20 relative min-h-screen bg-white overflow-hidden">
      {/* Background elements (unchanged) */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-pink-50 to-white" />
      <div className="absolute top-20 right-10 w-72 h-72 bg-pink-300/40 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-pink-200/50 rounded-full blur-3xl animate-pulse delay-1000" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-pink-100/60 rounded-full blur-3xl" />

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {particles.map((p, i) => (
          <div key={i} className="absolute w-1.5 h-1.5 bg-pink-400/60 rounded-full" style={{ left: p.left, top: p.top, animation: `float ${p.duration} ease-in-out infinite`, animationDelay: p.delay }} />
        ))}
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="space-y-16">
          {/* Header */}
          <div className="space-y-4 max-w-3xl text-center mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-100 border border-pink-300 shadow-sm mx-auto">
              <Sparkles className="w-4 h-4 text-pink-600" />
              <span className="text-sm font-semibold text-pink-700">My Credentials & Achievements</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Certifications &{' '}
              <span className="bg-gradient-to-r from-pink-500 via-pink-600 to-rose-500 bg-clip-text text-transparent">Excellence</span>
            </h2>
            <p className="text-lg text-gray-600">7+ Industry-Recognized Certifications from Google, Deloitte, Tata, MeitY & More</p>
          </div>

          {/* Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {certifications.map((cert, idx) => {
              // Use pdfUrl if available, otherwise the image itself
              const viewFile = cert.pdfUrl || cert.image;
              const downloadFile = cert.pdfUrl || cert.image;

              return (
                <div
                  key={idx}
                  className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-pink-100 hover:border-pink-300"
                  onMouseEnter={() => setHoveredCert(idx)}
                  onMouseLeave={() => setHoveredCert(null)}
                >
                  {/* Image Preview */}
                  <div className="relative h-56 bg-gradient-to-br from-pink-50 to-white overflow-hidden">
                    {!cert.isPdf ? (
                      <img
                        src={cert.image}
                        alt={cert.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-pink-50">
                        <div className="w-20 h-20 bg-pink-100 rounded-2xl flex items-center justify-center mb-3 shadow-inner">
                          <Award className="w-10 h-10 text-pink-500" />
                        </div>
                        <p className="text-pink-600 text-sm font-medium">PDF Certificate</p>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent" />
                    <div className={`absolute inset-0 bg-pink-500/20 backdrop-blur-sm flex items-center justify-center gap-3 transition-opacity duration-300 ${hoveredCert === idx ? 'opacity-100' : 'opacity-0'}`}>
                      <a
                        href={viewFile}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-pink-600 hover:bg-pink-700 text-white rounded-full px-4 py-2 flex items-center gap-2 transition transform hover:scale-105 shadow-md"
                      >
                        <Eye className="w-4 h-4" />
                        <span>View</span>
                      </a>
                      <a
                        href={downloadFile}
                        download
                        className="bg-white hover:bg-gray-100 text-pink-600 rounded-full px-4 py-2 flex items-center gap-2 transition transform hover:scale-105 shadow-md border border-pink-200"
                      >
                        <Download className="w-4 h-4" />
                        <span>Download</span>
                      </a>
                    </div>
                    <div className="absolute top-3 left-3 bg-pink-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow">
                      {cert.isPdf ? 'PDF' : 'Certificate'}
                    </div>
                    <div className="absolute top-3 right-3">
                      <Sparkles className="w-4 h-4 text-pink-400 animate-pulse" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-4">
                    <div>
                      <h3 className="font-bold text-xl text-gray-800 group-hover:text-pink-600 transition-colors">{cert.title}</h3>
                      <p className="text-pink-500 text-sm font-semibold mt-1">{cert.issuer}</p>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">{cert.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {cert.skills.slice(0, 3).map((s, i) => (
                        <span key={i} className="px-2 py-1 text-xs rounded-full bg-pink-50 text-pink-700 border border-pink-200 font-medium">{s}</span>
                      ))}
                      {cert.skills.length > 3 && (
                        <span className="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-500">+{cert.skills.length - 3}</span>
                      )}
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-pink-100">
                      <div className="flex items-center gap-2 text-pink-500 text-sm">
                        <Calendar className="w-4 h-4" />
                        {cert.date}
                      </div>
                      <div className="text-xs text-pink-600 font-mono bg-pink-50 px-2 py-1 rounded border border-pink-200">
                        {cert.credentialId}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Stats - updated count to 7+ */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
            {[
              { icon: Trophy, label: 'Certifications', value: '7+' },
              { icon: Award, label: 'Top Performer', value: 'Top 5,000' },
              { icon: Clock, label: 'Total Hours', value: '200+' },
              { icon: Star, label: 'Completion Rate', value: '100%' }
            ].map((stat, i) => (
              <div key={i} className="text-center p-6 rounded-2xl bg-white shadow-md border border-pink-100 hover:border-pink-300 transition-all hover:-translate-y-1 group">
                <stat.icon className="w-8 h-8 text-pink-500 mx-auto mb-2 group-hover:scale-110 transition" />
                <div className="text-2xl font-bold text-gray-800">{stat.value}</div>
                <div className="text-sm text-pink-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); opacity: 0; }
          50% { transform: translateY(-20px) translateX(10px); opacity: 1; }
        }
      `}</style>
    </section>
  );
}
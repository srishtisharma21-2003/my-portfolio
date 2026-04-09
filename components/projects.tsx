'use client';

import { Github, ExternalLink } from 'lucide-react';

export function Projects() {
  const projects = [
    {
      title: 'Twitter Clone: Scalable Social Media Platform',
      description: 'Full-stack tweet-sharing platform designed for 1M+ users with complete backend logic and optimization.',
      tags: ['HTML', 'CSS', 'JavaScript', 'PostgreSQL', 'Spring MVC'],
      metrics: [
        { label: 'Users', value: '1M+' },
        { label: 'Query Speed', value: '<10ms' },
        { label: 'API Latency', value: '<50ms' },
        { label: 'Test Coverage', value: '100%' }
      ],
      highlights: [
        '10+ features including Login, Signup, Tweet Creation, Follow system',
        'Enhanced PostgreSQL read queries for sub-10ms response times',
        '100% REST API test coverage using Postman and JUnit',
        'Backend API latency under 50ms'
      ],
      color: 'from-primary to-secondary',
      link: '#'
    },
    {
      title: 'Bollywood Movie Songs Downloader',
      description: 'Multithreaded crawling engine for fast and reliable music downloads with 95% success rate.',
      tags: ['Java', 'Spring MVC', 'Multithreading', 'Web Crawling'],
      metrics: [
        { label: 'Speed Improvement', value: '50x' },
        { label: 'Success Rate', value: '95%' },
        { label: 'Connections', value: 'Stable' },
        { label: 'Scale', value: 'Large' }
      ],
      highlights: [
        'Engineered multithreaded crawling achieving 50x faster downloads',
        'Leveraged Java HttpClient for stable secure connections',
        'Managed large-scale song metadata extraction with minimal failure',
        'Optimized thread management for reliable performance'
      ],
      color: 'from-secondary to-accent',
      link: '#'
    },
    {
      title: 'Wikipedia Fetcher API',
      description: 'High-performance Wikipedia query engine supporting JSON and HTML outputs with 99.9% accuracy.',
      tags: ['Java', 'Spring MVC', 'PostgreSQL', 'HTML', 'CSS', 'JavaScript'],
      metrics: [
        { label: 'Query Speed', value: '<400ms' },
        { label: 'Success Rate', value: '99.9%' },
        { label: 'Queries Tested', value: '1000+' },
        { label: 'Output Formats', value: '2' }
      ],
      highlights: [
        'Built Wikipedia query engine supporting JSON and HTML outputs',
        'Retrieved and processed live data with API responses under 400ms',
        'Designed efficient controller-service architecture',
        'Tested with 1000+ keyword queries ensuring 99.9% accuracy'
      ],
      color: 'from-accent to-primary',
      link: '#'
    },
    {
      title: 'Hospital Records Scraper',
      description: 'Multithreaded medical data crawler extracting hospital information 50x faster with 95% accuracy.',
      tags: ['Java', 'Spring MVC', 'Multithreading', 'Web Crawling'],
      metrics: [
        { label: 'Speed Improvement', value: '50x' },
        { label: 'Success Rate', value: '95%' },
        { label: 'Data Extraction', value: 'Optimized' },
        { label: 'Error Rate', value: 'Minimal' }
      ],
      highlights: [
        'Engineered multithreaded crawler for 50x faster data extraction',
        'Utilized Java HttpClient for secure medical data retrieval',
        'Processed large-scale hospital metadata with optimized threading',
        '95% data retrieval success rate with minimal errors'
      ],
      color: 'from-primary to-accent',
      link: '#'
    }
  ];

  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-muted">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fadeInUp">
          <h2 className="text-5xl md:text-6xl font-black gradient-text-rainbow mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Showcasing my best work in full-stack development, microservices, and performance optimization
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary via-secondary to-accent mx-auto rounded-full mt-4" />
        </div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="book-page rounded-2xl p-8 space-y-6 animate-bounce-in hover-lift group"
              style={{ animationDelay: `${idx * 0.15}s` }}
            >
              {/* Project Title & Description */}
              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-all">
                  {project.title}
                </h3>
                <p className="text-foreground/70 leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, tidx) => (
                  <span
                    key={tidx}
                    className="px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-primary/10 to-secondary/10 text-primary border border-primary/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Key Metrics */}
              <div className="grid grid-cols-4 gap-2">
                {project.metrics.map((metric, midx) => (
                  <div key={midx} className="text-center p-2 rounded-lg bg-muted/50">
                    <p className="text-sm font-black gradient-text-pink">{metric.value}</p>
                    <p className="text-xs text-muted-foreground font-semibold">{metric.label}</p>
                  </div>
                ))}
              </div>

              {/* Highlights */}
              <div className="space-y-2">
                <p className="text-sm font-bold text-foreground/60 uppercase">Key Highlights</p>
                <ul className="space-y-1">
                  {project.highlights.map((highlight, hidx) => (
                    <li key={hidx} className="flex gap-2 text-sm text-foreground/70">
                      <span className="text-secondary font-bold flex-shrink-0">→</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Links */}
              <div className="flex gap-3 pt-4 border-t border-primary/20">
                <a href={project.link} className="flex items-center gap-2 text-primary hover:text-secondary transition-colors font-semibold text-sm">
                  <Github className="w-4 h-4" />
                  GitHub
                </a>
                <a href={project.link} className="flex items-center gap-2 text-accent hover:text-primary transition-colors font-semibold text-sm">
                  <ExternalLink className="w-4 h-4" />
                  Live Demo
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

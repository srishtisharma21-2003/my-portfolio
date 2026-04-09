'use client';

import { Code2, Database, Zap } from 'lucide-react';

export function Skills() {
  const skillCategories = [
    {
      category: 'Languages & Frameworks',
      icon: Code2,
      skills: ['Java', 'Spring MVC', 'HTML5', 'CSS3', 'JavaScript', 'React', 'Bootstrap'],
      proficiency: 95,
      color: 'from-primary to-secondary'
    },
    {
      category: 'Databases & Tools',
      icon: Database,
      skills: ['PostgreSQL', 'MongoDB', 'Git', 'Docker', 'Postman', 'JUnit', 'Maven'],
      proficiency: 90,
      color: 'from-secondary to-accent'
    },
    {
      category: 'Problem Solving',
      icon: Zap,
      skills: ['Data Structures', 'Algorithms', 'Multithreading', 'Web Crawling', 'API Design', 'Database Optimization', 'REST APIs'],
      proficiency: 95,
      color: 'from-accent to-primary'
    },
  ];

  const stats = [
    { label: 'LeetCode Problems', value: '300+' },
    { label: 'Projects Completed', value: '4+' },
    { label: 'Certifications', value: '5+' },
    { label: 'CGPA', value: '8.5' }
  ];

  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-muted to-white">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fadeInUp">
          <h2 className="text-5xl md:text-6xl font-black gradient-text-rainbow mb-4">
            Technical Arsenal
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Mastering full-stack development with expertise in Java, Spring Boot, and modern web technologies
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary via-secondary to-accent mx-auto rounded-full mt-4" />
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={index}
                className="book-page rounded-2xl p-8 space-y-6 animate-bounce-in hover-lift"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${category.color} flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">{category.category}</h3>
                  
                  {/* Proficiency Bar */}
                  <div className="space-y-2 mb-6">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground font-semibold">Proficiency</span>
                      <span className={`font-black text-lg bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}>
                        {category.proficiency}%
                      </span>
                    </div>
                    <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${category.color} rounded-full transition-all duration-1000`}
                        style={{ width: `${category.proficiency}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Skills Tags */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="inline-block px-3 py-1.5 rounded-full text-xs font-bold bg-gradient-to-r from-primary/10 to-secondary/10 text-primary border border-primary/30 hover:border-primary/80 transition-all"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, idx) => (
            <div key={idx} className="book-page rounded-xl p-6 text-center animate-countUp hover-lift" style={{ animationDelay: `${idx * 0.1}s` }}>
              <p className="text-3xl md:text-4xl font-black gradient-text-pink mb-2">{stat.value}</p>
              <p className="text-sm text-muted-foreground font-semibold">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

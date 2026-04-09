'use client';

import { useState, useEffect } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { FixedImage } from './fixed-image';

interface HeroParticle {
  id: number;
  left: number;
  top: number;
  delay: number;
  color: string;
}

export function Hero() {
  const [displayText, setDisplayText] = useState('');
  const [particles, setParticles] = useState<HeroParticle[]>([]);
  
  const fullText = 'Full-Stack Developer | Girl in Tech | AI Enthusiast';
  const [isComplete, setIsComplete] = useState(false);

  const colors = ['#ff1493', '#ff69b4', '#c77dff', '#00d9ff', '#ffd60a'];

  // Generate particles only on client to avoid hydration mismatch
  useEffect(() => {
    const generatedParticles = [...Array(20)].map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: i * 0.15,
      color: colors[i % colors.length],
    }));
    setParticles(generatedParticles);
  }, []);

  useEffect(() => {
    if (displayText.length < fullText.length) {
      const timer = setTimeout(() => {
        setDisplayText(fullText.slice(0, displayText.length + 1));
      }, 40);
      return () => clearTimeout(timer);
    } else {
      setIsComplete(true);
    }
  }, [displayText]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-white to-muted pt-20 pb-10">
      {/* Animated Background Shapes */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-72 h-72 bg-primary rounded-full mix-blend-multiply filter blur-3xl animate-float" />
        <div className="absolute top-40 right-10 w-72 h-72 bg-secondary rounded-full mix-blend-multiply filter blur-3xl animate-float" style={{ animationDelay: '-2s' }} />
        <div className="absolute bottom-10 left-1/2 w-72 h-72 bg-accent rounded-full mix-blend-multiply filter blur-3xl animate-float" style={{ animationDelay: '-4s' }} />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 opacity-40">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute w-2 h-2 rounded-full animate-particles"
            style={{
              left: `${particle.left}%`,
              top: `${particle.top}%`,
              backgroundColor: particle.color,
              animationDelay: `${particle.delay}s`,
              filter: `drop-shadow(0 0 3px ${particle.color})`,
            }}
          />
        ))}
      </div>

      {/* Book/Page Background Lines */}
      <div className="absolute inset-0 opacity-[0.03]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="lines" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="40" stroke="#ff1493" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#lines)" />
        </svg>
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-6 animate-fadeInUp">
              {/* Badge */}
              <div className="inline-block">
                <div className="px-4 py-2 rounded-full border-2 border-primary/40 bg-gradient-to-r from-primary/10 to-secondary/10 backdrop-blur-sm hover:border-primary/80 transition-all">
                  <span className="text-primary text-sm font-bold flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    Welcome to my Story
                  </span>
                </div>
              </div>
              
              {/* Main Title */}
              <div>
                <h1 className="text-6xl md:text-7xl lg:text-8xl font-black leading-tight text-balance">
                  <span className="block text-foreground">Srishti</span>
                  <span className="block gradient-text-rainbow">Sharma</span>
                </h1>
              </div>

              {/* Tagline with typing effect */}
              <div className="h-16">
                <p className="text-xl md:text-2xl font-bold text-foreground">
                  {displayText}
                  {!isComplete && <span className="animate-pulse text-primary ml-1">✨</span>}
                </p>
              </div>

              {/* Description */}
              <p className="text-base md:text-lg text-foreground/80 leading-relaxed max-w-lg font-medium">
                Empowering women in tech by building scalable solutions with <span className="text-primary font-bold">Java, Spring Boot,</span> and modern web technologies. Solved <span className="text-secondary font-bold">300+ algorithmic problems</span> and created <span className="text-accent font-bold">4+ impactful projects</span>.
              </p>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-4 py-4">
                <div className="book-page rounded-xl p-3 text-center group hover:scale-105 transition-all duration-300">
                  <p className="text-2xl font-black gradient-text-pink">300+</p>
                  <p className="text-xs text-muted-foreground font-semibold">LeetCode Problems</p>
                </div>
                <div className="book-page rounded-xl p-3 text-center group hover:scale-105 transition-all duration-300">
                  <p className="text-2xl font-black gradient-text-pink">4+</p>
                  <p className="text-xs text-muted-foreground font-semibold">Live Projects</p>
                </div>
                <div className="book-page rounded-xl p-3 text-center group hover:scale-105 transition-all duration-300">
                  <p className="text-2xl font-black gradient-text-pink">30%</p>
                  <p className="text-xs text-muted-foreground font-semibold">Engagement ↑</p>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button className="group relative px-8 py-3 rounded-full font-bold overflow-hidden shadow-lg hover:shadow-2xl transition-all">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-primary opacity-100 group-hover:opacity-90 transition-opacity" />
                  <span className="relative flex items-center justify-center gap-2 text-white">
                    Explore My Work
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </button>
                
                <button className="px-8 py-3 rounded-full font-bold border-2 border-primary text-primary hover:bg-primary/10 transition-all shadow-md hover:shadow-lg">
                  Connect With Me
                </button>
              </div>

              {/* Contact Info */}
              <div className="flex flex-col gap-2 text-sm pt-4">
                <p className="text-foreground/70">📧 <span className="font-semibold">srishtisharma212003@gmail.com</span></p>
                <p className="text-foreground/70">📱 <span className="font-semibold">+91 8580895706</span></p>
                <p className="text-foreground/70">🔗 <a href="https://linkedin.com/in/srishti-sharma-23327a251/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">LinkedIn Profile</a></p>
              </div>
            </div>
          </div>

          {/* Right Side - Fixed Animated Image */}
          <div className="hidden lg:flex justify-center items-center">
            <FixedImage />
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="flex flex-col items-center gap-2">
          <span className="text-sm text-foreground/60 font-semibold">Scroll to explore</span>
          <div className="w-6 h-10 border-2 border-primary/40 rounded-full flex justify-center">
            <div className="w-1 h-2 bg-primary rounded-full mt-2 animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
}
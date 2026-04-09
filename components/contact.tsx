'use client';

import { Mail, Linkedin, Github, Twitter } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-20 bg-card/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">
              Let&apos;s <span className="gradient-text">Connect</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Whether you want to collaborate on a project, discuss technology, or explore opportunities to empower women in tech, I&apos;d love to hear from you.
            </p>
          </div>

          {/* Contact Cards */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Email Card */}
            <a
              href="mailto:srishti@example.com"
              className="group p-8 rounded-lg border border-border hover:border-primary/50 bg-background/50 hover:bg-background/80 transition-all hover-lift"
            >
              <div className="space-y-4">
                <div className="h-12 w-12 rounded-lg bg-primary/10 group-hover:bg-primary/20 flex items-center justify-center transition-colors">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground text-lg">Email</h3>
                  <p className="text-muted-foreground">srishti@example.com</p>
                  <p className="text-primary text-sm font-medium mt-2 group-hover:translate-x-1 transition-transform inline-block">
                    Send me an email →
                  </p>
                </div>
              </div>
            </a>

            {/* Message Card */}
            <div className="p-8 rounded-lg border border-border hover:border-primary/50 bg-background/50 hover:bg-background/80 transition-all hover-lift">
              <div className="space-y-4">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Linkedin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground text-lg">Connect</h3>
                  <p className="text-muted-foreground">Available for mentoring and collaborations</p>
                  <p className="text-primary text-sm font-medium mt-2">Let&apos;s grow together</p>
                </div>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-xl font-semibold mb-6">Find Me On</h3>
              <div className="flex justify-center gap-4">
                <a
                  href="#"
                  className="group p-4 rounded-lg border border-border hover:border-primary/50 bg-card/50 hover:bg-card/80 text-muted-foreground hover:text-primary transition-all"
                  aria-label="GitHub"
                >
                  <Github className="w-6 h-6 group-hover:scale-110 transition-transform" />
                </a>
                <a
                  href="#"
                  className="group p-4 rounded-lg border border-border hover:border-primary/50 bg-card/50 hover:bg-card/80 text-muted-foreground hover:text-primary transition-all"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-6 h-6 group-hover:scale-110 transition-transform" />
                </a>
                <a
                  href="#"
                  className="group p-4 rounded-lg border border-border hover:border-primary/50 bg-card/50 hover:bg-card/80 text-muted-foreground hover:text-primary transition-all"
                  aria-label="Twitter"
                >
                  <Twitter className="w-6 h-6 group-hover:scale-110 transition-transform" />
                </a>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <div className="text-center pt-8">
            <button className="group relative px-10 py-4 rounded-lg font-semibold text-lg overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-100 group-hover:opacity-90 transition-opacity" />
              <span className="relative text-primary-foreground">Get In Touch Today</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-border py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <div className="text-muted-foreground">
            <p>© {currentYear} Srishti Sharma. All rights reserved.</p>
          </div>
          <div className="flex gap-6 text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
            <a href="#" className="hover:text-primary transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
                                                                                       
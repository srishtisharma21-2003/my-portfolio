'use client';

import Image from 'next/image';

export function FixedImage() {
  return (
    <div className="relative w-full max-w-md">
      {/* Animated Gradient Rings */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/20 via-secondary/10 to-accent/20 blur-2xl animate-float" />
      
      {/* Rotating Border Animation */}
      <div className="absolute -inset-3 rounded-3xl bg-gradient-to-r from-primary via-secondary to-accent opacity-75 blur-xl animate-spin-slow" />
      
      {/* Main Photo Frame with Animation */}
      <div className="relative rounded-3xl overflow-hidden book-page p-1 bg-white dark:bg-gray-800">
        <div className="relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-muted to-muted/50 group">
          <Image
            src="/images/image.jpeg"
            alt="Srishti Sharma - Girl Coder"
            fill
            className="object-cover transition-all duration-700 group-hover:scale-110 group-hover:rotate-3"
            priority
          />
          
          {/* Gradient Overlay on Hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          {/* Caption Overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
            <p className="text-white text-center font-bold text-lg">✨ Srishti Sharma ✨</p>
          </div>
        </div>
      </div>

      {/* Decorative Corner Elements */}
      <div className="absolute -top-4 -right-4 w-32 h-32 border-2 border-primary/30 rounded-full opacity-50 animate-float" />
      <div className="absolute -bottom-8 -left-8 w-40 h-40 border-2 border-secondary/30 rounded-full opacity-50 animate-float" style={{ animationDelay: '-2s' }} />
      
      {/* Floating Hearts Animation */}
      <div className="absolute -top-10 -left-10 text-3xl animate-bounce-slow opacity-60">❤️</div>
      <div className="absolute -bottom-10 -right-10 text-2xl animate-bounce-slow opacity-60" style={{ animationDelay: '1s' }}>✨</div>
    </div>
  );
}
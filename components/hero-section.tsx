'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

interface HeroSectionProps {
  title: string;
  subtitle?: string;
  description?: string;
  primaryCta?: {
    label: string;
    href: string;
  };
  secondaryCta?: {
    label: string;
    href: string;
  };
  backgroundImage?: string;
  dark?: boolean;
}

export function HeroSection({
  title,
  subtitle,
  description,
  primaryCta,
  secondaryCta,
  backgroundImage,
}: HeroSectionProps) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  
  const yTranslate = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section
      ref={ref}
      className={`relative w-full min-h-[90vh] flex flex-col justify-center py-20 sm:py-32 overflow-hidden bg-background`}
    >
      {/* 3D-like Glowing Orbs and Grid Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute top-[40%] -right-[10%] w-[40%] h-[40%] rounded-full bg-accent/20 blur-[100px]" />
        <div className="absolute -bottom-[20%] left-[20%] w-[60%] h-[40%] rounded-full bg-secondary/10 blur-[120px]" />
        
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)',
            backgroundSize: '40px 40px',
            transform: 'perspective(500px) rotateX(60deg) translateY(-100px) translateZ(-200px)',
          }}
        />
      </div>

      <motion.div 
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10"
        style={{ y: yTranslate, opacity }}
      >
        <div className="flex flex-col items-center text-center space-y-8">
          {subtitle && (
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.5, type: "spring" }}
              className="inline-flex items-center px-4 py-1.5 rounded-full border border-accent/40 bg-accent/10 shadow-[0_0_30px_rgba(217,70,239,0.3)] backdrop-blur-md"
            >
              <span className="text-xs sm:text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-accent to-secondary uppercase tracking-widest">
                {subtitle}
              </span>
            </motion.div>
          )}

          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.7, ease: "easeOut" }}
            className="text-5xl sm:text-6xl lg:text-8xl font-black tracking-tighter text-white drop-shadow-2xl"
          >
            {title}
          </motion.h1>

          {description && (
            <motion.p
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.7, ease: "easeOut" }}
              className="max-w-3xl text-lg sm:text-2xl font-light text-slate-300 leading-relaxed drop-shadow-md"
            >
              {description}
            </motion.p>
          )}

          {(primaryCta || secondaryCta) && (
            <motion.div 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.7, ease: "easeOut" }}
              className="flex flex-col sm:flex-row gap-6 mt-8 justify-center items-center"
            >
              {primaryCta && (
                <Button size="lg" className="h-14 px-8 rounded-full bg-gradient-to-r from-primary to-accent hover:opacity-90 shadow-[0_0_40px_rgba(139,92,246,0.5)] transition-all font-bold text-lg border-0" asChild>
                  <Link href={primaryCta.href}>{primaryCta.label}</Link>
                </Button>
              )}
              {secondaryCta && (
                <Button size="lg" variant="outline" className="h-14 px-8 rounded-full border-2 border-slate-700 bg-slate-900/50 hover:bg-slate-800 hover:border-slate-500 backdrop-blur-md transition-all font-bold text-lg text-white" asChild>
                  <Link href={secondaryCta.href}>{secondaryCta.label}</Link>
                </Button>
              )}
            </motion.div>
          )}
        </div>
      </motion.div>
      
      {/* 3D Floating Particles (CSS Animation) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              y: "100vh", 
              x: Math.random() * 100 + "vw",
              scale: Math.random() * 0.5 + 0.5,
              opacity: Math.random() * 0.3 + 0.1
            }}
            animate={{ 
              y: "-10vh", 
              rotate: [0, 360],
            }}
            transition={{ 
              duration: Math.random() * 15 + 15,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute bottom-0 w-8 h-8 rounded-md bg-gradient-to-br from-primary/30 to-accent/30 backdrop-blur-xl border border-white/10"
            style={{
              transformStyle: "preserve-3d",
            }}
          />
        ))}
      </div>
    </section>
  );
}

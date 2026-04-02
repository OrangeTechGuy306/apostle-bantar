'use client';

import Link from 'next/link';
import { BookOpen, Heart, Users, Gift, Lightbulb, MessageCircle, Target, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';

interface FeatureCardProps {
  iconName?: 'book' | 'heart' | 'users' | 'gift' | 'lightbulb' | 'message' | 'target' | 'sparkles';
  title: string;
  description: string;
  image?: string;
  cta?: {
    label: string;
    href: string;
  };
  variant?: 'default' | 'featured';
}

function renderIcon(iconName?: string) {
  switch (iconName) {
    case 'book':
      return <BookOpen className="h-6 w-6 text-accent" />;
    case 'heart':
      return <Heart className="h-6 w-6 text-accent" />;
    case 'users':
      return <Users className="h-6 w-6 text-accent" />;
    case 'gift':
      return <Gift className="h-6 w-6 text-accent" />;
    case 'lightbulb':
      return <Lightbulb className="h-6 w-6 text-accent" />;
    case 'message':
      return <MessageCircle className="h-6 w-6 text-accent" />;
    case 'target':
      return <Target className="h-6 w-6 text-accent" />;
    case 'sparkles':
      return <Sparkles className="h-6 w-6 text-accent" />;
    default:
      return null;
  }
}

export function FeatureCard({
  iconName,
  title,
  description,
  image,
  cta,
  variant = 'default',
}: FeatureCardProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const x = clientX - left;
    const y = clientY - top;
    mouseX.set(x - width / 2);
    mouseY.set(y - height / 2);
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  const rotateX = useMotionTemplate`calc(${mouseY} * -0.05deg)`;
  const rotateY = useMotionTemplate`calc(${mouseX} * 0.05deg)`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className={`group relative overflow-hidden rounded-xl border border-white/10 transition-all duration-300 hover:shadow-2xl hover:shadow-accent/20 ${
        variant === 'featured'
          ? 'bg-gradient-to-br from-primary/30 to-background'
          : 'bg-card/40 backdrop-blur-sm'
      }`}
    >
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      
      {image && (
        <div className="relative h-48 w-full overflow-hidden bg-muted/20" style={{ transform: "translateZ(30px)" }}>
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
        </div>
      )}

      <div className="relative z-10 p-6 space-y-4" style={{ transform: "translateZ(40px)" }}>
        <div className="space-y-2">
          {iconName && (
            <div className="inline-flex items-center justify-center h-12 w-12 rounded-lg bg-accent/20 shadow-[0_0_15px_rgba(217,70,239,0.3)] ring-1 ring-accent/50 transition-all duration-300 group-hover:shadow-[0_0_25px_rgba(217,70,239,0.6)] group-hover:scale-110">
              {renderIcon(iconName)}
            </div>
          )}
          <h3 className="text-xl font-bold text-foreground tracking-tight">{title}</h3>
        </div>

        <p className="text-sm text-muted-foreground leading-relaxed font-light">{description}</p>

        {cta && (
          <Button
            variant="ghost"
            className="mt-4 group/btn p-0 text-accent hover:bg-transparent hover:text-accent/80 font-semibold tracking-wide"
            asChild
          >
            <Link href={cta.href} className="flex items-center gap-2">
              {cta.label}
              <motion.span 
                className="transition-transform"
                whileHover={{ x: 5 }}
              >
                →
              </motion.span>
            </Link>
          </Button>
        )}
      </div>
    </motion.div>
  );
}

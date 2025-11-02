// src/components/landing/HeroSection.tsx
import { AnimatedGridPattern } from '@/components/ui/animated-grid-pattern';
import { WordRotate } from '@/components/ui/word-rotate';
import { cn } from '@/lib/utils';
import { HeroCTA } from './HeroCTA';
import { CheckCircle2 } from 'lucide-react';

export function HeroSection() {

  return (
    <section className="relative overflow-hidden">
      <div className="py-28 sm:py-20">
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          {/* Badge */}
          <div className="mx-auto mb-8 inline-flex items-center gap-2 rounded-full border border-border/40 bg-background/50 px-4 py-1.5 text-sm backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-muted-foreground">AI-Powered Onboarding Platform</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl font-bold tracking-tight text-foreground sm:text-7xl md:text-8xl">
            <span className="block">Onboarding that</span>
            <WordRotate
              className="inline-block bg-linear-to-r from-blue-600 via-cyan-500 to-blue-600 bg-clip-text text-transparent pb-2"
              words={[
                "Automates",
                "Engages",
                "Delivers",
                "Scales",
              ]}
            />
          </h1>

          {/* Subtitle */}
          <p className="mt-8 text-xl leading-8 text-muted-foreground max-w-2xl mx-auto">
            Transform your employee onboarding with AI. Automate provisioning, schedule meetings, and guide new hires from day one—all on autopilot.
          </p>

          {/* Key Benefits */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-green-500" />
              <span>Setup in minutes</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-green-500" />
              <span>24/7 AI support</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-green-500" />
              <span>Zero manual work</span>
            </div>
          </div>

          <div className="mt-12 flex items-center justify-center">
            <HeroCTA />
          </div>

      {/* Trust Indicator */}
      <p className="mt-12 text-sm text-muted-foreground">
        Trusted by forward-thinking teams to onboard faster and better
      </p>
        </div>
      </div>

      {/* Background Grid Animation */}
      <AnimatedGridPattern
        numSquares={40}
        maxOpacity={0.3}
        duration={3}
        repeatDelay={1}
        className={cn(
          'mask-[radial-gradient(ellipse_at_center,transparent_20%,black)]',
          'absolute inset-0 h-full w-full skew-y-12'
        )}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-background pointer-events-none" />
    </section>
  );
}
// src/components/landing/FeaturesBento.tsx
import { BentoCard, BentoGrid } from '@/components/ui/bento-grid';
import { Bot, CalendarClock, Globe, LockKeyhole, Zap, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

const features = [
  {
    Icon: Bot,
    name: 'Conversational AI Agent',
    description: 'Your new hires get a 24/7 intelligent assistant that answers questions, provides guidance, and makes onboarding feel personal.',
    href: '#',
    cta: 'Learn more',
    background: (
      <div className="absolute inset-0 bg-linear-to-br from-blue-500/10 via-transparent to-transparent" />
    ),
    className: 'lg:col-start-1 lg:col-end-2 lg:row-start-1 lg:row-end-3',
  },
  {
    Icon: Zap,
    name: 'Autonomous Provisioning',
    description: 'Automatically create accounts, assign permissions, and update tasks. No more manual spreadsheet tracking.',
    href: '#',
    cta: 'Learn more',
    background: (
      <div className="absolute inset-0 bg-linear-to-br from-yellow-500/10 via-transparent to-transparent" />
    ),
    className: 'lg:col-start-2 lg:col-end-3 lg:row-start-1 lg:row-end-2',
  },
  {
    Icon: CalendarClock,
    name: 'Smart Scheduling',
    description: 'Integrates seamlessly with Google Calendar to book onboarding meetings, sync team events, and manage schedules.',
    href: '#',
    cta: 'Learn more',
    background: (
      <div className="absolute inset-0 bg-linear-to-br from-purple-500/10 via-transparent to-transparent" />
    ),
    className: 'lg:col-start-2 lg:col-end-3 lg:row-start-2 lg:row-end-3',
  },
  {
    Icon: LockKeyhole,
    name: 'Enterprise-Grade Security',
    description: 'Stateful conversations with encrypted data storage. Your onboarding data stays private and compliant.',
    href: '#',
    cta: 'Learn more',
    background: (
      <div className="absolute inset-0 bg-linear-to-br from-green-500/10 via-transparent to-transparent" />
    ),
    className: 'lg:col-start-3 lg:col-end-4 lg:row-start-1 lg:row-end-2',
  },
  {
    Icon: Globe,
    name: 'Extensible Platform',
    description: 'Built for growth. Add custom tools, integrate with your stack, and scale as your organization evolves.',
    href: '#',
    cta: 'Learn more',
    background: (
      <div className="absolute inset-0 bg-linear-to-br from-cyan-500/10 via-transparent to-transparent" />
    ),
    className: 'lg:col-start-3 lg:col-end-4 lg:row-start-2 lg:row-end-3',
  },
];

export function FeaturesBento() {
  return (
    <section className="relative mx-10 pb-32 sm:pb-40">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 mb-4">
          <Sparkles className="h-5 w-5 text-primary" />
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">
            Features
          </span>
        </div>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
          Everything You Need for
          <span className="block mt-2 bg-linear-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
            Flawless Onboarding
          </span>
        </h2>
        <p className="mt-6 text-lg text-muted-foreground">
          From the first offer letter to the 90-day review, OnboardAI eliminates busywork and creates exceptional employee experiences.
        </p>
      </div>

      {/* Bento Grid */}
      <div className="relative">
        <BentoGrid className="lg:grid-rows-2">
          {features.map((feature, idx) => (
            <BentoCard 
              key={feature.name} 
              {...feature}
              className={cn(
                feature.className,
                "group relative overflow-hidden border-border/40 bg-card/50 backdrop-blur-sm transition-all hover:border-border hover:bg-card/80"
              )}
            />
          ))}
        </BentoGrid>
        
        {/* Decorative Elements */}
        <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-blue-500/5 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-cyan-500/5 blur-3xl pointer-events-none" />
      </div>
    </section>
  );
}
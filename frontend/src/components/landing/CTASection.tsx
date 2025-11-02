// src/components/landing/CTASection.tsx
import { useNavigate } from 'react-router-dom';
import { ShinyButton } from '@/components/ui/shiny-button';
import { ArrowRight, Rocket } from 'lucide-react';

export function CTASection() {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-linear-to-b from-background via-blue-500/5 to-background" />
      <div className="absolute inset-0 bg-grid-white/5 mask-[radial-gradient(ellipse_at_center,transparent_20%,black)]" />
      
      <div className="px-10 relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          {/* Icon */}
          <div className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-600 shadow-lg shadow-blue-500/50">
            <Rocket className="h-8 w-8 text-white" />
          </div>

          {/* Heading */}
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Ready to Transform
            <span className="block mt-2 bg-linear-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Your Onboarding?
            </span>
          </h2>

          {/* Description */}
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            Join teams who've automated their onboarding and saved hundreds of hours. Set up in minutes, see results on day one.
          </p>

          {/* CTA Button */}
          <div className="mt-10 flex items-center justify-center gap-4">
            <ShinyButton
              onClick={() => navigate('/auth/login')}
              className="text-base px-10 py-4 relative group"
            >
              <span className="flex items-center gap-2">
                Start Free Today
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </span>
            </ShinyButton>
          </div>

          {/* Trust Line */}
          <p className="mt-8 text-sm text-muted-foreground">
            No credit card required • Setup in under 5 minutes
          </p>
        </div>
      </div>

      {/* Decorative Blurs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />
    </section>
  );
}
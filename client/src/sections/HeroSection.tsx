import { Button, buttonVariants } from "@/components/ui/button";
import { COPY } from "@/constants/copy";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { cn } from "@/lib/utils";

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden">
      {/* Abstract Background Grid */}
      <div className="absolute inset-0 z-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none" 
        style={{
            backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
            backgroundSize: '4rem 4rem'
        }}
      />
      
      <div className="container relative z-10 px-6 mx-auto">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-background/50 backdrop-blur-sm text-xs font-mono text-muted-foreground mb-4">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"/>
            SYSTEMS THINKING APPLIED
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tighter leading-[0.9]">
            {COPY.hero.headline}
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed font-light">
            {COPY.hero.subheadline}
          </p>
          
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/#approach">
              <a className={cn(
                buttonVariants({ size: "lg" }),
                "h-14 px-8 text-lg rounded-none bg-foreground text-background hover:bg-foreground/90 group"
              )}>
                {COPY.hero.cta}
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>
            </Link>
            
            <Link href="/#why-xennex">
               <a className={cn(
                  buttonVariants({ size: "lg", variant: "outline" }),
                  "h-14 px-8 text-lg rounded-none border-foreground/20 hover:bg-foreground/5"
               )}>
                Read Our Manifesto
              </a>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

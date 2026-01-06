import { COPY } from "@/constants/copy";
import { XCircle, CheckCircle2 } from "lucide-react";

export function ProblemSection() {
  return (
    <section className="py-24 md:py-32 bg-secondary/30 border-y border-border">
      <div className="container px-6 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6 tracking-tight">
              {COPY.problem.title}
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {COPY.problem.description}
            </p>
            <div className="mt-8 pt-8 border-t border-border/50">
              <p className="font-mono text-sm text-muted-foreground mb-4 uppercase tracking-widest"> The Reality </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-muted-foreground">
                  <XCircle className="w-5 h-5 text-destructive mt-0.5 shrink-0" />
                  <span>Technical debt accumulates immediately after launch.</span>
                </li>
                 <li className="flex items-start gap-3 text-muted-foreground">
                  <XCircle className="w-5 h-5 text-destructive mt-0.5 shrink-0" />
                  <span>Dependencies are chosen for speed, not longevity.</span>
                </li>
                 <li className="flex items-start gap-3 text-muted-foreground">
                  <XCircle className="w-5 h-5 text-destructive mt-0.5 shrink-0" />
                  <span>Architecture that collapses under 10x scale.</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="bg-background border border-border p-8 md:p-12 shadow-2xl relative">
            <div className="absolute -top-4 -right-4 bg-primary text-primary-foreground text-xs font-mono px-3 py-1 uppercase tracking-wider">
              Xennex Standard
            </div>
            <h3 className="text-xl font-bold mb-6">The Engineering First Approach</h3>
            <ul className="space-y-6">
               <li className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-primary mt-0.5 shrink-0" />
                  <div>
                    <strong className="block text-foreground mb-1">Architecture, not Assembly</strong>
                    <span className="text-sm text-muted-foreground">We design data flows and system boundaries before writing a line of code.</span>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-primary mt-0.5 shrink-0" />
                  <div>
                    <strong className="block text-foreground mb-1">Performance as a Feature</strong>
                    <span className="text-sm text-muted-foreground">Sub-100ms interactions are not an afterthought, they are a requirement.</span>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-primary mt-0.5 shrink-0" />
                  <div>
                    <strong className="block text-foreground mb-1">Maintainability</strong>
                    <span className="text-sm text-muted-foreground">Code written for the next developer, not just the compiler.</span>
                  </div>
                </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

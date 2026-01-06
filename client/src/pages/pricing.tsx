import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

export default function Pricing() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-background text-foreground">
      <Header />
      <main className="flex-grow pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-16 space-y-4">
            <h1 className="text-4xl md:text-6xl font-display font-bold">Engagement Models</h1>
            <p className="text-xl text-muted-foreground">transparent, value-based pricing.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Model 1 */}
            <div className="border border-border p-8 md:p-10 flex flex-col">
              <div className="mb-6">
                <h3 className="text-2xl font-bold font-display mb-2">Project Basis</h3>
                <p className="text-muted-foreground">For defined scopes and MVPs.</p>
              </div>
              <div className="mb-8">
                <span className="text-4xl font-bold">Custom</span>
                <span className="text-muted-foreground"> / project</span>
              </div>
              <ul className="space-y-4 mb-10 flex-grow">
                <li className="flex gap-3 text-sm"><Check className="w-5 h-5 text-primary" /> Full architectural blueprint</li>
                <li className="flex gap-3 text-sm"><Check className="w-5 h-5 text-primary" /> Dedicated engineering pod</li>
                <li className="flex gap-3 text-sm"><Check className="w-5 h-5 text-primary" /> Weekly delivery milestones</li>
                <li className="flex gap-3 text-sm"><Check className="w-5 h-5 text-primary" /> 30-day warranty post-launch</li>
              </ul>
              <Button size="lg" className="w-full rounded-none">Scope Project</Button>
            </div>

            {/* Model 2 */}
            <div className="border border-primary ring-1 ring-primary p-8 md:p-10 flex flex-col bg-secondary/5 relative">
              <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-mono px-3 py-1 uppercase">Most Common</div>
              <div className="mb-6">
                <h3 className="text-2xl font-bold font-display mb-2">Product Partnership</h3>
                <p className="text-muted-foreground">For long-term scale and iteration.</p>
              </div>
              <div className="mb-8">
                <span className="text-4xl font-bold">$15k+</span>
                <span className="text-muted-foreground"> / month</span>
              </div>
              <ul className="space-y-4 mb-10 flex-grow">
                <li className="flex gap-3 text-sm"><Check className="w-5 h-5 text-primary" /> Fractional CTO involvement</li>
                <li className="flex gap-3 text-sm"><Check className="w-5 h-5 text-primary" /> Full-stack engineering team</li>
                <li className="flex gap-3 text-sm"><Check className="w-5 h-5 text-primary" /> DevOps & Infrastructure management</li>
                <li className="flex gap-3 text-sm"><Check className="w-5 h-5 text-primary" /> 24/7 System Monitoring</li>
              </ul>
              <Button size="lg" className="w-full rounded-none bg-foreground text-background hover:bg-foreground/90">Apply for Partnership</Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

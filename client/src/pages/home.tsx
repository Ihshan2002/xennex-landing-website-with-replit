import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/sections/HeroSection";
import { ProblemSection } from "@/sections/ProblemSection";
import { OutcomesSection } from "@/sections/OutcomesSection";
import { CTASection } from "@/sections/CTASection";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col font-sans text-foreground bg-background selection:bg-primary selection:text-primary-foreground">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <ProblemSection />
        <div id="approach">
            <OutcomesSection />
        </div>
        <div id="why-xennex">
            {/* Reusing Outcome for now, but in real app would be different content */}
             <section className="py-24 border-t border-border bg-secondary/10">
                <div className="container px-6 mx-auto text-center">
                    <h2 className="text-3xl font-display font-bold mb-12">Why Xennex?</h2>
                    <div className="grid md:grid-cols-2 gap-12 text-left max-w-4xl mx-auto">
                        <div>
                            <h3 className="text-xl font-bold mb-3">Senior Talent Only</h3>
                            <p className="text-muted-foreground">We don't have junior developers. Everyone touching your code has shipped production systems at scale.</p>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-3">Fixed Cost, Variable Scope</h3>
                            <p className="text-muted-foreground">We integrate as partners, not vendors. We align incentives so we are focused on shipping value, not billing hours.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}

import { COPY } from "@/constants/copy";
import { Button } from "@/components/ui/button";

export function CTASection() {
  return (
    <section className="py-24 md:py-32 bg-foreground text-background text-center px-6">
      <div className="max-w-4xl mx-auto space-y-8">
        <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tighter">
          {COPY.cta.text}
        </h2>
        <p className="text-xl text-background/70 max-w-2xl mx-auto font-light">
          We only take on 4 new partners per year. Our diligence process is rigorous.
        </p>
        <div className="pt-8">
          <Button 
            size="lg" 
            className="h-16 px-10 text-xl rounded-none bg-background text-foreground hover:bg-background/90"
          >
            {COPY.cta.button}
          </Button>
        </div>
      </div>
    </section>
  );
}

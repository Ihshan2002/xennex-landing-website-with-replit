import { COPY } from "@/constants/copy";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Layers, Terminal, Cpu } from "lucide-react";

export function OutcomesSection() {
  const icons = [Layers, Terminal, Cpu];

  return (
    <section className="py-24 md:py-32">
      <div className="container px-6 mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6 tracking-tight">
            {COPY.outcomes.title}
          </h2>
          <p className="text-lg text-muted-foreground">
            We don't sell features. We sell system properties that create competitive advantages.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {COPY.outcomes.items.map((item, idx) => {
            const Icon = icons[idx] || Layers;
            return (
              <Card key={idx} className="border-border bg-card/50 backdrop-blur-sm hover:border-foreground/20 transition-colors duration-300">
                <CardHeader>
                  <div className="w-12 h-12 bg-secondary flex items-center justify-center mb-6">
                    <Icon className="w-6 h-6 text-foreground" />
                  </div>
                  <CardTitle className="text-xl font-bold">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

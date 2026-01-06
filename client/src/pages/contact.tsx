import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export default function Contact() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-background text-foreground">
      <Header />
      <main className="flex-grow pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-2xl">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">Start the Conversation</h1>
            <p className="text-lg text-muted-foreground">
              We are selective about who we work with. Tell us about your engineering challenge.
            </p>
          </div>

          <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" placeholder="Jane Doe" className="rounded-none h-12 bg-background" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Work Email</Label>
                <Input id="email" type="email" placeholder="jane@company.com" className="rounded-none h-12 bg-background" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="company">Company / Project URL</Label>
              <Input id="company" placeholder="https://" className="rounded-none h-12 bg-background" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">The Challenge</Label>
              <Textarea 
                id="message" 
                placeholder="Briefly describe the engineering problem you need solved..." 
                className="rounded-none min-h-[150px] bg-background resize-none" 
              />
            </div>

            <Button type="submit" size="lg" className="w-full md:w-auto px-10 h-14 text-lg rounded-none">
              Request Consultation
            </Button>
          </form>
          
          <div className="mt-16 pt-8 border-t border-border grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-muted-foreground">
             <div>
                <strong className="block text-foreground mb-1">Email</strong>
                hello@xennex.inc
             </div>
             <div>
                <strong className="block text-foreground mb-1">Location</strong>
                San Francisco, CA (HQ)<br/>
                Remote First Global
             </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

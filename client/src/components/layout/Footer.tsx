import { cn } from "@/lib/utils";
import { COPY } from "@/constants/copy";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-background border-t border-border py-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-display font-bold mb-4">{COPY.brand}</h3>
            <p className="text-muted-foreground max-w-sm">
              Elite product engineering for companies that understand the cost of bad software.
            </p>
          </div>
          
          <div>
            <h4 className="font-medium mb-6">Explore</h4>
            <ul className="space-y-4">
              <li>
                <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
                  Product
                </Link>
              </li>
              <li>
                <Link href="/#approach" className="text-muted-foreground hover:text-foreground transition-colors">
                  Approach
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-muted-foreground hover:text-foreground transition-colors">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-medium mb-6">Company</h4>
            <ul className="space-y-4">
              <li>
                <Link href="/#why-xennex" className="text-muted-foreground hover:text-foreground transition-colors">
                  Why Xennex
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-foreground transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} {COPY.brand}. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="cursor-pointer hover:text-foreground">Privacy Policy</span>
            <span className="cursor-pointer hover:text-foreground">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

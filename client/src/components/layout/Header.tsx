import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Moon, Sun, Menu, X } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { COPY } from "@/constants/copy";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    // Initialize theme based on document class
    if (document.documentElement.classList.contains("dark")) {
      setTheme("dark");
    } else {
      setTheme("light");
      // Ensure default is dark if not set, for the "elite" feel
      document.documentElement.classList.add("dark");
      setTheme("dark");
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.classList.toggle("dark");
  };

  const navItems = [
    { label: COPY.nav.product, href: "/" },
    { label: COPY.nav.approach, href: "/#approach" },
    { label: COPY.nav.pricing, href: "/pricing" },
    { label: COPY.nav.whyXennex, href: "/#why-xennex" },
  ];

  const isActive = (path: string) => location === path;

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
        isScrolled
          ? "bg-background/80 backdrop-blur-md border-border py-4"
          : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/">
          <a className="text-2xl font-display font-bold tracking-tighter hover:opacity-80 transition-opacity">
            {COPY.brand}
          </a>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link key={item.label} href={item.href}>
              <a
                className={cn(
                  "text-sm font-medium tracking-wide transition-colors hover:text-primary",
                  isActive(item.href)
                    ? "text-primary"
                    : "text-muted-foreground"
                )}
              >
                {item.label}
              </a>
            </Link>
          ))}
        </nav>

        {/* Right Side Actions */}
        <div className="hidden md:flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="rounded-full w-9 h-9"
            aria-label="Toggle theme"
          >
            {theme === "light" ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4" />
            )}
          </Button>
          
          <Link href="/contact">
            <a className={cn(
                buttonVariants({ variant: "default" }),
                "rounded-none bg-foreground text-background hover:bg-foreground/90 font-medium px-6"
              )}>
              {COPY.nav.contact}
            </a>
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-background border-b border-border p-6 flex flex-col gap-4 animate-in slide-in-from-top-5">
          {navItems.map((item) => (
            <Link key={item.label} href={item.href}>
              <a
                className="text-lg font-medium py-2 border-b border-border/10"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            </Link>
          ))}
          <div className="flex items-center justify-between pt-4">
             <Button
              variant="ghost"
              size="sm"
              onClick={toggleTheme}
              className="gap-2"
            >
              {theme === "light" ? (
                <><Moon className="h-4 w-4" /> Dark Mode</>
              ) : (
                <><Sun className="h-4 w-4" /> Light Mode</>
              )}
            </Button>
            <Link href="/contact">
              <a 
                className={cn(buttonVariants({ variant: "default" }))}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {COPY.nav.contact}
              </a>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

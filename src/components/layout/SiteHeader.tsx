import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Phone, Mail } from "lucide-react";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/academics", label: "Academics" },
  { to: "/admissions", label: "Admissions" },
  { to: "/facilities", label: "Facilities" },
  { to: "/student-life", label: "Student Life" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      {/* Utility bar */}
      <div className="hidden bg-primary text-primary-foreground/90 md:block">
        <div className="container-page flex items-center justify-between py-2 text-xs">
          <div className="flex items-center gap-5">
            <a href="tel:+919435183808" className="inline-flex items-center gap-1.5 hover:text-accent">
              <Phone className="h-3.5 w-3.5" /> +91 94351-83808
            </a>
            <a href="mailto:meenadevi.ofjc@gmail.com" className="inline-flex items-center gap-1.5 hover:text-accent">
              <Mail className="h-3.5 w-3.5" /> meenadevi.ofjc@gmail.com
            </a>
          </div>
          <div className="flex items-center gap-5">
            <a href="#" className="hover:text-accent">Student Portal</a>
            <a href="#" className="hover:text-accent">Alumni</a>
            <a href="#" className="hover:text-accent">Mandatory Disclosure</a>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div
        className={`border-b transition-all ${
          scrolled ? "bg-background/90 backdrop-blur-md shadow-sm" : "bg-background"
        }`}
      >
        <div className="container-page flex h-20 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="grid h-12 w-12 place-items-center rounded-full bg-primary text-primary-foreground font-display text-xl shadow-card transition group-hover:scale-105">
              OF
            </div>
            <div className="leading-tight">
              <div className="font-display text-lg font-semibold text-primary">Orient Flower</div>
              <div className="text-[11px] uppercase tracking-widest text-muted-foreground">
                Senior Secondary School
              </div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                activeOptions={{ exact: n.to === "/" }}
                className="px-3 py-2 text-sm font-medium text-foreground/80 rounded-md hover:bg-secondary hover:text-primary transition data-[status=active]:text-primary data-[status=active]:bg-secondary"
              >
                {n.label}
              </Link>
            ))}
            <Link
              to="/admissions"
              className="ml-3 inline-flex items-center rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-card hover:bg-primary-light transition"
            >
              Apply Now
            </Link>
          </nav>

          <button
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-md hover:bg-secondary"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <div className="lg:hidden border-t bg-background">
            <nav className="container-page flex flex-col py-4">
              {NAV.map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  onClick={() => setOpen(false)}
                  activeOptions={{ exact: n.to === "/" }}
                  className="py-3 text-base font-medium text-foreground/80 border-b border-border/60 data-[status=active]:text-primary"
                >
                  {n.label}
                </Link>
              ))}
              <Link
                to="/admissions"
                onClick={() => setOpen(false)}
                className="mt-4 inline-flex items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground"
              >
                Apply Now
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

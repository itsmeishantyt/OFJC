import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Youtube, Linkedin, MapPin, Phone, Mail } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-page py-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-full bg-accent text-accent-foreground font-display text-xl">
              OF
            </div>
            <div>
              <div className="font-display text-lg">Orient Flower</div>
              <div className="text-xs uppercase tracking-widest text-primary-foreground/70">
                Senior Secondary School
              </div>
            </div>
          </div>
          <p className="mt-5 text-sm text-primary-foreground/75 leading-relaxed">
            Nurturing curious minds and confident hearts in the heart of Biswanath since 2004.
            Arts, Science & Commerce — Classes IX to XII.
          </p>
          <div className="mt-5 flex gap-3">
            {[Facebook, Instagram, Youtube, Linkedin].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link"
                className="grid h-9 w-9 place-items-center rounded-full bg-primary-foreground/10 hover:bg-accent hover:text-accent-foreground transition"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display text-lg mb-4">Explore</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/80">
            <li><Link to="/about" className="hover:text-accent">About the School</Link></li>
            <li><Link to="/academics" className="hover:text-accent">Academics</Link></li>
            <li><Link to="/admissions" className="hover:text-accent">Admissions</Link></li>
            <li><Link to="/facilities" className="hover:text-accent">Facilities</Link></li>
            <li><Link to="/student-life" className="hover:text-accent">Student Life</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-primary-foreground/80">
            <li className="flex gap-2"><MapPin className="h-4 w-4 mt-0.5 text-accent shrink-0" /> Kochgaon, Biswanath Chariali, Assam – 784176</li>
            <li className="flex gap-2"><Phone className="h-4 w-4 mt-0.5 text-accent shrink-0" /> +91 94351-83808 · +91 70022-64590</li>
            <li className="flex gap-2"><Mail className="h-4 w-4 mt-0.5 text-accent shrink-0" /> meenadevi.ofjc@gmail.com</li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg mb-4">Affiliation</h4>
          <p className="text-sm text-primary-foreground/80 leading-relaxed">
            Permitted by DPI, Govt. of Assam & AHSEC.<br />
            Reg. under Societies Registration Act XXI, 1860.<br />
            <span className="mt-2 inline-block text-accent font-medium">Tobacco-Free · Anti-Ragging Campus</span>
          </p>
        </div>
      </div>

      <div className="border-t border-primary-foreground/15">
        <div className="container-page py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-primary-foreground/60">
          <span>© {new Date().getFullYear()} Orient Flower Senior Secondary School. All rights reserved.</span>
          <span>Crafted with care for the OFJC family.</span>
        </div>
      </div>
    </footer>
  );
}

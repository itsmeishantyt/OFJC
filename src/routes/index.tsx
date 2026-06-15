import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowRight, GraduationCap, FlaskConical, Calculator, Trophy, ShieldCheck,
  Users, Sparkles, BookOpen, Calendar, MapPin, Phone, Quote, ChevronRight,
} from "lucide-react";
import heroCampus from "../assets/hero-campus.jpg";
import heroStudents from "../assets/hero-students.jpg";
import campusAerial from "../assets/campus-aerial.jpg";
import library from "../assets/library.jpg";
import sports from "../assets/sports.jpg";
import cultural from "../assets/cultural.jpg";
import computerLab from "../assets/computer-lab.jpg";
import { SectionHeader } from "../components/shared/SectionHeader";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Orient Flower Senior Secondary School — Biswanath, Assam" },
      { name: "description", content: "AHSEC-affiliated senior secondary school in Biswanath Chariali, Assam offering Arts, Science and Commerce for Classes IX–XII. Estd. 2004." },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

const SLIDES = [
  { img: heroCampus, eyebrow: "Welcome to OFJC", title: "Where serene learning meets ambitious futures.", sub: "The first private junior college in Biswanath District — nurturing scholars in Arts, Science and Commerce since 2004." },
  { img: heroStudents, eyebrow: "Inquiry · Discipline · Excellence", title: "A campus built for curiosity.", sub: "Modern labs, dedicated faculty and an inclusive culture that lets every student rise." },
  { img: campusAerial, eyebrow: "Estd. 2004", title: "Twenty years of trust in Biswanath.", sub: "AHSEC-affiliated, anti-ragging and tobacco-free — a calm campus you can be proud of." },
];

const STATS = [
  { value: 20, suffix: "+", label: "Years of Excellence" },
  { value: 1200, suffix: "+", label: "Students Enrolled" },
  { value: 60, suffix: "+", label: "Faculty Members" },
  { value: 95, suffix: "%", label: "AHSEC Pass Rate" },
];

const PROGRAMS = [
  { icon: BookOpen, name: "Arts Stream", classes: "Class XI – XII", desc: "Political Science, History, Education, Economics and Languages — a foundation for civil services, law and humanities.", href: "/academics" },
  { icon: FlaskConical, name: "Science Stream", classes: "Class XI – XII", desc: "Physics, Chemistry, Biology, Mathematics and Computer Science with practical-first pedagogy.", href: "/academics" },
  { icon: Calculator, name: "Commerce Stream", classes: "Class XI – XII", desc: "Accountancy, Business Studies, Economics and Mathematics — the launchpad for CA, BBA and finance careers.", href: "/academics" },
];

const REASONS = [
  { icon: GraduationCap, t: "Experienced Faculty", d: "Subject specialists with years of board-level teaching experience." },
  { icon: BookOpen, t: "AHSEC Curriculum", d: "Aligned to the Assam Higher Secondary Education Council syllabus." },
  { icon: FlaskConical, t: "Modern Labs", d: "Well-equipped Physics, Chemistry, Biology and Computer laboratories." },
  { icon: Trophy, t: "Beyond Academics", d: "Sports, debate, cultural clubs and an active student council." },
  { icon: ShieldCheck, t: "Safe & Inclusive", d: "Tobacco-free, anti-ragging campus with strong pastoral care." },
  { icon: Sparkles, t: "Holistic Development", d: "Scholarships, hostels and counselling — academics is only the beginning." },
];

const NEWS = [
  { date: "12 Mar 2026", tag: "Announcement", title: "Easy Connectivity to OFJC via Tom-Tom service", excerpt: "Our serene campus stays connected with the town through safe, frequent battery-rickshaw service." },
  { date: "15 Mar 2026", tag: "Scholarships", title: "Scholarship Announcement for Classes XI & XII", excerpt: "Merit and means-based scholarships for the new academic session — apply early to be considered." },
  { date: "05 May 2026", tag: "Admissions", title: "Admissions open for the 2026–27 session", excerpt: "Applications now accepted for Arts, Science and Commerce streams. Limited seats per section." },
];

const TESTIMONIALS = [
  { quote: "The faculty at OFJC genuinely cares. My daughter's confidence has grown alongside her grades — it is everything we hoped a school could be.", name: "Rupali Borah", role: "Parent of Class XII" },
  { quote: "I joined OFJC for Science and left with a love for research. The labs and teachers made the difference in cracking my entrance exams.", name: "Anurag Saikia", role: "Alumni · Batch 2022" },
  { quote: "A peaceful campus, disciplined yet warm. As a working parent, I trust OFJC with both academics and my child's well-being.", name: "Dr. Pranab Hazarika", role: "Parent of Class XI" },
];

function useCounter(target: number, run: boolean) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!run) return;
    let raf = 0;
    const start = performance.now();
    const dur = 1400;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      setV(Math.floor(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, run]);
  return v;
}

function StatCounter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const [run, setRun] = useState(false);
  const n = useCounter(value, run);
  useEffect(() => {
    const t = setTimeout(() => setRun(true), 200);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className="text-center">
      <div className="font-display text-4xl sm:text-5xl text-accent">{n.toLocaleString()}{suffix}</div>
      <div className="mt-2 text-xs sm:text-sm uppercase tracking-widest text-primary-foreground/80">{label}</div>
    </div>
  );
}

function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % SLIDES.length), 6000);
    return () => clearInterval(t);
  }, []);
  return (
    <section className="relative h-[88vh] min-h-[600px] w-full overflow-hidden">
      {SLIDES.map((s, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-1000 ${idx === i ? "opacity-100" : "opacity-0"}`}
          aria-hidden={idx !== i}
        >
          <img
            src={s.img}
            alt=""
            className="h-full w-full object-cover scale-105"
            loading={idx === 0 ? "eager" : "lazy"}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/85 via-primary/60 to-primary/30" />
        </div>
      ))}

      <div className="container-page relative z-10 flex h-full flex-col justify-center text-primary-foreground">
        <div key={i} className="max-w-3xl reveal">
          <div className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">{SLIDES[i].eyebrow}</div>
          <h1 className="mt-5 font-display text-4xl sm:text-6xl lg:text-7xl text-balance leading-[1.05]">
            {SLIDES[i].title}
          </h1>
          <p className="mt-6 max-w-2xl text-base sm:text-lg text-primary-foreground/90 leading-relaxed">
            {SLIDES[i].sub}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/admissions" className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-accent-foreground shadow-elegant hover:scale-[1.02] transition">
              Apply for 2026–27 <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/about" className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/40 bg-primary-foreground/5 backdrop-blur-sm px-7 py-3.5 text-sm font-semibold text-primary-foreground hover:bg-primary-foreground/15 transition">
              About OFJC
            </Link>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
          {SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setI(idx)}
              aria-label={`Slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all ${idx === i ? "w-10 bg-accent" : "w-5 bg-primary-foreground/40"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Home() {
  const [tIdx, setTIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setTIdx((x) => (x + 1) % TESTIMONIALS.length), 7000);
    return () => clearInterval(t);
  }, []);

  return (
    <>
      <Hero />

      {/* Stats */}
      <section className="bg-primary text-primary-foreground">
        <div className="container-page py-14 grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((s) => <StatCounter key={s.label} {...s} />)}
        </div>
      </section>

      {/* About snapshot */}
      <section className="py-24 lg:py-32 bg-surface">
        <div className="container-page grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.25em] text-primary-light">About the School</div>
            <h2 className="mt-4 font-display text-4xl lg:text-5xl text-primary text-balance">
              A calm campus, a confident future.
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Orient Flower Senior Secondary School is the first private junior college in Biswanath District —
              founded in 2004 with one belief: students learn best when they feel safe, seen and challenged.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Across our Arts, Science and Commerce streams, we pair the rigour of the AHSEC curriculum with
              the warmth of a close-knit teaching community. Twenty years on, our alumni are doctors, engineers,
              entrepreneurs, civil servants and educators — and many of them send us their children today.
            </p>
            <Link to="/about" className="mt-8 inline-flex items-center gap-2 text-primary font-semibold hover:text-primary-light group">
              Learn more about our story
              <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition" />
            </Link>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-accent/30 blur-2xl" aria-hidden />
            <img
              src={campusAerial}
              alt="Aerial view of the OFJC campus"
              loading="lazy"
              className="relative aspect-[4/3] w-full object-cover rounded-2xl shadow-elegant"
            />
            <div className="absolute -bottom-6 -left-6 bg-card shadow-elegant rounded-2xl p-5 max-w-[220px] border border-border">
              <div className="font-display text-3xl text-primary">2004</div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground mt-1">Established</div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="py-24 lg:py-32">
        <div className="container-page">
          <SectionHeader eyebrow="Academic Streams" title="Three pathways. One commitment to excellence." description="From foundational Class IX & X to specialised Class XI & XII — choose the stream that fits your ambitions." />
          <div className="mt-14 grid md:grid-cols-3 gap-6">
            {PROGRAMS.map((p) => (
              <Link key={p.name} to={p.href} className="group relative rounded-2xl border border-border bg-card p-8 hover:shadow-elegant hover:-translate-y-1 transition-all">
                <div className="absolute top-0 left-8 right-8 h-1 rounded-full bg-gradient-to-r from-accent to-primary opacity-0 group-hover:opacity-100 transition" />
                <div className="grid h-14 w-14 place-items-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition">
                  <p.icon className="h-6 w-6" />
                </div>
                <div className="mt-6 text-xs font-semibold uppercase tracking-widest text-accent">{p.classes}</div>
                <h3 className="mt-2 font-display text-2xl text-primary">{p.name}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:text-primary-light">
                  Explore <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="py-24 lg:py-32 bg-surface">
        <div className="container-page">
          <SectionHeader eyebrow="Why OFJC" title="The school families return to, generation after generation." />
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {REASONS.map((r) => (
              <div key={r.t} className="rounded-2xl border border-border bg-card p-7 hover:border-accent transition">
                <div className="grid h-12 w-12 place-items-center rounded-full bg-accent-soft text-primary">
                  <r.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-xl text-primary">{r.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{r.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* News & Events */}
      <section className="py-24 lg:py-32">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.25em] text-primary-light">News & Announcements</div>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl text-primary">Latest from campus</h2>
            </div>
            <Link to="/student-life" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-light">
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {NEWS.map((n) => (
              <article key={n.title} className="group rounded-2xl border border-border bg-card overflow-hidden hover:shadow-card transition">
                <div className="aspect-[16/10] overflow-hidden bg-muted">
                  <img src={[library, cultural, computerLab][NEWS.indexOf(n)]} alt="" loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition duration-700" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 text-xs">
                    <span className="rounded-full bg-accent-soft px-3 py-1 font-semibold text-primary">{n.tag}</span>
                    <span className="text-muted-foreground inline-flex items-center gap-1"><Calendar className="h-3 w-3" /> {n.date}</span>
                  </div>
                  <h3 className="mt-4 font-display text-xl text-primary leading-snug">{n.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{n.excerpt}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 lg:py-32 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: `url(${sports})`, backgroundSize: "cover" }} aria-hidden />
        <div className="container-page relative">
          <div className="max-w-3xl mx-auto text-center">
            <Quote className="h-10 w-10 text-accent mx-auto" />
            <blockquote key={tIdx} className="mt-8 font-display text-2xl sm:text-3xl lg:text-4xl leading-relaxed text-balance reveal">
              "{TESTIMONIALS[tIdx].quote}"
            </blockquote>
            <div className="mt-8">
              <div className="font-semibold">{TESTIMONIALS[tIdx].name}</div>
              <div className="text-sm text-primary-foreground/70 mt-1">{TESTIMONIALS[tIdx].role}</div>
            </div>
            <div className="mt-8 flex justify-center gap-2">
              {TESTIMONIALS.map((_, idx) => (
                <button key={idx} onClick={() => setTIdx(idx)} aria-label={`Testimonial ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all ${idx === tIdx ? "w-8 bg-accent" : "w-4 bg-primary-foreground/30"}`} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Admission CTA */}
      <section className="py-24 lg:py-32 bg-surface">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-primary-light text-primary-foreground p-10 sm:p-14 lg:p-20">
            <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-accent/30 blur-3xl" aria-hidden />
            <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-accent/20 blur-3xl" aria-hidden />
            <div className="relative grid lg:grid-cols-[1.4fr_1fr] gap-10 items-center">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-accent">
                  <Sparkles className="h-3.5 w-3.5" /> Admissions Open · 2026–27
                </div>
                <h2 className="mt-5 font-display text-4xl lg:text-5xl text-balance">
                  Begin a journey that lasts a lifetime.
                </h2>
                <p className="mt-5 text-primary-foreground/85 leading-relaxed max-w-xl">
                  Limited seats per section. Apply early to secure your child's place in Arts, Science or Commerce.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link to="/admissions" className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-accent-foreground hover:scale-[1.02] transition">
                    Start Enquiry <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link to="/contact" className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/30 px-7 py-3.5 text-sm font-semibold hover:bg-primary-foreground/10">
                    Talk to Admissions
                  </Link>
                </div>
              </div>
              <div className="space-y-4">
                {[
                  { icon: Users, label: "Open House every Saturday", sub: "9:00 AM – 12:00 PM" },
                  { icon: Phone, label: "+91 94351-83808", sub: "Admissions Office" },
                  { icon: MapPin, label: "Kochgaon, Biswanath Chariali", sub: "Assam · 784176" },
                ].map((c) => (
                  <div key={c.label} className="flex items-center gap-4 rounded-2xl bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/15 p-4">
                    <div className="grid h-11 w-11 place-items-center rounded-full bg-accent text-accent-foreground">
                      <c.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-semibold">{c.label}</div>
                      <div className="text-sm text-primary-foreground/70">{c.sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery teaser */}
      <section className="py-24 lg:py-32">
        <div className="container-page">
          <SectionHeader eyebrow="Campus Life" title="A glimpse of life at OFJC." />
          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
            {[heroCampus, library, sports, cultural, computerLab, heroStudents].map((src, i) => (
              <div key={i} className={`relative overflow-hidden rounded-xl ${i === 0 || i === 4 ? "row-span-2 aspect-[3/4]" : "aspect-[4/3]"}`}>
                <img src={src} alt="OFJC campus" loading="lazy" className="h-full w-full object-cover hover:scale-105 transition duration-700" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

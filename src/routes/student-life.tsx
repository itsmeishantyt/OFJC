import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero } from "../components/shared/PageHero";
import { SectionHeader } from "../components/shared/SectionHeader";
import { Trophy, Music, FlaskConical, BookOpen, Globe, Camera } from "lucide-react";
import cultural from "../assets/cultural.jpg";
import sports from "../assets/sports.jpg";
import heroStudents from "../assets/hero-students.jpg";
import library from "../assets/library.jpg";
import computerLab from "../assets/computer-lab.jpg";
import campus from "../assets/hero-campus.jpg";
import aerial from "../assets/campus-aerial.jpg";

export const Route = createFileRoute("/student-life")({
  head: () => ({
    meta: [
      { title: "Student Life — Clubs, Events & Gallery | OFJC" },
      { name: "description", content: "Clubs, events, achievements and photo gallery — explore life beyond the classroom at Orient Flower Senior Secondary School." },
      { property: "og:title", content: "Student Life at OFJC" },
      { property: "og:description", content: "Clubs, events, achievements and gallery from campus life." },
    ],
    links: [{ rel: "canonical", href: "/student-life" }],
  }),
  component: StudentLife,
});

const CLUBS = [
  { icon: FlaskConical, t: "Science & Innovation Club", d: "Hands-on experiments, science fairs and projects beyond syllabus." },
  { icon: Music, t: "Cultural Society", d: "Music, drama, Bihu and a celebration of Assamese heritage." },
  { icon: Trophy, t: "Sports Committee", d: "Inter-house and inter-school tournaments across disciplines." },
  { icon: BookOpen, t: "Literary & Debate", d: "Quiz, debate, MUN training and a vibrant student magazine." },
  { icon: Globe, t: "Eco Club", d: "Tree plantation, waste segregation and community awareness drives." },
  { icon: Camera, t: "Media & Photography", d: "Documenting campus life and producing the annual yearbook." },
];

const EVENTS = [
  { d: "Aug", t: "Independence Day", img: cultural, sub: "Flag hoisting, cultural showcase, march past" },
  { d: "Nov", t: "Annual Sports Day", img: sports, sub: "Inter-house athletics meet" },
  { d: "Dec", t: "Foundation Day", img: aerial, sub: "Marking another year of OFJC" },
  { d: "Jan", t: "Saraswati Puja", img: cultural, sub: "Celebrating learning and the arts" },
  { d: "Feb", t: "Science Exhibition", img: computerLab, sub: "Student projects across science, tech and innovation" },
  { d: "Apr", t: "Rongali Bihu", img: campus, sub: "Assamese new year celebrations" },
];

const ACHIEVEMENTS = [
  { name: "Anushka Saikia", class: "XII Sci", category: "Academic", award: "AHSEC Topper — 96.4%" },
  { name: "Rituraj Bora", class: "XII Com", category: "Academic", award: "District 2nd Rank" },
  { name: "Priya Tamuli", class: "XI Arts", category: "Arts", award: "State Bihu Champion" },
  { name: "Aman Hazarika", class: "XI Sci", category: "Sports", award: "Inter-District Cricket MVP" },
  { name: "Junaki Deka", class: "X", category: "Science", award: "Regional Science Olympiad — Gold" },
  { name: "Bhargav Saikia", class: "XII Sci", category: "Science", award: "INSPIRE Scholar" },
];

const CATS = ["All", "Academic", "Sports", "Arts", "Science"] as const;
const GALLERY = [campus, library, sports, cultural, computerLab, heroStudents, aerial, campus];

function StudentLife() {
  const [cat, setCat] = useState<(typeof CATS)[number]>("All");
  const filtered = cat === "All" ? ACHIEVEMENTS : ACHIEVEMENTS.filter((a) => a.category === cat);

  return (
    <>
      <PageHero
        eyebrow="Student Life"
        title="The classroom is only the beginning."
        description="Clubs, sports, cultural festivals and a student community that learns to lead."
        image={cultural}
      />

      {/* Clubs */}
      <section className="py-24 lg:py-32">
        <div className="container-page">
          <SectionHeader eyebrow="Clubs & Societies" title="Find your people. Find your passion." />
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CLUBS.map((c) => (
              <div key={c.t} className="rounded-2xl border border-border bg-card p-7 hover:border-accent transition">
                <div className="grid h-12 w-12 place-items-center rounded-full bg-accent-soft text-primary">
                  <c.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-xl text-primary">{c.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Events */}
      <section className="py-24 bg-surface">
        <div className="container-page">
          <SectionHeader eyebrow="Calendar of Events" title="Moments that shape the year." />
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {EVENTS.map((e) => (
              <article key={e.t} className="group rounded-2xl overflow-hidden bg-card border border-border hover:shadow-elegant transition">
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={e.img} alt={e.t} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition duration-700" />
                </div>
                <div className="p-6">
                  <div className="text-xs uppercase tracking-widest text-accent font-semibold">{e.d}</div>
                  <h3 className="mt-2 font-display text-xl text-primary">{e.t}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">{e.sub}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-24 lg:py-32">
        <div className="container-page">
          <SectionHeader eyebrow="Achievements" title="We celebrate every win — big or quiet." />
          <div className="mt-10 flex flex-wrap justify-center gap-2">
            {CATS.map((c) => (
              <button key={c} onClick={() => setCat(c)} className={`px-4 py-2 rounded-full text-sm font-medium transition ${cat === c ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground/70 hover:bg-accent-soft"}`}>
                {c}
              </button>
            ))}
          </div>
          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((a) => (
              <div key={a.name + a.award} className="rounded-xl border border-border bg-card p-6 hover:border-accent transition">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-widest text-accent">{a.category}</span>
                  <span className="text-xs text-muted-foreground">{a.class}</span>
                </div>
                <h3 className="mt-3 font-display text-lg text-primary">{a.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{a.award}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-24 bg-surface">
        <div className="container-page">
          <SectionHeader eyebrow="Gallery" title="A picture of OFJC." />
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3">
            {GALLERY.map((src, i) => (
              <div key={i} className={`overflow-hidden rounded-xl ${i % 5 === 0 ? "col-span-2 row-span-2 aspect-square" : "aspect-square"}`}>
                <img src={src} alt="" loading="lazy" className="h-full w-full object-cover hover:scale-105 transition duration-700" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

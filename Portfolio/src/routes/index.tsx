import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Brain, Code2, Database, Server, LayoutDashboard, BarChart3, Github, Linkedin, Mail, Phone,
  Menu, X, Award, GraduationCap, Users, ArrowRight, School, Check, Trophy, Sparkles, ExternalLink, Send, MessageCircle,
  Download, FileText,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { TechnologyLogo } from "@/components/portfolio/technology-logo";
import { certificates } from "@/components/portfolio/certificates";
import { submitContactMessage } from "@/lib/contact.functions";
import { sendContactEmail } from "@/lib/emailjs";
import resumeDoc from "@/assets/resume-tharun-kumar.pdf.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pappu Tharun Kumar — CSE Student" },
      { name: "description", content: "Pappu Tharun Kumar is a Computer Science Engineering student learning Machine Learning and Data Engineering, and exploring practical AI tools through projects." },
      { property: "og:title", content: "Pappu Tharun Kumar — Portfolio" },
      { property: "og:description", content: "A CSE student learning Machine Learning and Data Engineering and exploring practical AI tools through projects." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Education", id: "education" },
  { label: "Skills", id: "skills" },
  { label: "Coding", id: "coding-profiles" },
  { label: "Projects", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Certifications", id: "certifications" },
  { label: "Learning", id: "learning" },
  { label: "Contact", id: "contact" },
];
const EMAIL = "tharunkumar7822@gmail.com";
const GITHUB = "https://github.com/TharunKumar7822";
const LINKEDIN = "https://www.linkedin.com/in/tharun-kumar-1-92a185323/";
const portrait = "/tharun-pic.jpeg";

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e?.isIntersecting && setShow(true), { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`transition-all duration-700 ease-out ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"} ${className}`}>
      {children}
    </div>
  );
}

const SECTION_NUMBERS: Record<string, string> = { Education: "02", Skills: "03", "Coding Profiles": "04", "Featured Projects": "05", Leadership: "06", Certifications: "07", "Learning focus": "08", "Let's talk": "09" };

function SectionTitle({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  const number = typeof children === "string" ? SECTION_NUMBERS[children] : undefined;
  return <div className={`section-heading ${dark ? "section-heading-dark" : ""}`}>
    <span className="section-index" aria-hidden="true">{number ?? "01"} /</span>
    <h2 className="font-display text-4xl md:text-5xl">{children}</h2>
    <span className="section-rule" aria-hidden="true" />
  </div>;
}

function CameraFrame() {
  return (
    <figure className="portrait-print relative w-72 md:w-80 mt-8">
      <span className="portrait-tape" aria-hidden="true" />
      <div className="relative bg-card border border-border rounded-sm p-3 pb-5">
        <div className="portrait-window overflow-hidden bg-muted">
          <img src={portrait} alt="Pappu Tharun Kumar" className="aspect-[4/5] w-full object-cover" />
        </div>
        <figcaption className="flex items-center justify-between gap-3 pt-5 px-1">
          <div><p className="font-semibold text-sm">Pappu Tharun Kumar</p><p className="text-xs text-muted-foreground mt-1">Code. Create. Make an impact.</p></div>
          <Sparkles className="h-5 w-5 text-sky-deep shrink-0" aria-hidden="true" />
        </figcaption>
      </div>
    </figure>
  );
}

const SKILLS = [
  { t: "Programming Languages", icon: Code2, detail: "Logic & foundations", items: [
    { name: "Python", logo: "python", detail: "General-purpose programming" },
    { name: "C", logo: "c", detail: "Systems programming" },
    { name: "Java", logo: "java", detail: "Object-oriented · Basic" },
  ] },
  { t: "Frontend Development", icon: LayoutDashboard, detail: "Interfaces & experiences", items: [
    { name: "HTML5", logo: "html5", detail: "Semantic markup" },
    { name: "CSS3", logo: "css3", detail: "Layouts & styling" },
    { name: "JavaScript", logo: "javascript", detail: "Interactive web experiences" },
    { name: "React", logo: "react", detail: "Component-based interfaces" },
  ] },
  { t: "Backend & APIs", icon: Server, detail: "Application architecture", items: [
    { name: "Python", logo: "python", detail: "Server-side development" },
    { name: "FastAPI", logo: "fastapi", detail: "Python web framework" },
    { name: "REST APIs", logo: "rest", detail: "HTTP services & integrations" },
  ] },
  { t: "Databases", icon: Database, detail: "Structured data", items: [
    { name: "SQL", logo: "azuresqldatabase", detail: "Structured Query Language" },
    { name: "MySQL", logo: "mysql", detail: "Relational database" },
    { name: "SQLite", logo: "sqlite", detail: "SQLite3 · Embedded database" },
  ] },
  { t: "AI & Machine Learning", icon: Brain, detail: "Data-driven intelligence", items: [
    { name: "Pandas", logo: "pandas", detail: "Data analysis & manipulation" },
    { name: "NumPy", logo: "numpy", detail: "Numerical computing" },
    { name: "Isolation Forest", logo: "scikitlearn", detail: "Anomaly detection algorithm" },
    { name: "Gradient Boosting", logo: "scikitlearn", detail: "Boosted ensemble learning" },
    { name: "Random Forest", logo: "scikitlearn", detail: "Tree-based ensemble learning" },
  ] },
  { t: "Tools & Productivity", icon: BarChart3, detail: "Workflow & visualization", items: [
    { name: "GitHub", logo: "github", detail: "Code hosting & collaboration" },
    { name: "Power BI", logo: "powerbi", detail: "Business intelligence" },
    { name: "Microsoft Excel", logo: "microsoftexcel", detail: "Spreadsheets & analysis" },
    { name: "Microsoft Word", logo: "microsoftword", detail: "Documentation" },
    { name: "Microsoft PowerPoint", logo: "microsoftpowerpoint", detail: "Presentations" },
  ] },
];

const PROJECTS = [
  {
    n: "01",
    t: "AegisBurn AI",
    s: "Predictive Screening & Anomaly Detection",
    d: "An interactive predictive screening dashboard combining Isolation Forest anomaly detection and Gradient Boosting to validate CSV measurement data and classify electronic component failure risks into Normal, Medium, and High.",
    tags: [
      "Python",
      "Machine Learning",
      "Isolation Forest",
      "Gradient Boosting",
      "Pandas",
      "NumPy",
    ],
    img: "/projects/aegisburn-satellite.png",
    github: "https://github.com/TharunKumar7822/AegisBurn-Ai",
  },
  {
    n: "02",
    t: "WayTrust Travellers",
    s: "Budget-Friendly Trip Planner",
    d: "A travel-planning platform that helps users plan and organize trips within a minimum budget, with a travel-oriented interface and clear destination presentation.",
    tags: ["Travel", "Budget Planning"],
    img: "/projects/waytrust-travel.png",
    github: "https://github.com/TharunKumar7822/Waytrust-Travels",
  },
  {
    n: "03",
    t: "Stock Management System",
    s: "Store Inventory Management",
    d: "A stock and product management application that helps stores manage products, monitor stock and organize inventory through a clean dashboard.",
    tags: ["Inventory", "Dashboard"],
    img: "/projects/stock-management.png",
    github: "https://github.com/TharunKumar7822/stock-project",
  },
];

const CODING_PROFILES = [
  { id: "leetcode", name: "LeetCode", username: "PTK_19", url: "https://leetcode.com/u/PTK_19/", logo: "/platforms/leetcode.svg", initials: "LC", focus: "Algorithms & data structures", description: "Problem-solving practice and algorithm challenges." },
  { id: "codechef", name: "CodeChef", username: "tk_19", url: "https://www.codechef.com/users/tk_19", logo: "/platforms/codechef.svg", initials: "CC", focus: "Competitive programming", description: "Competitive programming practice and contests." },
  { id: "hackerrank", name: "HackerRank", username: "tharunkumar7822", url: "https://www.hackerrank.com/profile/tharunkumar7822", logo: "/platforms/hackerrank.svg", initials: "HR", focus: "Coding challenges", description: "Coding challenges and skill practice." },
];

const LEARNING_AREAS = [
  { t: "Machine Learning", d: "Learning core ML concepts and applying them through predictive and anomaly-detection projects.", icon: Brain, stack: ["python", "scikitlearn", "numpy"], tags: "Models / Project practice" },
  { t: "Data Engineering", d: "Exploring data cleaning, transformation, storage and the foundations of reliable data pipelines.", icon: Database, stack: ["python", "pandas", "mysql"], tags: "Data workflows / Pipelines" },
  { t: "AI Tools & Projects", d: "Experimenting with AI tools and exploring thoughtful ways to use them in practical projects.", icon: Sparkles, stack: ["python", "javascript", "github"], tags: "Applied AI / Exploration" },
  { t: "Web Fundamentals", d: "Practising the web technologies that help me present ideas and projects clearly.", icon: LayoutDashboard, stack: ["react", "javascript", "css3"], tags: "React / JavaScript / CSS" },
  { t: "Backend & APIs", d: "Learning how APIs and backend services connect applications and handle data.", icon: Server, stack: ["python", "fastapi", "sqlite"], tags: "REST APIs / Python" },
  { t: "Data Analysis", d: "Building confidence with data exploration and visualization as a foundation for ML and data engineering.", icon: BarChart3, stack: ["pandas", "microsoftexcel", "powerbi"], tags: "Exploration / Visualization" },
];

function Index() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "email-error">("idle");
  const submitContact = useServerFn(submitContactMessage);
  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setStatus("idle");
    try {
      try {
        await sendContactEmail(form);
      } catch (err) {
        console.error("EmailJS send failed", err);
        setStatus("email-error");
        return;
      }

      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "" });
      try {
        await submitContact({ data: form });
      } catch (err) {
        console.error("Contact message sent but could not be saved", err);
      }
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="portfolio overflow-x-hidden">
      <header className="portfolio-header fixed top-0 inset-x-0 z-50 bg-background/90 backdrop-blur border-b border-border">
        <nav className="mx-auto max-w-6xl flex items-center justify-between px-6 h-16">
          <a href="#home" className="inline-flex items-center" aria-label="Pappu Tharun Kumar home"><img src="/ptk-logo.svg" alt="" className="h-10 w-auto" /></a>
          <ul className="hidden lg:flex gap-6 text-sm font-medium">
            {NAV.map(({ label, id }) => <li key={id}><a href={`#${id}`} className="text-muted-foreground hover:text-foreground transition-colors">{label}</a></li>)}
          </ul>
          <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button>
        </nav>
        {open && (
          <ul className="lg:hidden px-6 pb-4 grid gap-3 animate-fade-up">
            {NAV.map(({ label, id }) => <li key={id}><a onClick={() => setOpen(false)} href={`#${id}`} className="font-medium">{label}</a></li>)}
          </ul>
        )}
      </header>

      {/* HERO */}
      <section id="home" className="hero-studio relative">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-photo" aria-hidden="true"><img src={portrait} alt="" /></div>
        <div className="hero-content mx-auto max-w-6xl relative px-6">
          <p className="hero-eyebrow"><span /> CSE CORE STUDENT · EXPLORING ML & DATA ENGINEERING</p>
          <h1 className="font-display">Pappu<br />Tharun<br /><span>Kumar.</span></h1>
          <p className="hero-intro">Building strong foundations.<br />Exploring AI in practice.</p>
          <p className="hero-description">A Computer Science student learning Machine Learning and Data Engineering, and exploring how AI tools can support useful projects.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild size="lg" className="hero-cta"><a href="#projects">Explore my work <ArrowRight /></a></Button>
            <Button asChild variant="outline" size="lg" className="hero-cta"><a href="#contact">Let's talk <Mail /></a></Button>
            <Button asChild variant="outline" size="lg" className="hero-cta hero-resume"><a href={resumeDoc.url} download="Tharun-Kumar-Resume.pdf"><FileText /> Download Resume <Download /></a></Button>
          </div>
          <div className="hero-socials mt-6 flex items-center gap-3">
            <Button asChild variant="ghost" size="icon"><a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a></Button>
            <Button asChild variant="ghost" size="icon"><a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a></Button>
            <span className="text-xs text-muted-foreground">CSE core student / AI enthusiast</span>
          </div>
        </div>
        <div className="hero-note" aria-hidden="true"><Code2 /><span>Thoughtful code.<br />Real-world impact.</span></div>
        <a href="#about" className="hero-bottom"><span>PORTFOLIO / 2026</span><span>A little about me <ArrowRight className="h-4 w-4 rotate-90" /></span></a>
      </section>
      <div className="discipline-strip" aria-hidden="true"><span>Code with purpose</span><span className="strip-star">✳</span><span>Build with curiosity</span><span className="strip-star">✳</span><span>Think beyond the screen</span><span className="strip-star">✳</span></div>

      {/* ABOUT */}
      <section id="about" className="relative py-28 px-6">
        <span className="about-cross" aria-hidden="true">✳</span>
        <Reveal className="relative mx-auto max-w-6xl grid md:grid-cols-2 gap-16 items-center">
          <div className="flex flex-col items-center md:items-start">
            <SectionTitle>About me</SectionTitle>
            <CameraFrame />
          </div>
          <div>
            <p className="eyebrow text-sky-deep">THE PERSON BEHIND THE PROJECTS</p>
            <h3 className="text-3xl md:text-4xl font-semibold mb-6 mt-3">Always learning.<br />Always building.</h3>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>A third-year <b className="text-foreground">B.Tech CSE student</b> at Aditya College of Engineering and Technology (CGPA 8.44), building core computer science foundations while learning <b className="text-foreground">Machine Learning and Data Engineering</b>.</p>
              <p>I'm interested in practical AI tools and use projects — from predictive screening to travel planning and inventory management — to explore ideas and apply what I'm learning.</p>
              <p>As a Class Representative and SIH Team Leader, I've learned to lead, coordinate and ship. I'm always learning, always building.</p>
              <div className="about-facts"><div><strong>8.44</strong><span>Current CGPA</span></div><div><strong>03</strong><span>Featured projects</span></div><div><strong>CSE</strong><span>My foundation</span></div></div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* EDUCATION */}
      <section id="education" className="education-section py-24 px-6 bg-muted">
        <Reveal className="mx-auto max-w-4xl">
          <SectionTitle>Education</SectionTitle>
          <ol className="border-l-2 border-sky-deep/40 space-y-10 pl-8">
            {[
              ["2024 — Present", "B.Tech – Computer Science and Engineering", "Aditya College of Engineering and Technology", "CGPA 8.44"],
              ["2024", "Class XII", "Andhra Pradesh State Board", "81.2%"],
              ["2022", "Class X", "Andhra Pradesh State Board", "90.3%"],
            ].map(([y, t, i, s], index) => (
              <li key={t} className="relative">
                <span className="absolute -left-[2.6rem] top-1 h-5 w-5 rounded-full bg-sky ring-4 ring-muted flex items-center justify-center"><GraduationCap className="h-3 w-3" /></span>
                <div className="flex items-start gap-4">
                  <span className="education-emblem flex h-12 w-12 shrink-0 items-center justify-center text-sky-deep" role="img" aria-label={index === 0 ? "College academic emblem" : "School academic emblem"}>
                    {index === 0 ? <GraduationCap className="h-6 w-6" /> : <School className="h-6 w-6" />}
                  </span>
                  <div className="min-w-0"><p className="text-sm text-sky-deep font-semibold">{y}</p>
                    <h3 className="text-xl font-semibold">{t}</h3>
                    <p className="text-muted-foreground mt-1">{i} <span className="inline-block rounded-sm border border-sky-deep/20 bg-secondary text-secondary-foreground px-2 py-0.5 text-xs font-semibold ml-1">{s}</span></p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      {/* SKILLS */}
      <section id="skills" className="skills-section py-24 px-6">
        <Reveal className="mx-auto max-w-6xl">
          <SectionTitle>Skills</SectionTitle>
          <div className="skill-collection grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SKILLS.map(({ t, icon: I, detail, items }, index) => (
              <article key={t} className={`skill-panel tone-${index % 3}`}>
                <div className="skill-panel-heading">
                  <span className="detail-icon"><I className="h-5 w-5" /></span>
                  <div><p className="skill-category">{detail}</p><h3>{t}</h3></div>
                  <span className="skill-panel-number" aria-hidden="true">0{index + 1}</span>
                </div>
                <ul className="skill-list">
                  {items.map((skill) => <li key={skill.name}>
                    <TechnologyLogo name={skill.logo} />
                    <div><h4>{skill.name}</h4><p>{skill.detail}</p></div>
                  </li>)}
                </ul>
              </article>
            ))}
          </div>
          <div className="skill-foundations"><Code2 className="h-5 w-5 text-sky-deep" /><span className="font-semibold">Core foundations</span><p>Data Structures · DBMS · Operating Systems · OOP · Problem-Solving</p></div>
        </Reveal>
      </section>

      {/* CODING PROFILES */}
      <section id="coding-profiles" className="coding-profiles-section py-24 px-6">
        <Reveal className="mx-auto max-w-6xl">
          <SectionTitle>Coding Profiles</SectionTitle>
          <div className="grid md:grid-cols-3 gap-5">
            {CODING_PROFILES.map(({ id, name, username, url, logo, initials, focus, description }, index) => (
              <article key={name} className={`coding-profile-card coding-profile-${id}`}>
                <div className="coding-profile-art">
                  <span className="coding-profile-index">CODING PROFILE <b>0{index + 1}</b></span>
                  <span className="coding-profile-watermark" aria-hidden="true">{initials}</span>
                  <span className="coding-profile-logo"><img src={logo} alt="" /></span>
                </div>
                <div className="coding-profile-content">
                  <p className="coding-profile-focus">{focus}</p>
                  <h3>{name}</h3>
                  <p className="coding-profile-handle">@{username}</p>
                  <p className="coding-profile-description">{description}</p>
                  <a className="coding-profile-link" href={url} target="_blank" rel="noreferrer">
                    <span>View profile</span><ArrowRight aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </section>

      {/* PROJECTS - dark */}
      <section id="projects" className="project-section py-24 px-6 relative overflow-hidden">
        <Reveal className="relative mx-auto max-w-6xl">
          <SectionTitle>Featured Projects</SectionTitle>
          <div className="space-y-8">
            {PROJECTS.map((p) => (
              <article key={p.t} className="project-entry group grid lg:grid-cols-[1.35fr_1fr] gap-8 lg:gap-12">
                <div className="project-browser">
                  <div className="browser-bar" aria-hidden="true"><span className="browser-dots"><i /><i /><i /></span><span>{p.t}</span><span>↗</span></div>
                  <div className="project-image"><img src={p.img} alt={`${p.t} application screenshot`} className="w-full h-full object-contain" /></div>
                </div>
                <div>
                  <p className="project-kicker"><span>{p.n} /</span> {p.s}</p>
                  <h3 className="text-3xl font-semibold mt-1">{p.t}</h3>
                  <p className="mt-3 text-muted-foreground leading-relaxed">{p.d}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tags.map((t) => <span key={t} className="project-tag px-2 py-1 text-xs">{t}</span>)}
                  </div>
                  <Button asChild variant="outline" className="mt-6">
                    <a href={p.github} target="_blank" rel="noreferrer">
                      <Github className="h-4 w-4" /> View on GitHub <ArrowRight />
                    </a>
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="py-24 px-6">
        <Reveal className="mx-auto max-w-6xl">
          <SectionTitle>Leadership</SectionTitle>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { t: "Class Representative", s: "One Year", pts: ["Represented students and communicated with department faculty.", "Coordinated academic schedules and policy updates.", "Helped resolve student and academic coordination issues."] },
              { t: "Team Leader — AVIONICS CREW", s: "Smart India Hackathon", pts: ["Led a multi-member engineering team.", "Coordinated technical problem-solving.", "Distributed responsibilities and managed architecture deliverables.", "Prioritized features under strict deadlines."] },
            ].map((x, index) => (
              <div key={x.t} className={`detail-card leadership-card tone-${index === 0 ? 0 : 1} rounded-lg border border-border bg-card overflow-hidden`}>
                <div className="leadership-heading flex items-center gap-4 px-6 py-5 border-b border-border">
                  <span className="detail-icon h-12 w-12 rounded-lg shrink-0 flex items-center justify-center">{index === 0 ? <Users className="h-6 w-6" /> : <Trophy className="h-6 w-6" />}</span>
                  <div><p className="text-xs text-muted-foreground mb-1">{x.s}</p><h3 className="text-xl font-semibold">{x.t}</h3></div>
                </div>
                <ul className="space-y-3 text-muted-foreground p-6">{x.pts.map((p) => <li key={p} className="flex items-start gap-3"><Check className="h-4 w-4 text-sky-deep shrink-0 mt-1" /><span>{p}</span></li>)}</ul>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* CERTS */}
      <section id="certifications" className="py-24 px-6 bg-muted">
        <Reveal className="mx-auto max-w-6xl">
          <SectionTitle>Certifications</SectionTitle>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {certificates.map(({ title: t, issuer: o, documentUrl }, index) => (
              <div key={t} className={`detail-card certificate-card tone-${index < 2 ? 2 : 0} rounded-lg bg-card p-6 border border-border relative`}>
                <div className="flex items-center justify-between mb-5">
                  <span className="certificate-seal detail-icon flex items-center justify-center h-12 w-12"><Award className="h-6 w-6" /></span>
                  <span className="text-xs font-semibold text-muted-foreground">{o?.split(" · ")[0]}</span>
                </div>
                <h3 className="font-semibold leading-relaxed">{documentUrl ? <a href={documentUrl} target="_blank" rel="noreferrer" className="certificate-title-link">{t}</a> : t}</h3><p className="text-sm text-muted-foreground mt-3 border-t border-border pt-3">{o}</p>
                {documentUrl && <Button asChild variant="link" className="mt-3 px-0"><a href={documentUrl} target="_blank" rel="noreferrer">View certificate <ExternalLink /></a></Button>}
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* SERVICES */}
      <section id="learning" className="py-24 px-6">
        <Reveal className="mx-auto max-w-6xl">
          <SectionTitle>Learning focus</SectionTitle>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {LEARNING_AREAS.map(({ t, d, icon: I, stack, tags }, index) => (
              <article key={t} className={`service-offering tone-${index % 3} group`}>
                <div className="service-visual" aria-hidden="true"><span className="service-linework" /><span className="service-main-icon detail-icon"><I /></span><span className="service-number">0{index + 1}</span></div>
                <div className="service-offering-body">
                  <p className="service-specialty">{tags}</p>
                  <h3>{t}</h3><p className="service-description">{d}</p>
                  <div className="service-footer"><div className="service-stack">{stack.map((logo) => <TechnologyLogo key={logo} name={logo} />)}</div>
                    <Button asChild variant="ghost" size="icon" className="service-discuss"><a href="#contact" aria-label={`Ask about ${t}`} title={`Ask about ${t}`}><ArrowRight className="-rotate-45" /></a></Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </section>

      {/* CONTACT - dark */}
      <section id="contact" className="contact-section contact-highlight py-24 px-6">
        <Reveal className="mx-auto max-w-6xl grid md:grid-cols-2 gap-12">
          <div>
            <SectionTitle>Let's talk</SectionTitle>
            <div className="contact-invitation"><span className="contact-stamp" aria-hidden="true"><MessageCircle /></span><div><h3>Good work starts<br />with a conversation.</h3><p>Recruiters, developers and collaborators — I'd love to hear from you.</p></div></div>
            <div className="contact-channels">
              <a href={`mailto:${EMAIL}`} className="contact-channel"><span className="contact-channel-icon"><Mail /></span><span><small>Email me</small><strong>{EMAIL}</strong></span><ArrowRight className="contact-channel-arrow" /></a>
              <a href="tel:+918247484838" className="contact-channel"><span className="contact-channel-icon"><Phone /></span><span><small>Call me</small><strong>+91 8247484838</strong></span><ArrowRight className="contact-channel-arrow" /></a>
              <a href={resumeDoc.url} download="Tharun-Kumar-Resume.pdf" className="contact-channel"><span className="contact-channel-icon"><FileText /></span><span><small>Resume</small><strong>Download my resume (PDF)</strong></span><ArrowRight className="contact-channel-arrow" /></a>
            </div>
            <div className="contact-profile-links">
              <Button asChild variant="outline" className="contact-profile"><a href={LINKEDIN} target="_blank" rel="noreferrer"><TechnologyLogo name="linkedin" /> LinkedIn <ExternalLink /></a></Button>
              <Button asChild variant="outline" className="contact-profile"><a href={GITHUB} target="_blank" rel="noreferrer"><TechnologyLogo name="github" /> GitHub <ExternalLink /></a></Button>
            </div>
          </div>
          <form onSubmit={send} className="contact-form grid gap-5">
            <div className="contact-form-heading"><Send className="h-5 w-5 text-sky-deep" /><h3>A note, an idea, a new project.</h3></div>
            <div className="grid sm:grid-cols-2 gap-4">
              {(["name", "email"] as const).map((f) => <label key={f} className="contact-field"><span>{f === "name" ? "Your name" : "Email address"}</span><input required name={f} type={f === "email" ? "email" : "text"} autoComplete={f} placeholder={f === "name" ? "Name" : "Email"} value={form[f]} onChange={(e) => setForm({ ...form, [f]: e.target.value })} className="contact-input" /></label>)}
            </div>
            <label className="contact-field"><span>Subject</span><input required name="subject" placeholder="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="contact-input" /></label>
            <label className="contact-field"><span>Your message</span><textarea required name="message" rows={5} placeholder="Message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="contact-input" /></label>
            <Button type="submit" size="lg" className="h-12" disabled={sending}>{sending ? "Sending message…" : "Send Message"} <ArrowRight /></Button>
            <p className="text-sm" role="status" aria-live="polite">
              {status === "success" ? "Thank you — your message has been sent." : status === "email-error" ? "Your email could not be sent. Please try again or email me directly." : ""}
            </p>
          </form>
        </Reveal>
      </section>

      <footer className="portfolio-footer py-8 text-center text-sm text-muted-foreground">
        <p className="font-display text-foreground text-lg">Turning Ideas Into Intelligent Solutions.</p>
        <p className="mt-2">© 2026 Pappu Tharun Kumar</p>
      </footer>
    </div>
  );
}

import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Code2,
  Github,
  Mail,
  MapPin,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react';

const email = 'gollavilli.nagini@gmail.com';
const githubUrl = 'https://github.com/Nagini-gollavilli';
const navItems = [
  ['About', '#about'],
  ['Experience', '#experience'],
  ['Projects', '#projects'],
  ['Digital marketing', '#marketing'],
  ['Skills', '#skills'],
  ['Education', '#education'],
  ['Contact', '#contact'],
];

const skillGroups = [
  {
    title: 'Software & backend',
    index: '01',
    items: ['Python', 'Spring Boot', 'Node.js', 'Microservices', 'REST APIs', 'GraphQL', 'JSON'],
  },
  {
    title: 'AI & automation',
    index: '02',
    items: ['Generative AI workflows', 'Prompt engineering', 'IBM Watson Assistant', 'WatsonX.ai', 'Granite Models', 'Watson Orchestrate'],
  },
  {
    title: 'Data & databases',
    index: '03',
    items: ['Oracle', 'MySQL', 'IBM DB2', 'NumPy', 'Pandas', 'Matplotlib', 'SciPy', 'Seaborn'],
  },
  {
    title: 'Development tools',
    index: '04',
    items: ['Git', 'GitHub', 'SVN', 'Postman', 'PyCharm', 'VS Code', 'Swagger'],
  },
  {
    title: 'Digital marketing',
    index: '05',
    items: ['SEO fundamentals', 'Social media marketing', 'Google Ads', 'Meta Ads', 'Google Analytics', 'Semrush'],
  },
  {
    title: 'Marketing & content',
    index: '06',
    items: ['Canva', 'WordPress', 'Shopify', 'Email marketing concepts', 'Campaign planning'],
  },
];

const softwareProjects = [
  {
    number: '01',
    title: 'Generative AI Insight Engine',
    eyebrow: 'WATSONX.AI · POC',
    description: 'Summarization and question-and-answer workflows built with Granite large language models and prompt-engineered pipelines.',
    tags: ['Granite LLMs', 'Prompt engineering', 'WatsonX.ai'],
    image: '/images/screen-ai-insight.jpg',
  },
  {
    number: '02',
    title: 'Customer Support Chatbot',
    eyebrow: 'IBM WATSON ASSISTANT · POC',
    description: 'A chatbot prototype configured with intents, entities, slot filling, contextual flows and Python custom actions.',
    tags: ['Watson Assistant', 'Python', 'Conversation flows'],
    image: '/images/screen-support-chatbot.jpg',
  },
  {
    number: '03',
    title: 'Business Automation Demo',
    eyebrow: 'WATSON ORCHESTRATE · DEMO',
    description: 'Ticketing, routing and task-automation demonstrations exploring how workflow orchestration can support business processes.',
    tags: ['Watson Orchestrate', 'Workflow automation'],
    image: '/images/screen-workflow-demo.jpg',
  },
  {
    number: '04',
    title: 'AI-assisted mini-projects',
    eyebrow: 'PROTOTYPES & UTILITIES',
    description: 'AI-assisted full-stack prototypes, Python automation utilities and multi-agent workflow test harnesses built using Replit, Lovable and 12st.dev.',
    tags: ['Python', 'Full-stack prototypes', 'Workflow testing'],
    image: '/images/screen-ai-prototypes.jpg',
  },
  {
    number: '05',
    title: 'Doctor & Patient Appointment Portal',
    eyebrow: 'PROJECT EXPERIENCE',
    description: 'A portal designed to help patients book appointments with doctors. Technologies and project links were not provided.',
    tags: ['Appointment booking', 'Healthcare portal'],
    image: '/images/screen-appointment-portal-v2.jpg',
  },
];

const marketingProjects = [
  {
    title: 'McDonald’s Canada analysis',
    description: 'Course project: prepared a 7Ps and SWOT analysis, alongside an Instagram page analysis.',
    category: 'STRATEGY · COURSE PROJECT',
  },
  {
    title: 'Nike Canada campaign plan',
    description: 'Course project: created a Canva promotional poster and planned a Meta Ads sales campaign. The campaign was not published.',
    category: 'CREATIVE · COURSE PROJECT',
  },
  {
    title: 'SEO article & on-page setup',
    description: 'Published a Blogger article about McDonald’s Canada menu and ordering, with basic on-page SEO setup.',
    category: 'SEO · BLOGGER',
  },
  {
    title: 'Real-estate lead-generation plan',
    description: 'Course project: prepared a Google Ads lead-generation campaign plan for a sample real-estate business. It was not launched.',
    category: 'PAID SEARCH · COURSE PROJECT',
  },
  {
    title: 'Newsletter & analytics setup',
    description: 'Created a draft email newsletter in Brevo and set up a Google Analytics 4 property for a Blogger website.',
    category: 'EMAIL · ANALYTICS',
  },
];

function SectionLabel({ number, children }: { number: string; children: string }) {
  return (
    <div className="mono flex items-center gap-3 text-[11px] uppercase tracking-[.18em] text-muted-foreground">
      <span className="text-accent">{number}</span>
      <span className="h-px w-8 bg-border" />
      <span>{children}</span>
    </div>
  );
}

function App() {
  const [dark, setDark] = useState(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('nagini-theme') === 'dark';
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState('');
  const [gmailDraftUrl, setGmailDraftUrl] = useState('');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('nagini-theme', dark ? 'dark' : 'light');
  }, [dark]);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  const submitContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const sender = String(data.get('email') ?? '').trim();
    const subject = String(data.get('subject') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();
    const body = `From: ${name} (${sender})\n\n${message}`;
    const composeUrl = new URL('https://mail.google.com/mail/');
    composeUrl.search = new URLSearchParams({
      view: 'cm',
      fs: '1',
      to: email,
      su: subject,
      body,
    }).toString();
    setGmailDraftUrl(composeUrl.toString());
    setFormStatus('Your message is ready in Gmail. Review it and press Send. If Gmail did not open, use the link below.');
    window.open(composeUrl.toString(), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="portfolio">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-background focus:p-3">
        Skip to content
      </a>
      <header className="site-header fixed inset-x-0 top-0 z-50 border-b border-foreground/10">
        <div className="wrap flex h-[72px] items-center justify-between">
          <a href="#home" aria-label="Nagini Gollavilli, home" className="flex items-center gap-3">
            <span className="mark flex h-9 w-9 items-center justify-center rounded-full display-font text-lg font-bold">N</span>
            <span className="text-[13px] font-semibold tracking-[-.03em]">Nagini Gollavilli</span>
          </a>
          <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
            {navItems.map(([label, href]) => (
              <a key={href} href={href} className="nav-link text-[12px] text-muted-foreground">{label}</a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDark((value) => !value)}
              aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`}
              data-testid="button-theme-toggle"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-foreground/15 transition-colors hover:bg-secondary"
            >
              {dark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              data-testid="button-mobile-menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-foreground/15 md:hidden"
            >
              {menuOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav id="mobile-navigation" aria-label="Mobile navigation" className="border-t border-foreground/10 bg-background px-5 py-4 md:hidden">
            <div className="mx-auto grid max-w-xl grid-cols-2 gap-x-5 gap-y-1">
              {navItems.map(([label, href]) => (
                <a key={href} href={href} onClick={() => setMenuOpen(false)} className="nav-link flex min-h-11 items-center justify-between border-b border-foreground/10 text-sm">
                  {label}<ArrowUpRight size={14} />
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main id="main">
        <section id="home" className="hero-grid relative overflow-hidden pt-[72px]">
          <div className="wrap grid min-h-[700px] items-center gap-8 pb-20 pt-14 lg:min-h-[760px] lg:grid-cols-[1.15fr_.85fr] lg:pb-24">
            <div className="relative z-10 max-w-[700px]">
              <div className="reveal mono mb-8 flex items-center gap-3 text-[11px] uppercase tracking-[.17em] text-muted-foreground">
                <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-40" /><span className="relative h-2 w-2 rounded-full bg-accent" /></span>
                Mississauga, Ontario · Open to what’s next
              </div>
              <h1 className="display-font reveal reveal-delay text-[clamp(3.5rem,9.2vw,7.7rem)] font-semibold leading-[.92]">
                Software<br />with a <span className="italic text-accent">wider</span><br />view.
              </h1>
              <p className="reveal reveal-delay mt-8 max-w-[550px] text-[16px] leading-7 text-muted-foreground md:text-[18px]">
                I’m Nagini Gollavilli — a software developer working across backend systems, AI and automation, with a thoughtful eye for marketing technology.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="#projects" className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5" data-testid="link-view-projects">
                  Explore selected work <ArrowDown size={15} className="transition-transform group-hover:translate-y-0.5" />
                </a>
                <a href={`${import.meta.env.BASE_URL}resume.pdf`} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-foreground/20 px-5 text-sm font-medium transition-colors hover:bg-secondary" data-testid="link-download-resume">
                  Resume <ArrowUpRight size={14} />
                </a>
              </div>
              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-[12px]">
                <a href={githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground" data-testid="link-github"><Github size={15} /> GitHub <ArrowUpRight size={12} /></a>
                <a href="https://www.linkedin.com/in/gollavilli-nagini-072372389/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground" aria-label="Visit Nagini Gollavilli on LinkedIn"><span className="flex h-[15px] w-[15px] items-center justify-center rounded-sm border border-current text-[9px] font-bold">in</span> LinkedIn <ArrowUpRight size={12} /></a>
                <span className="hidden h-4 w-px bg-border sm:block" />
                <span className="inline-flex items-center gap-2 text-muted-foreground"><MapPin size={14} /> Greater Toronto Area</span>
              </div>
            </div>
            <div className="relative mx-auto flex aspect-square w-full max-w-[410px] items-center justify-center lg:ml-auto lg:mr-8">
              <div className="hero-orbit" />
              <div className="absolute inset-[18%] rounded-full border border-accent/25" />
              <div className="relative h-[66%] w-[66%] overflow-hidden rounded-full border border-accent/25 bg-secondary shadow-xl">
                <img src="/images/nagini-profile.jpg" alt="Portrait of Nagini Gollavilli" fetchPriority="high" className="h-full w-full object-cover object-center" />
              </div>
              <span className="mono absolute right-[1%] top-[20%] rounded-full border border-border bg-background px-3 py-2 text-[9px] uppercase tracking-widest">Backend</span>
              <span className="mono absolute bottom-[19%] left-[-1%] rounded-full border border-border bg-background px-3 py-2 text-[9px] uppercase tracking-widest">AI + automation</span>
              <span className="mono absolute left-[7%] top-[15%] rounded-full border border-border bg-background px-3 py-2 text-[9px] uppercase tracking-widest">Marketing tech</span>
              <span className="absolute bottom-[4%] right-[6%] h-3 w-3 rounded-full bg-accent" />
            </div>
          </div>
          <div className="wrap section-line flex items-center justify-between py-5">
            <span className="mono text-[10px] uppercase tracking-[.16em] text-muted-foreground">Software · AI workflows · Digital marketing</span>
            <a href="#about" className="mono inline-flex items-center gap-2 text-[10px] uppercase tracking-[.16em] text-muted-foreground hover:text-foreground">Scroll to explore <ChevronDown size={13} /></a>
          </div>
        </section>

        <section id="about" className="wrap grid gap-10 py-24 md:grid-cols-[.72fr_1.28fr] md:gap-20 md:py-32">
          <div><SectionLabel number="01">A little about me</SectionLabel></div>
          <div>
            <h2 className="display-font max-w-[790px] text-[clamp(2.2rem,5vw,4.6rem)] font-medium leading-[1.06]">
              Building useful systems. Staying curious about what they can <span className="text-accent">connect.</span>
            </h2>
            <div className="mt-8 grid gap-6 text-[15px] leading-7 text-muted-foreground md:grid-cols-2">
              <p>I’m a computer science graduate and software developer with experience in backend services, REST APIs and workflow integrations. At MetLife Canada, I’ve contributed to backend development and explored practical AI and automation through proof-of-concepts.</p>
              <p>Alongside software, I’ve completed digital marketing training and course projects spanning SEO, paid media, content and analytics. I’m interested in the useful intersections between software, data, AI and marketing technology.</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {['Backend development', 'AI proof-of-concepts', 'Workflow automation', 'Marketing technology'].map((item) => <span key={item} className="pill rounded-full px-3 py-2 text-[11px] text-muted-foreground">{item}</span>)}
            </div>
          </div>
        </section>

        <section id="experience" className="bg-secondary/45 py-24 md:py-28">
          <div className="wrap">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
              <div><SectionLabel number="02">Experience</SectionLabel><h2 className="display-font mt-5 text-5xl font-medium leading-none md:text-6xl">Work, in context.</h2></div>
              <p className="max-w-[340px] text-sm leading-6 text-muted-foreground">A considered account of the work and the learning in between.</p>
            </div>
            <div className="border-t border-foreground/20">
              <article className="grid gap-5 border-b border-foreground/20 py-8 md:grid-cols-[190px_1fr_180px] md:gap-10 md:py-10">
                <div className="mono text-[11px] uppercase tracking-[.12em] text-muted-foreground">May 2022 – Present</div>
                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1"><h3 className="display-font text-2xl font-semibold">Software Developer</h3><span className="text-muted-foreground">·</span><span className="text-sm">MetLife, Canada</span></div>
                  <ul className="mt-5 space-y-3 text-sm leading-6 text-muted-foreground">
                    <li className="flex gap-3"><span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />Enhanced backend APIs and workflows; supported debugging and deployment activities.</li>
                    <li className="flex gap-3"><span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />Built AI/ML proof-of-concepts, including Watson Assistant chatbot prototypes, WatsonX.ai insight workflows and Watson Orchestrate demonstrations.</li>
                    <li className="flex gap-3"><span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />Integrated Python utilities with conversational AI workflows.</li>
                  </ul>
                </div>
                <div className="flex flex-wrap content-start gap-2 md:justify-end"><span className="pill rounded-full px-3 py-1.5 text-[10px]">Backend APIs</span><span className="pill rounded-full px-3 py-1.5 text-[10px]">AI / automation</span></div>
              </article>
              <article className="grid gap-4 border-b border-foreground/20 py-7 md:grid-cols-[190px_1fr_180px] md:gap-10">
                <div className="mono text-[11px] uppercase tracking-[.12em] text-muted-foreground">Dec 2021 – May 2022</div>
                <div><h3 className="display-font text-xl font-semibold">Career Break</h3><p className="mt-2 text-sm text-muted-foreground">Career break.</p></div>
                <div className="mono text-[10px] uppercase tracking-widest text-muted-foreground md:text-right">Career timeline</div>
              </article>
              <article className="grid gap-5 border-b border-foreground/20 py-8 md:grid-cols-[190px_1fr_180px] md:gap-10 md:py-10">
                <div className="mono text-[11px] uppercase tracking-[.12em] text-muted-foreground">Jul 2020 – Dec 2021</div>
                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1"><h3 className="display-font text-2xl font-semibold">Software Developer</h3><span className="text-muted-foreground">·</span><span className="text-sm">MetLife, Canada</span></div>
                  <ul className="mt-5 space-y-3 text-sm leading-6 text-muted-foreground">
                    <li className="flex gap-3"><span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />Developed backend services, REST APIs and workflow integrations.</li>
                    <li className="flex gap-3"><span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />Supported production fixes, code reviews and sprint deliverables.</li>
                  </ul>
                </div>
                <div className="flex flex-wrap content-start gap-2 md:justify-end"><span className="pill rounded-full px-3 py-1.5 text-[10px]">Backend services</span><span className="pill rounded-full px-3 py-1.5 text-[10px]">REST APIs</span></div>
              </article>
            </div>
          </div>
        </section>

        <section id="projects" className="wrap py-24 md:py-32">
          <div className="mb-12 grid gap-6 md:grid-cols-[1fr_360px] md:items-end">
            <div><SectionLabel number="03">Selected projects</SectionLabel><h2 className="display-font mt-5 text-[clamp(3rem,7vw,5.8rem)] font-medium leading-[.95]">Ideas made<br />tangible.</h2></div>
            <p className="text-sm leading-6 text-muted-foreground">Prototypes, demonstrations and coursework—clearly labelled for what they are. Project links haven’t been supplied; editable placeholders are noted.</p>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {softwareProjects.map((project) => (
              <article key={project.number} className="project-card card-surface group relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-sm p-5 md:p-6">
                <div className="absolute right-6 top-5 z-10 display-font text-5xl leading-none text-primary/35">{project.number}</div>
                <div className="relative mb-5 overflow-hidden rounded-sm">
                  <img src={project.image} alt={`Software interface displayed for ${project.title}`} fetchPriority="high" className="h-40 w-full object-cover md:h-48" />
                </div>
                <div className="relative">
                  <div className="mono text-[9px] tracking-[.15em] text-accent">{project.eyebrow}</div>
                  <h3 className="display-font mt-6 max-w-[390px] text-3xl font-semibold leading-[1.04]">{project.title}</h3>
                  <p className="mt-4 max-w-[470px] text-sm leading-6 text-muted-foreground">{project.description}</p>
                </div>
                <div className="relative mt-8 flex flex-wrap items-end justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">{project.tags.map((tag) => <span key={tag} className="rounded-full bg-secondary px-2.5 py-1 text-[10px] text-muted-foreground">{tag}</span>)}</div>
                  <div className="flex gap-3 mono text-[9px] uppercase tracking-wider text-muted-foreground">
                    <span>GitHub URL to add</span>
                    <span>Live demo URL to add</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div id="marketing" className="mt-20 scroll-mt-24">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-foreground/15 pb-5">
              <div><div className="mono text-[10px] uppercase tracking-[.18em] text-accent">Digital marketing · student work</div><h3 className="display-font mt-3 text-3xl font-semibold">Campaigns & course projects</h3></div>
              <span className="rounded-full border border-foreground/15 px-3 py-1.5 text-[10px] text-muted-foreground">Course projects are not client work</span>
            </div>
            <div className="relative mb-6 overflow-hidden rounded-sm">
              <img src="/images/screen-marketing-campaigns-v2.jpg" alt="Digital marketing analytics interface displayed on laptop and phone screens" fetchPriority="high" className="h-44 w-full object-cover md:h-56" />
            </div>
            <div className="divide-y divide-foreground/15">
              {marketingProjects.map((project, index) => (
                <article key={project.title} className="grid gap-3 py-5 md:grid-cols-[46px_1fr_220px] md:items-start md:gap-7">
                  <span className="mono pt-1 text-[10px] text-accent">0{index + 1}</span>
                  <div><h4 className="text-[15px] font-semibold">{project.title}</h4><p className="mt-1.5 max-w-[700px] text-sm leading-6 text-muted-foreground">{project.description}</p></div>
                  <span className="mono text-[9px] tracking-[.12em] text-muted-foreground md:pt-1 md:text-right">{project.category}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="bg-primary py-24 text-primary-foreground md:py-28">
          <div className="wrap">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
              <div><div className="mono flex items-center gap-3 text-[11px] uppercase tracking-[.18em] text-primary-foreground/60"><span className="text-accent">04</span><span className="h-px w-8 bg-primary-foreground/25" />Skills & tools</div><h2 className="display-font mt-5 text-5xl font-medium leading-none md:text-6xl">A practical toolkit.</h2></div>
              <p className="max-w-[350px] text-sm leading-6 text-primary-foreground/65">An honest inventory from my experience and training—no proficiency scores implied.</p>
            </div>
            <div className="grid gap-x-10 md:grid-cols-2">
              {skillGroups.map((group) => (
                <article key={group.index} className="border-t border-primary-foreground/20 py-6">
                  <div className="mb-4 flex items-baseline justify-between"><h3 className="display-font text-xl font-medium">{group.title}</h3><span className="mono text-[10px] text-primary-foreground/45">{group.index}</span></div>
                  <div className="flex flex-wrap gap-2">{group.items.map((item) => <span key={item} className="rounded-full border border-primary-foreground/20 px-3 py-1.5 text-[11px] text-primary-foreground/75">{item}</span>)}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="education" className="wrap grid gap-10 py-24 md:grid-cols-[.72fr_1.28fr] md:gap-20 md:py-28">
          <div><SectionLabel number="05">Education & credentials</SectionLabel></div>
          <div>
            <div className="grid gap-10 border-b border-foreground/15 pb-10 sm:grid-cols-[1fr_auto]">
              <div><div className="mono text-[10px] uppercase tracking-[.16em] text-accent">Education</div><h2 className="display-font mt-4 text-3xl font-semibold">B.Sc. Computer Science</h2><p className="mt-2 text-sm text-muted-foreground">Maris Stella College · Vijayawada, India</p></div>
              <Code2 size={26} strokeWidth={1.2} className="text-muted-foreground" />
            </div>
            <div className="pt-9">
              <div className="mono text-[10px] uppercase tracking-[.16em] text-accent">Completed certifications</div>
              <div className="mt-5 grid gap-0 sm:grid-cols-2">
                <div className="flex items-start gap-3 border-b border-foreground/15 py-5 sm:pr-6"><span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent"><Check size={12} /></span><div><h3 className="text-sm font-semibold">Complete Python Course</h3><p className="mt-1 text-xs text-muted-foreground">Udemy</p></div></div>
                <div className="flex items-start gap-3 border-b border-foreground/15 py-5 sm:pl-6"><span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent"><Check size={12} /></span><div><h3 className="text-sm font-semibold">Digital Marketing Course Completion</h3><p className="mt-1 text-xs text-muted-foreground">GrowAI EdTech · 3 December 2026</p><p className="mt-2 text-xs leading-5 text-muted-foreground">Training areas listed: WordPress, Canva, Meta, Semrush, Google Analytics, Google Ads, Meta Ads and Shopify.</p></div></div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="bg-secondary/45 py-24 md:py-28">
          <div className="wrap grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-24">
            <div>
              <SectionLabel number="06">Get in touch</SectionLabel>
              <h2 className="display-font mt-6 max-w-[540px] text-[clamp(3.4rem,8vw,6rem)] font-medium leading-[.9]">Let’s make<br />a <span className="italic text-accent">connection.</span></h2>
              <p className="mt-6 max-w-[390px] text-sm leading-6 text-muted-foreground">For opportunities and conversations across backend software, AI-enabled workflows and marketing technology.</p>
              <a href={`mailto:${email}`} className="mt-8 inline-flex items-center gap-3 text-sm font-medium hover:text-accent" data-testid="link-email"><Mail size={17} />{email}<ArrowUpRight size={13} /></a>
              <p className="mono mt-7 flex items-center gap-2 text-[10px] uppercase tracking-[.13em] text-muted-foreground"><MapPin size={13} /> Mississauga, Ontario, Canada</p>
              <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-xs">
                <a href={githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-accent"><Github size={14} /> GitHub <ArrowUpRight size={12} /></a>
                <a href="https://www.linkedin.com/in/gollavilli-nagini-072372389/" target="_blank" rel="noreferrer" aria-label="Visit Nagini Gollavilli on LinkedIn" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground"><span className="flex h-4 w-4 items-center justify-center rounded-sm border border-current text-[9px] font-bold">in</span> LinkedIn <ArrowUpRight size={12} /></a>
              </div>
            </div>
            <form onSubmit={submitContact} className="card-surface rounded-sm p-5 md:p-8">
              <div className="mb-6 flex items-start justify-between gap-4">
                <div><h3 className="display-font text-2xl font-semibold">Send a note</h3><p className="mt-1 text-xs leading-5 text-muted-foreground">Opens a Gmail draft for you to review and send.</p></div>
                <Mail size={19} className="mt-1 text-accent" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2 text-xs font-medium">Your name<input className="form-field h-11 rounded-sm px-3 text-sm" name="name" autoComplete="name" required maxLength={100} placeholder="Name" data-testid="input-contact-name" /></label>
                <label className="grid gap-2 text-xs font-medium">Email address<input className="form-field h-11 rounded-sm px-3 text-sm" name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" data-testid="input-contact-email" /></label>
              </div>
              <label className="mt-4 grid gap-2 text-xs font-medium">Subject<input className="form-field h-11 rounded-sm px-3 text-sm" name="subject" required maxLength={120} placeholder="What would you like to discuss?" data-testid="input-contact-subject" /></label>
              <label className="mt-4 grid gap-2 text-xs font-medium">Message<textarea className="form-field min-h-[130px] resize-y rounded-sm px-3 py-3 text-sm" name="message" required minLength={10} maxLength={3000} placeholder="A few words about the opportunity or idea…" data-testid="input-contact-message" /></label>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <button type="submit" className="inline-flex min-h-11 items-center gap-3 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5" data-testid="button-contact-submit">Open Gmail draft <ArrowRight size={15} /></button>
                <span className="text-[10px] text-muted-foreground">Nothing is sent until you press Send in Gmail.</span>
              </div>
              {formStatus && <p role="status" aria-live="polite" className="mt-4 rounded-sm border border-accent/30 bg-accent/5 px-3 py-3 text-xs leading-5 text-foreground" data-testid="status-contact">{formStatus} {gmailDraftUrl && <a href={gmailDraftUrl} target="_blank" rel="noreferrer" className="ml-1 font-semibold underline underline-offset-2">Open Gmail draft</a>}</p>}
            </form>
          </div>
        </section>
      </main>

      <footer className="wrap flex flex-col gap-4 py-7 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <a href="#home" className="inline-flex items-center gap-2 font-medium text-foreground"><span className="mark flex h-6 w-6 items-center justify-center rounded-full display-font text-xs">N</span> Nagini Gollavilli</a>
        <span>Software · AI & automation · Digital marketing</span>
        <a href="#home" className="inline-flex items-center gap-2 hover:text-foreground">Back to top <ArrowUpRight size={12} /></a>
      </footer>
    </div>
  );
}

export default App;

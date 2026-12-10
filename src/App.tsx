import { useEffect, useState, type ReactNode } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  BarChart3,
  BrainCircuit,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  ChevronUp,
  Code2,
  Database,
  Github,
  GraduationCap,
  Mail,
  Menu,
  Moon,
  Network,
  PanelTop,
  Phone,
  ShieldCheck,
  Sparkles,
  Sun,
  Terminal,
  X,
} from 'lucide-react';

type IconType = typeof BrainCircuit;

type Project = {
  title: string;
  category: string;
  summary: string;
  result: string;
  tools: string[];
  icon: IconType;
};

type SkillGroup = {
  label: string;
  items: string[];
  icon: IconType;
};

type TimelineItem = {
  title: string;
  place: string;
  period: string;
  detail: string;
  icon: IconType;
};

const projects: Project[] = [
  {
    title: 'Employee Attrition Prediction',
    category: 'Machine learning',
    summary: 'A complete classification workflow for understanding the employee signals most connected to attrition.',
    result: '87.76% test accuracy',
    tools: ['Python', 'Pandas', 'Seaborn', 'GridSearchCV'],
    icon: BarChart3,
  },
  {
    title: 'House Price Prediction',
    category: 'Machine learning',
    summary: 'A practical regression project focused on clean data, meaningful features, and reliable evaluation.',
    result: 'MAE · MSE · RMSE · R²',
    tools: ['Python', 'EDA', 'Feature engineering', 'Regression'],
    icon: Database,
  },
  {
    title: 'Indian Job Market Analysis',
    category: 'Data analytics',
    summary: 'Explored job postings to surface patterns across roles, locations, experience, work modes, and salaries.',
    result: 'Descriptive insight, no causal claims',
    tools: ['Data cleaning', 'EDA', 'Visualization', 'Analysis'],
    icon: PanelTop,
  },
  {
    title: 'Brute Force Response & Hardening',
    category: 'Security lab',
    summary: 'Investigated CentOS logs for suspected SSH attacks and practiced practical system hardening techniques.',
    result: 'Log-led incident response',
    tools: ['Linux', 'Kali Linux', 'SSH', 'Hardening'],
    icon: ShieldCheck,
  },
  {
    title: 'Smart Irrigation System',
    category: 'IoT · SIH project',
    summary: 'Contributed to a connected irrigation solution with secure device communication for a real-world farming use case.',
    result: 'Government design patent 413505-001',
    tools: ['IoT', 'Secure communication', 'SIH', 'Embedded systems'],
    icon: Network,
  },
  {
    title: 'Automated Greenhouse Monitoring',
    category: 'IoT project',
    summary: 'Worked on sensor-based monitoring and protected data transmission for a more efficient greenhouse environment.',
    result: '30% reported energy reduction',
    tools: ['Sensors', 'Monitoring', 'IoT', 'Data transmission'],
    icon: Sparkles,
  },
];

const skillGroups: SkillGroup[] = [
  { label: 'Programming', items: ['Python', 'C++', 'Java'], icon: Code2 },
  { label: 'Data & analytics', items: ['Pandas', 'Seaborn', 'Data cleaning', 'EDA', 'Visualization', 'Feature engineering'], icon: BarChart3 },
  { label: 'Machine learning', items: ['Regression', 'Classification', 'Clustering', 'Model training', 'Evaluation', 'Random Forest', 'K-Means'], icon: BrainCircuit },
  { label: 'Security', items: ['Linux', 'Kali Linux', 'Log analysis', 'System hardening', 'Network fundamentals'], icon: ShieldCheck },
  { label: 'Libraries & tools', items: ['GridSearchCV', 'SQL Server', '. NET', 'Java mobile', 'Agile'], icon: Terminal },
  { label: 'Core foundations', items: ['Statistics', 'Mathematics for AI', 'IoT', 'Blockchain technology'], icon: Network },
];

const education: TimelineItem[] = [
  {
    title: 'PGCP-AI',
    place: 'Centre for Development of Advanced Computing (C-DAC), Kharghar',
    period: 'Aug 2026 — Feb 2027',
    detail: 'Currently pursuing · Fundamentals of AI, practical machine learning, data analytics, mathematics and advanced programming for AI.',
    icon: BrainCircuit,
  },
  {
    title: 'B.Tech — Computer Science Engineering',
    place: 'Gyan Ganga Institute of Technology and Sciences, Jabalpur',
    period: 'CGPA 8.47 / 10',
    detail: 'Specialization in IoT, Cybersecurity, and Blockchain Technology.',
    icon: GraduationCap,
  },
  {
    title: 'Class XII',
    place: 'Kendriya Vidyalaya No. 1, G.C.F',
    period: '85.4%',
    detail: 'A strong academic foundation that led into computer science and applied technology.',
    icon: Award,
  },
];

const experience: TimelineItem[] = [
  {
    title: 'Deloitte Australia Cyber Job Simulation',
    place: 'Forage',
    period: 'May 2025',
    detail: 'Analysed web activity logs, identified suspicious activity, and completed simulated cybersecurity breach-response tasks.',
    icon: ShieldCheck,
  },
  {
    title: 'Kognivera Mentorship Program',
    place: 'Project contributor',
    period: 'Aug 2024 — Oct 2024',
    detail: 'Contributed to a scholarship-management automation project using an Agile approach across web, mobile, and SQL systems.',
    icon: BriefcaseBusiness,
  },
];

type Credential = { title: string; issuer: string; period: string; icon: IconType };

const credentials: Credential[] = [
  { title: 'CompTIA Security+ (SY0-701)', issuer: 'Global certification · valid through Feb 2029', period: 'Feb 2026', icon: ShieldCheck },
  { title: 'Deloitte Australia Cyber Job Simulation', issuer: 'Forage · Certificate of completion', period: 'May 2025', icon: BadgeCheck },
  { title: 'Smart India Hackathon', issuer: 'College-level winner', period: 'Smart Irrigation System', icon: Award },
  { title: 'Government Design Patent 413505-001', issuer: 'Smart Irrigation System', period: 'Published', icon: BadgeCheck },
];

const navItems: string[] = ['About', 'Work', 'Skills', 'Journey', 'Contact'];

function App() {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [activeProject, setActiveProject] = useState<number | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('light-mode', !darkMode);
  }, [darkMode]);

  const closeMenu = (): void => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="topline" aria-hidden="true" />
      <header className="site-header">
        <a href="#home" className="brand" onClick={closeMenu} aria-label="Keyur Ganorkar home">
          <span className="brand-mark">KG</span>
          <span>Keyur Ganorkar</span>
        </a>
        <nav className={`desktop-nav ${menuOpen ? 'mobile-open' : ''}`} aria-label="Primary navigation">
          {navItems.map((item: string) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>
              {item}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button className="icon-button" onClick={() => setDarkMode((value: boolean) => !value)} aria-label="Toggle color theme">
            {darkMode ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <a href="mailto:keyurganorkar@gmail.com" className="header-cta">Let&apos;s talk <ArrowUpRight size={16} /></a>
          <button className="menu-button" onClick={() => setMenuOpen((value: boolean) => !value)} aria-label="Toggle navigation menu" aria-expanded={menuOpen}>
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>

      <main>
        <section id="home" className="hero section-wrap">
          <div className="hero-gridline" aria-hidden="true" />
          <div className="hero-copy reveal-up">
            <p className="eyebrow"><span className="eyebrow-dot" /> Available for AI/ML opportunities</p>
            <h1>Turning data<br /><em>into direction.</em></h1>
            <p className="hero-intro">I&apos;m Keyur, a Computer Science graduate and PGCP-AI trainee building practical solutions across machine learning, data analytics, cybersecurity, and IoT.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">Explore my work <ArrowDownRight size={17} /></a>
              <a className="text-link" href="mailto:keyurganorkar@gmail.com">keyurganorkar@gmail.com <ArrowUpRight size={15} /></a>
            </div>
            <div className="hero-meta">
              <span><span className="meta-number">01</span> Machine learning</span>
              <span><span className="meta-number">02</span> Data analytics</span>
              <span><span className="meta-number">03</span> Cybersecurity</span>
            </div>
          </div>
          <div className="hero-visual reveal-in">
            <div className="portrait-frame">
              <div className="portrait-label portrait-label-top">PROFILE / 2026</div>
              <img src="/Professional_Outdoor_Suit_Portrait_(1)_(1).png" alt="Keyur Ganorkar in a navy suit" />
              <div className="portrait-caption"><span>Based in India</span><span className="caption-line" /><span>Open to remote</span></div>
            </div>
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />
            <div className="hero-note"><Sparkles size={15} /><span>Curious by nature.<br />Rigorous by practice.</span></div>
          </div>
          <a className="scroll-cue" href="#about"><span>Scroll to explore</span><ChevronDown size={16} /></a>
        </section>

        <section id="about" className="section-wrap section about-section">
          <SectionHeading number="01" label="About" title="A technical mind with a practical point of view." />
          <div className="about-grid">
            <div className="about-lead">
              <p className="large-copy">I enjoy the space where clean analysis meets useful outcomes.</p>
              <p>My work starts with understanding the problem, continues through careful data preparation and model evaluation, and ends with something people can actually use. Right now, I&apos;m deepening that practice through the PGCP-AI programme at C-DAC.</p>
              <p>Alongside machine learning and analytics, my background in cybersecurity and IoT helps me think about systems as a whole — not just the model in the middle.</p>
            </div>
            <div className="principles-card">
              <div className="card-kicker">What I bring</div>
              <div className="principle-list">
                <Principle number="01" title="Structured thinking" text="Break complex problems into clear, testable steps." />
                <Principle number="02" title="Honest analysis" text="Present patterns with context, not overconfident claims." />
                <Principle number="03" title="Responsible systems" text="Care about security, reliability, and the people using the result." />
              </div>
            </div>
          </div>
          <div className="stats-row">
            <Stat value="8.47" label="B.Tech CGPA / 10" />
            <Stat value="87.76%" label="Attrition model accuracy" />
            <Stat value="413505-001" label="Government design patent" />
            <Stat value="30%" label="Reported energy reduction" />
          </div>
        </section>

        <section id="work" className="section-wrap section work-section">
          <SectionHeading number="02" label="Selected work" title="Projects built to answer real questions." description="A focused collection of machine learning, analytics, security, and IoT work from my academic and project journey." />
          <div className="projects-grid">
            {projects.map((project: Project, index: number) => (
              <ProjectCard key={project.title} project={project} index={index} isOpen={activeProject === index} onToggle={() => setActiveProject(activeProject === index ? null : index)} />
            ))}
          </div>
        </section>

        <section id="skills" className="section-wrap section skills-section">
          <SectionHeading number="03" label="Toolkit" title="The tools behind the thinking." description="A growing technical toolkit grounded in fundamentals, experimentation, and a bias toward learning by building." />
          <div className="skills-grid">
            {skillGroups.map((group: SkillGroup) => <SkillCard key={group.label} group={group} />)}
          </div>
        </section>

        <section id="journey" className="section-wrap section journey-section">
          <div className="journey-grid">
            <div>
              <SectionHeading number="04" label="Journey" title="Learning in public, building in practice." />
              <p className="journey-intro">The next chapter is about turning a strong foundation into meaningful industry experience.</p>
              <div className="credential-stack">
                {credentials.map((credential: Credential) => {
                  const CredentialIcon: IconType = credential.icon;
                  return (
                    <div key={credential.title} className="journey-highlight">
                      <CredentialIcon size={18} />
                      <span>{credential.title}<br /><strong>{credential.issuer}</strong></span>
                      <em className="credential-period">{credential.period}</em>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="timeline-stack">
              <div className="timeline-label">Education</div>
              {education.map((item: TimelineItem) => <TimelineCard key={item.title} item={item} />)}
              <div className="timeline-label experience-label">Additional experience</div>
              {experience.map((item: TimelineItem) => <TimelineCard key={item.title} item={item} />)}
            </div>
          </div>
        </section>

        <section id="contact" className="section-wrap section contact-section">
          <div className="contact-panel">
            <div className="contact-copy">
              <p className="eyebrow"><span className="eyebrow-dot" /> Have a problem worth solving?</p>
              <h2>Let&apos;s build something <em>useful.</em></h2>
              <p>Whether it&apos;s a first AI/ML role, a data question, or a technical project, I&apos;d be glad to connect.</p>
            </div>
            <div className="contact-links">
              <a href="mailto:keyurganorkar@gmail.com" className="contact-link"><span><Mail size={18} /> Email me</span><ArrowUpRight size={18} /></a>
              <a href="tel:+917470311686" className="contact-link"><span><Phone size={18} /> Call me</span><ArrowUpRight size={18} /></a>
              <a href="https://github.com/Keyur-Ganorkar" target="_blank" rel="noreferrer" className="contact-link"><span><Github size={18} /> GitHub</span><ArrowUpRight size={18} /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <span>© 2026 Keyur Ganorkar</span>
        <span>Computer Science · AI/ML · Data Analytics</span>
        <a href="#home" aria-label="Back to top"><ChevronUp size={16} /> Back to top</a>
      </footer>
    </div>
  );
}

function SectionHeading({ number, label, title, description }: { number: string; label: string; title: string; description?: string }): ReactNode {
  return (
    <div className="section-heading">
      <div className="section-heading-top"><span className="section-number">{number}</span><span className="section-label">{label}</span></div>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function Principle({ number, title, text }: { number: string; title: string; text: string }): ReactNode {
  return <div className="principle"><span className="principle-number">{number}</span><div><h3>{title}</h3><p>{text}</p></div></div>;
}

function Stat({ value, label }: { value: string; label: string }): ReactNode {
  return <div className="stat"><strong>{value}</strong><span>{label}</span></div>;
}

function ProjectCard({ project, index, isOpen, onToggle }: { project: Project; index: number; isOpen: boolean; onToggle: () => void }): ReactNode {
  const ProjectIcon: IconType = project.icon;
  return (
    <article className={`project-card project-${(index % 3) + 1} ${isOpen ? 'project-open' : ''}`}>
      <div className="project-card-top"><span className="project-index">0{index + 1}</span><span className="project-category">{project.category}</span><ProjectIcon size={21} strokeWidth={1.7} /></div>
      <h3>{project.title}</h3>
      <p>{project.summary}</p>
      <div className="project-result"><Check size={14} /><span>{project.result}</span></div>
      <button className="project-expand" onClick={onToggle} aria-expanded={isOpen}>{isOpen ? 'Hide details' : 'View details'} {isOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}</button>
      <div className={`project-details ${isOpen ? 'details-visible' : ''}`}>
        <div className="tag-list">{project.tools.map((tool: string) => <span key={tool}>{tool}</span>)}</div>
      </div>
    </article>
  );
}

function SkillCard({ group }: { group: SkillGroup }): ReactNode {
  const SkillIcon: IconType = group.icon;
  return <article className="skill-card"><div className="skill-icon"><SkillIcon size={20} strokeWidth={1.7} /></div><div><h3>{group.label}</h3><div className="skill-tags">{group.items.map((item: string) => <span key={item}>{item}</span>)}</div></div></article>;
}

function TimelineCard({ item }: { item: TimelineItem }): ReactNode {
  const TimelineIcon: IconType = item.icon;
  return <article className="timeline-card"><div className="timeline-icon"><TimelineIcon size={17} /></div><div className="timeline-content"><div className="timeline-top"><h3>{item.title}</h3><span>{item.period}</span></div><p className="timeline-place">{item.place}</p><p>{item.detail}</p></div></article>;
}

export default App;

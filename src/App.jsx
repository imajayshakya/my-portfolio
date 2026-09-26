import React, { useState, useEffect, useRef } from 'react';
import { 
  Home, User, Briefcase, Mail, Github, Linkedin, 
  Database, Cloud, Terminal, ChevronRight, Sparkles, 
  Globe, Cpu, Zap, Layers, Code, Server, 
  Smartphone, Award, ExternalLink, Bot, Search, 
  FileJson, ShoppingCart, ArrowUpRight, Download,
  Layout, GitBranch, Shield, Activity, Mic, Video, FileText
} from 'lucide-react';

const App = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    const handleMouseMove = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveTab(id);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-zinc-100 font-sans selection:bg-indigo-500/30 overflow-x-hidden relative">
      
      {/* --- 3D PARTICLE NETWORK BACKGROUND --- */}
      <ParticleBackground />

      {/* --- AMBIENT GRADIENTS --- */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div 
          className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-indigo-600/10 rounded-full blur-[120px] transition-transform duration-1000"
          style={{ transform: `translate(${mousePos.x * 0.02}px, ${mousePos.y * 0.02}px)` }}
        />
        <div 
          className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-blue-600/10 rounded-full blur-[120px] transition-transform duration-1000"
          style={{ transform: `translate(${mousePos.x * -0.02}px, ${mousePos.y * -0.02}px)` }}
        />
      </div>

      {/* --- NAVIGATION DOCK --- */}
      <nav className={`fixed bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 p-2 rounded-full border transition-all duration-500 z-50 ${
        scrolled 
        ? "bg-black/60 backdrop-blur-xl border-white/10 shadow-2xl scale-100" 
        : "bg-white/5 backdrop-blur-lg border-white/5 scale-105"
      }`}>
        <NavItem icon={<Home size={18} />} active={activeTab === 'home'} onClick={() => scrollToSection('home')} label="Home" />
        <NavItem icon={<User size={18} />} active={activeTab === 'about'} onClick={() => scrollToSection('about')} label="About" />
        <NavItem icon={<Code size={18} />} active={activeTab === 'skills'} onClick={() => scrollToSection('skills')} label="Stack" />
        <NavItem icon={<Briefcase size={18} />} active={activeTab === 'work'} onClick={() => scrollToSection('work')} label="Work" />
        <NavItem icon={<Mail size={18} />} active={activeTab === 'contact'} onClick={() => scrollToSection('contact')} label="Contact" />
      </nav>

      <main className="max-w-7xl mx-auto px-6 pt-32 pb-48 relative z-10">
        
        {/* --- HERO SECTION --- */}
        <section id="home" className="min-h-[85vh] flex flex-col items-center justify-center text-center relative mb-20">
          
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-indigo-400 text-xs font-bold mb-8 animate-fade-in-up backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            Available for Senior Roles (Remote/Hybrid)
          </div>
          
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter mb-8 leading-[0.9] animate-fade-in-up delay-100">
            <span className="bg-gradient-to-b from-white via-white to-white/40 bg-clip-text text-transparent">AJAY SHAKYA</span>
          </h1>
          
          <div className="h-16 md:h-20 overflow-hidden mb-8 animate-fade-in-up delay-200">
             <div className="text-2xl md:text-4xl font-bold text-indigo-400/90 animate-slide-up">
                Senior Data Engineer
             </div>
          </div>
          
          <p className="text-zinc-400 text-lg md:text-2xl max-w-3xl leading-relaxed mb-12 animate-fade-in-up delay-300">
            Architecting <span className="text-white font-medium">Petabyte-Scale</span> Data Platforms & 
            <span className="text-white font-medium"> AI Solutions</span>. 
            <br className="hidden md:block"/>
            specializing in Azure, Databricks, and Distributed Systems.
          </p>
          
          <div className="flex flex-wrap justify-center gap-6 animate-fade-in-up delay-500">
             <button 
                onClick={() => scrollToSection('work')}
                className="group relative px-8 py-4 bg-white text-black font-bold rounded-2xl hover:bg-zinc-200 transition-all flex items-center gap-3 overflow-hidden"
             >
                <span className="relative z-10 flex items-center gap-2">View Architecture <ArrowUpRight size={20} /></span>
             </button>
             <a 
                href="/Ajay_AzureDE.pdf" 
                download="Ajay_Shakya_Resume.pdf"
                className="px-8 py-4 bg-white/5 text-white font-bold rounded-2xl border border-white/10 hover:bg-white/10 transition-all flex items-center gap-3 backdrop-blur-md cursor-pointer"
             >
                <Download size={20} /> Download Resume
             </a>
          </div>

          {/* Metrics Teaser */}
          <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 w-full max-w-4xl border-t border-white/5 pt-8 animate-fade-in-up delay-700">
             <MetricItem value="5.5+" label="Years Experience" />
             <MetricItem value="200+" label="Pipelines Built" />
             <MetricItem value="TB+" label="Data Processed" />
             <MetricItem value="High" label="Business Impact" />
          </div>
        </section>

        {/* --- ABOUT / SUMMARY --- */}
        <section id="about" className="mb-32">
           <SectionHeader title="About Me" subtitle="Engineering at Scale" />
           <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="text-lg text-zinc-400 leading-relaxed space-y-6">
                 <p>
                    I am a <strong className="text-white">Senior Data Engineer</strong> with over 5.5 years of experience building resilient data infrastructure for enterprise-grade applications. My expertise lies in designing <strong className="text-white">ETL/ELT frameworks</strong> that handle high-velocity data ingestion and transformation.
                 </p>
                 <p>
                    I have orchestrated over <strong className="text-white">200+ pipelines</strong> handling both batch and real-time streaming data from diverse sources like <strong className="text-white">SAP (HANA, H4P, B4P), SFTP, and REST APIs</strong>. My focus is on building fault-tolerant systems that optimize cloud costs while ensuring data integrity.
                 </p>
                 <div className="flex flex-wrap gap-3 pt-4">
                    <Tag text="Ownership Mindset" />
                    <Tag text="System Design" />
                    <Tag text="Cost Optimization" />
                    <Tag text="Remote Native" />
                 </div>
              </div>
              <div className="relative group">
                 <div className="absolute inset-0 bg-indigo-500/20 rounded-3xl blur-2xl group-hover:bg-indigo-500/30 transition-all duration-700"></div>
                 <div className="relative bg-zinc-900/50 border border-white/10 p-8 rounded-3xl backdrop-blur-xl">
                    <h3 className="text-white font-bold text-xl mb-6">Core Competencies</h3>
                    <div className="space-y-4">
                       <SkillBar name="Data Architecture (Azure/Databricks)" level={95} />
                       <SkillBar name="Distributed Computing (Spark)" level={90} />
                       <SkillBar name="Backend Engineering (Python/API)" level={85} />
                       <SkillBar name="DevOps & CI/CD" level={80} />
                    </div>
                 </div>
              </div>
           </div>
        </section>

        {/* --- TECHNICAL ARSENAL (Interactive) --- */}
        <section id="skills" className="mb-32">
          <SectionHeader title="Technical Arsenal" subtitle="Production-Grade Stack" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
             <TechCard 
               icon={<Database className="text-blue-400" />}
               title="Data Engineering"
               skills={['PySpark', 'Databricks', 'Delta Lake', 'Unity Catalog', 'DBT', 'Kafka', 'Airflow']}
             />
             <TechCard 
               icon={<Cloud className="text-cyan-400" />}
               title="Cloud Infrastructure"
               skills={['Azure ADF', 'Synapse', 'ADLS Gen2', 'Azure Functions', 'Fabric', 'AWS S3']}
             />
             <TechCard 
               icon={<Code className="text-yellow-400" />}
               title="Backend & Code"
               skills={['Python', 'SQL (T-SQL)', 'FastAPI', 'Flask', 'Pandas', 'REST APIs']}
             />
             <TechCard 
               icon={<Layers className="text-purple-400" />}
               title="DevOps & AI"
               skills={['Azure DevOps', 'Docker', 'CI/CD', 'Git', 'Azure AI Services', 'Document Intelligence']}
             />
          </div>
        </section>

        {/* --- EXPERIENCE TIMELINE --- */}
        <section className="mb-32">
          <SectionHeader title="Career Trajectory" subtitle="Professional Evolution" />
          
          <div className="relative border-l border-white/10 ml-4 md:ml-6 space-y-12">
             <ExperienceNode 
                company="TD Bank"
                role="Senior Data Engineer"
                period="Jul 2026 - Present"
                location="Bengaluru, India"
                description={[
                   "Details to follow — role in progress."
                ]}
                active
             />
             <ExperienceNode 
                company="Lagozon Technologies (EssilorLuxottica — Payroll)"
                role="Senior Consultant Data Engineer"
                period="Sep 2025 - Jul 2026"
                location="Bengaluru, India"
                description={[
                   "Orchestrated 200+ batch & streaming pipelines handling daily, weekly, and monthly frequencies.",
                   "Engineered fault-tolerant ingestion logic: Pipelines trigger 3x/day with intelligent watermark checks, ensuring data is loaded only once upon arrival and skipping redundant runs.",
                   "Integrated diverse enterprise sources including SAP (H4P, HANA, B4P, LUP systems), SFTP Servers, SQL Server, and REST APIs.",
                   "Developed scalable AI solutions transforming business problems into insights using Azure AI."
                ]}
             />
             <ExperienceNode 
                company="Lagozon Technologies"
                role="Consultant Data Engineer"
                period="Mar 2024 - Sep 2025"
                location="Bengaluru, India"
                description={[
                   "Designed Silver Layer architecture in Unity Catalog for Data Governance.",
                   "Optimized PySpark scripts for AI model development, reducing processing time by 30%.",
                   "Bypassed 40MB file limits in Azure Document Translator to handle 500MB+ files."
                ]}
             />
             <ExperienceNode 
                company="GlobalLogic"
                role="Software Engineer"
                period="Jan 2023 - Feb 2024"
                location="Noida, India"
                description={[
                   "Executed seamless on-premises to Azure cloud migration for a major client.",
                   "Created incremental data ingestion pipelines ensuring 99.9% data availability.",
                   "Awarded 'Ace of the Month' for exceptional delivery performance."
                ]}
             />
              <ExperienceNode 
                company="GlobalLogic"
                role="Associate Software Engineer"
                period="Sep 2021 - Dec 2022"
                location="Noida, India"
                description={[
                   "Transformed legacy Pandas scripts into high-performance distributed PySpark applications."
                ]}
             />
          </div>
        </section>

        {/* --- FEATURED PROJECTS (Detailed) --- */}
        <section id="work" className="mb-32">
           <SectionHeader title="Featured Projects" subtitle="Solving Complex Problems" />
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              <ProjectCard 
                 title="Polyglot AI Translator Platform"
                 category="GenAI & Azure Services"
                 tags={['Azure Doc Intelligence', 'Databricks', 'Azure Translator', 'Python']}
                 metrics={['Multi-Format Support', 'Audio/Video/Doc', 'Workflow Automation']}
                 description="Developed an AI-powered web app capable of translating multi-format documents (PDF, Docx, Excel, XML) and Audio/Video media into multiple languages. Orchestrated the entire translation pipeline using Databricks Workflows and Azure AI Services."
                 link="#"
                 extraIcons={[<FileText size={14}/>, <Mic size={14}/>, <Video size={14}/>]}
              />

              <ProjectCard 
                 title="Fault-Tolerant Ingestion Framework"
                 category="Data Engineering at Scale"
                 tags={['PySpark', 'Watermarking', 'Fault Tolerance', 'SAP Integration']}
                 metrics={['200+ Pipelines', 'Zero Duplication', '3x Daily Trigger']}
                 description="Architected a robust watermark-based ingestion system handling batch/streaming data from SAP & APIs. Implemented intelligent skipping logic to ensure data consistency across multi-trigger (3x daily) schedules."
                 link="#"
              />

              <ProjectCard 
                 title="Semantic Search Engine API"
                 category="AI & Backend Architecture"
                 tags={['FastAPI', 'Qdrant', 'PostgreSQL', 'Docker']}
                 metrics={['<100ms Latency', 'Vector Search', 'Scalable']}
                 description="Built a production-ready backend for AI tool discovery. Implemented vector-based semantic search using Qdrant and OpenAI embeddings to enable context-aware query resolution beyond keyword matching."
                 link="https://github.com/imajayshakya/Semantic_Search"
              />

              <ProjectCard 
                 title="Deals & Coupons — Affiliate Automation Engine"
                 category="Automation & E-commerce"
                 tags={['Redis', 'PostgreSQL', 'Telegram API', 'Facebook Graph API', 'Amazon Creator API']}
                 metrics={['24/7 on Raspberry Pi', 'Multi-Platform Publishing', 'Zero Manual Steps']}
                 description="Built a headless deal-scraping and publishing engine that listens to major e-commerce Telegram channels, scrapes and normalizes product data, converts links into affiliate links, generates branded Deal Cards, and auto-publishes to Telegram, Instagram, and Facebook — running continuously on a Raspberry Pi."
                 link="#"
                 extraIcons={[<ShoppingCart size={14}/>]}
              />

              <ProjectCard 
                 title="Gemini AI Conversational Agent"
                 category="Generative AI"
                 tags={['Flask', 'Gemini API', 'Async JS']}
                 metrics={['Real-time', 'Low Latency', 'Context Aware']}
                 description="Developed a robust, self-hosted conversational AI agent utilizing Google's Gemini API. Features a Python/Flask backend with asynchronous frontend integration for seamless user experience."
                 link="https://github.com/imajayshakya/gemini_clone"
              />
              
              <ProjectCard 
                 title="Face Recognition Attendance"
                 category="College Project • IoT / CV"
                 tags={['OpenCV', 'Python', 'Raspberry Pi']}
                 metrics={['Edge Computing', '95% Accuracy']}
                 description="Designed a biometric attendance system POC using Computer Vision. Integrated OpenCV with Raspberry Pi for real-time edge processing and automated logging."
                 link="https://github.com/imajayshakya/Real-time-face-recognition-Attendance-Project"
              />

           </div>
        </section>

        {/* --- CONTACT --- */}
        <section id="contact" className="max-w-3xl mx-auto">
           <div className="bg-zinc-900/50 border border-white/10 rounded-3xl p-8 md:p-12 text-center backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-gradient-to-br from-indigo-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
              
              <h2 className="text-4xl font-bold mb-6">Ready to Scale Your Data?</h2>
              <p className="text-zinc-400 mb-8 text-lg">
                 I am currently open to <strong className="text-white">Senior Data Engineer</strong> roles (Remote/Hybrid). 
                 Let's discuss how I can bring architectural efficiency to your team.
              </p>
              
              <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
                 <a href="mailto:imajayshakya@gmail.com" className="px-8 py-4 bg-white text-black font-bold rounded-2xl hover:bg-zinc-200 transition-colors w-full md:w-auto flex items-center justify-center gap-2">
                    <Mail size={20} /> imajayshakya@gmail.com
                 </a>
                 <div className="flex gap-4">
                    <SocialButton icon={<Github size={24} />} href="https://github.com/imajayshakya" />
                    <SocialButton icon={<Linkedin size={24} />} href="https://linkedin.com/in/imajayshakya" />
                 </div>
              </div>
           </div>
        </section>

        <footer className="mt-32 border-t border-white/5 pt-8 text-center text-zinc-600 text-sm">
           <p>© 2026 Ajay Shakya.</p>
        </footer>

      </main>

      {/* Global Styles for Animations */}
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideUp {
          0% { transform: translateY(100%); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
        .animate-fade-in-up { animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; opacity: 0; }
        .animate-slide-up { animation: slideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
        .delay-500 { animation-delay: 0.5s; }
        .delay-700 { animation-delay: 0.7s; }
        
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { bg: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #333; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #555; }
      `}</style>
    </div>
  );
};

// --- SUB-COMPONENTS ---

const SectionHeader = ({ title, subtitle }) => (
  <div className="mb-16">
    <div className="flex items-center gap-2 mb-2 text-indigo-400 font-bold uppercase tracking-widest text-xs">
       <span className="w-8 h-[2px] bg-indigo-500"></span>
       {subtitle}
    </div>
    <h2 className="text-4xl md:text-5xl font-bold text-white">{title}</h2>
  </div>
);

const NavItem = ({ icon, active, onClick, label }) => (
  <button onClick={onClick} className={`p-3 rounded-full transition-all duration-300 group relative ${active ? "text-white bg-white/10" : "text-zinc-500 hover:text-white"}`}>
    {icon}
    {active && <span className="hidden md:inline-block ml-2 text-xs font-bold uppercase tracking-wider">{label}</span>}
    {!active && <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-zinc-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">{label}</span>}
  </button>
);

const MetricItem = ({ value, label }) => (
  <div className="text-center">
    <div className="text-4xl font-bold text-white mb-1">{value}</div>
    <div className="text-zinc-500 text-xs font-bold uppercase tracking-widest">{label}</div>
  </div>
);

const Tag = ({ text }) => (
  <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-medium text-zinc-300">
    {text}
  </span>
);

const SkillBar = ({ name, level }) => (
  <div>
    <div className="flex justify-between mb-1">
      <span className="text-sm font-medium text-zinc-300">{name}</span>
      <span className="text-xs text-zinc-500">{level}%</span>
    </div>
    <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
      <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${level}%` }}></div>
    </div>
  </div>
);

const TechCard = ({ icon, title, skills }) => (
  <div className="bg-zinc-900/30 border border-white/5 p-6 rounded-3xl hover:bg-zinc-900/50 hover:border-indigo-500/30 transition-all duration-300 group">
    <div className="mb-4 p-3 bg-white/5 rounded-2xl w-fit group-hover:scale-110 transition-transform">
      {React.cloneElement(icon, { size: 28 })}
    </div>
    <h4 className="text-lg font-bold text-white mb-4">{title}</h4>
    <div className="flex flex-wrap gap-2">
      {skills.map((s, i) => (
        <span key={i} className="px-2 py-1 bg-black/40 border border-white/5 rounded text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
          {s}
        </span>
      ))}
    </div>
  </div>
);

const ExperienceNode = ({ company, role, period, location, description, active }) => (
  <div className="relative pl-8 md:pl-12 group">
    <div className={`absolute -left-[5px] top-2 w-3 h-3 rounded-full border-2 ${active ? "bg-indigo-500 border-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.5)]" : "bg-black border-zinc-700 group-hover:border-white transition-colors"}`}></div>
    
    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
      <h4 className="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors">{role}</h4>
      <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest bg-white/5 px-2 py-1 rounded">{period}</span>
    </div>
    
    <div className="text-zinc-400 text-sm font-medium mb-4 flex items-center gap-2">
      <Briefcase size={14} /> {company} <span className="w-1 h-1 rounded-full bg-zinc-600"></span> {location}
    </div>
    
    <ul className="space-y-2">
      {description.map((item, i) => (
        <li key={i} className="text-zinc-400 text-sm leading-relaxed flex gap-2">
          <span className="text-indigo-500 mt-1.5">•</span>
          {item}
        </li>
      ))}
    </ul>
  </div>
);

const ProjectCard = ({ title, category, tags, description, link, metrics, extraIcons }) => (
  <div className="flex flex-col bg-zinc-900/20 border border-white/5 rounded-[2rem] p-8 hover:border-white/10 transition-all group relative overflow-hidden">
    <div className="absolute top-0 right-0 p-24 bg-indigo-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-indigo-500/10 transition-all"></div>
    
    <div className="relative z-10">
      <div className="flex justify-between items-start mb-4">
        <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest border border-indigo-500/20 px-2 py-1 rounded bg-indigo-500/10">{category}</span>
        <div className="flex gap-3">
          {extraIcons && extraIcons.map((icon, i) => (
             <span key={i} className="text-zinc-500 hover:text-white transition-colors">{icon}</span>
          ))}
          {link !== '#' && (
            <a href={link} target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-white transition-colors">
              <ExternalLink size={20} />
            </a>
          )}
        </div>
      </div>
      
      <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-indigo-300 transition-colors">{title}</h3>
      <p className="text-zinc-400 text-sm leading-relaxed mb-6">{description}</p>
      
      {/* Metrics Grid */}
      <div className="grid grid-cols-3 gap-2 mb-6">
        {metrics && metrics.map((m, i) => (
          <div key={i} className="bg-black/40 p-2 rounded-lg text-center border border-white/5">
             <div className="text-[10px] text-zinc-300 font-bold">{m}</div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2 mt-auto">
        {tags.map((t, i) => (
          <span key={i} className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider bg-white/5 px-2 py-1 rounded">
            {t}
          </span>
        ))}
      </div>
    </div>
  </div>
);

const SocialButton = ({ icon, href }) => (
  <a href={href} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 hover:scale-110 transition-all">
    {icon}
  </a>
);

// --- CANVAS PARTICLE BACKGROUND ---
const ParticleBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);
    resize();

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.2; // Slow velocity
        this.vy = (Math.random() - 0.5) * 0.2;
        this.size = Math.random() * 2;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
      }
      draw() {
        ctx.fillStyle = 'rgba(100, 116, 139, 0.2)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const init = () => {
      particles = [];
      for (let i = 0; i < 80; i++) particles.push(new Particle());
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p, index) => {
        p.update();
        p.draw();
        // Draw connections
        for (let j = index; j < particles.length; j++) {
          const dx = particles[j].x - p.x;
          const dy = particles[j].y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            ctx.strokeStyle = `rgba(99, 102, 241, ${0.1 - dist/1500})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      });
      animationFrameId = requestAnimationFrame(animate);
    };

    init();
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 z-0 opacity-40 pointer-events-none" />;
};

export default App;

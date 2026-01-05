
import React, { useState, useMemo } from 'react';
import { ViewType } from '../App';

type ProjectType = 'Real-Time' | 'Final Year' | 'Mini';
type DomainType = 'Web Development' | 'Mobile Apps' | 'AI / ML' | 'Data Science' | 'IoT' | 'Cloud' | 'Cyber Security';
type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

interface Project {
  title: string;
  domain: DomainType;
  type: ProjectType;
  difficulty: Difficulty;
  description: string;
  technologies: string[];
  price?: string;
  demoUrl?: string; // YouTube Video ID
}

const DOMAINS: DomainType[] = ['Web Development', 'Mobile Apps', 'AI / ML', 'Data Science', 'IoT', 'Cloud', 'Cyber Security'];

// Helper to get Simple Icons slug from technology name
const getTechSlug = (tech: string): string => {
  const name = tech.toLowerCase().trim();
  const map: Record<string, string> = {
    'node.js': 'nodedotjs',
    'next.js': 'nextdotjs',
    'nextjs': 'nextdotjs',
    'aws': 'amazonaws',
    'aws sqs': 'amazonaws',
    'gcp': 'googlecloud',
    'stripe connect': 'stripe',
    'c++': 'cplusplus',
    'c#': 'csharp',
    'spring boot': 'springboot',
    'tailwind': 'tailwindcss',
    'google maps sdk': 'googlemaps',
    'google maps': 'googlemaps',
    'linux kernel': 'linux',
    'envoy': 'envoyproxy',
    'oidc': 'openidconnect',
    'azure': 'microsoftazure',
    'kafka': 'apachekafka',
    'react': 'react',
    'typescript': 'typescript',
    'postgresql': 'postgresql',
    'mysql': 'mysql',
    'mongodb': 'mongodb',
    'redis': 'redis',
    'docker': 'docker',
    'kubernetes': 'kubernetes',
    'python': 'python',
    'tensorflow': 'tensorflow',
    'pytorch': 'pytorch',
    'opencv': 'opencv',
    'rust': 'rust',
    'go': 'go',
    'flutter': 'flutter',
    'dart': 'dart',
    'prisma': 'prisma',
    'unity': 'unity',
    'java': 'java',
    'fastapi': 'fastapi',
    'appwrite': 'appwrite',
    'firebase': 'firebase'
  };
  return map[name] || name.replace(/\s+/g, '');
};

const getPlaceholder = (domain: string) => {
  const map: Record<string, string> = {
    'Web Development': 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800',
    'Mobile Apps': 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800',
    'AI / ML': 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800',
    'Data Science': 'https://images.unsplash.com/photo-1551288049-bbbda53666cf?auto=format&fit=crop&q=80&w=800',
    'IoT': 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800',
    'Cloud': 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800',
    'Cyber Security': 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800',
  };
  return map[domain] || map['Web Development'];
};

const generateProjectLibrary = (): Project[] => {
  const baseProjects: Project[] = [
    { 
      title: "Enterprise Resource Planning (ERP) System v5.0", 
      domain: "Web Development", 
      type: "Real-Time", 
      difficulty: "Advanced",
      description: "A comprehensive cloud-based ERP solution designed for manufacturing giants. Features include automated supply chain management, real-time financial auditing, and predictive inventory scaling.",
      technologies: ["React", "Node.js", "PostgreSQL", "AWS SQS", "Redis"],
      price: "$4,999",
      demoUrl: "dQw4w9WgXcQ" 
    },
    { 
      title: "Multi-Vendor B2B E-Commerce Marketplace", 
      domain: "Web Development", 
      type: "Real-Time", 
      difficulty: "Advanced",
      description: "Scalable marketplace architecture supporting thousands of concurrent vendors. Includes sophisticated tax calculation engines, multi-currency support, and vendor analytics dashboards.",
      technologies: ["Next.js", "Go", "MongoDB", "Kubernetes", "Stripe Connect"],
      price: "$2,450",
      demoUrl: "dQw4w9WgXcQ"
    },
    { 
      title: "Neural Network based Financial Sentiment Engine", 
      domain: "AI / ML", 
      type: "Real-Time", 
      difficulty: "Advanced",
      description: "Proprietary AI engine that analyzes global financial news and social media in real-time to predict market volatility with 89% accuracy.",
      technologies: ["Python", "TensorFlow", "Kafka", "Elasticsearch", "React"],
      price: "$1,800/mo",
      demoUrl: "dQw4w9WgXcQ"
    },
    { 
      title: "Autonomous Drone Navigation System", 
      domain: "AI / ML", 
      type: "Real-Time", 
      difficulty: "Advanced",
      description: "Computer vision and SLAM based navigation system for autonomous inventory drones in large-scale warehouses.",
      technologies: ["C++", "ROS", "OpenCV", "NVIDIA Jetson", "PyTorch"],
      price: "$8,500",
      demoUrl: "dQw4w9WgXcQ"
    },
    { 
      title: "Global Logistics Tracker v2", 
      domain: "Mobile Apps", 
      type: "Real-Time", 
      difficulty: "Advanced",
      description: "Mission-critical mobile application for fleet management. Provides real-time GPS tracking, driver behavioral analysis, and automated route optimization.",
      technologies: ["Flutter", "Dart", "Google Maps SDK", "Firebase", "Node.js"],
      price: "$1,200",
      demoUrl: "dQw4w9WgXcQ"
    },
    { 
      title: "Zero-Trust Network Access (ZTNA) Controller", 
      domain: "Cyber Security", 
      type: "Real-Time", 
      difficulty: "Advanced",
      description: "Modern security perimeter that replaces traditional VPNs. Implements identity-based access control and micro-segmentation for hybrid cloud environments.",
      technologies: ["Rust", "Envoy", "OIDC", "Linux Kernel", "Docker"],
      price: "$3,200",
      demoUrl: "dQw4w9WgXcQ"
    }
  ];

  const techSubsets = [
    ["React", "Node.js", "Firebase", "Stripe"],
    ["Flutter", "Dart", "Google Maps", "Appwrite"],
    ["Python", "FastAPI", "TensorFlow", "PostgreSQL"],
    ["Next.js", "TypeScript", "Tailwind", "Prisma"],
    ["Java", "Spring Boot", "MySQL", "AWS"],
    ["C#", "Unity", "Photon", "Azure"],
    ["Go", "Gin", "Redis", "Docker"]
  ];

  const additionalProjects: Project[] = [];
  
  for (let i = 1; i <= 150; i++) {
    const domain = DOMAINS[i % DOMAINS.length];
    const type = (['Real-Time', 'Final Year', 'Mini'] as ProjectType[])[i % 3];
    const difficulty = (['Beginner', 'Intermediate', 'Advanced'] as Difficulty[])[i % 3];
    const techs = techSubsets[i % techSubsets.length];
    
    additionalProjects.push({
      title: `${domain} Optimization Suite #${i + 100}`,
      domain,
      type,
      difficulty,
      description: `A highly modular and efficient ${domain.toLowerCase()} solution. This project implements advanced patterns for state management, secure data transmission, and cloud scaling. Designed to be industry-ready with extensive documentation and unit testing.`,
      technologies: techs,
      price: i % 2 === 0 ? `$${(Math.random() * 1500 + 400).toFixed(0)}` : undefined,
      demoUrl: "dQw4w9WgXcQ"
    });
  }

  return [...baseProjects, ...additionalProjects];
};

const projectLibrary = generateProjectLibrary();

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onPurchase: (projectTitle: string) => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, onPurchase }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center px-4 md:px-6">
      <div 
        className="absolute inset-0 bg-slate-900/80 backdrop-blur-xl animate-fadeIn" 
        onClick={onClose} 
      />
      
      <div className="relative bg-white w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-[2rem] md:rounded-[3rem] shadow-2xl animate-scaleUp overflow-x-hidden flex flex-col">
        {/* Header/Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-30 w-10 h-10 md:w-12 md:h-12 bg-white/90 backdrop-blur-sm hover:bg-white rounded-full flex items-center justify-center transition-all group shadow-lg"
        >
          <svg className="w-5 h-5 md:w-6 md:h-6 text-slate-900 group-hover:rotate-90 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="flex flex-col md:flex-row min-h-full">
          {/* Left: Project Header & Context or Video Player */}
          <div className={`md:w-5/12 bg-slate-50 p-8 md:p-12 flex flex-col justify-between border-r border-slate-100 transition-all duration-500 ${isPlaying ? 'md:hidden' : ''}`}>
            <div>
              <span className="inline-block py-1.5 px-4 md:px-6 rounded-full bg-blue-100 text-blue-700 text-[9px] md:text-[10px] font-bold uppercase tracking-widest mb-6 md:mb-10 shadow-sm">
                {project.domain}
              </span>
              <h2 className="text-2xl md:text-4xl font-sora font-extrabold text-slate-900 leading-tight tracking-tighter mb-4 md:mb-6">
                {project.title}
              </h2>
              <div className="flex items-center gap-3 mb-8 md:mb-12">
                <div className={`w-2.5 h-2.5 md:w-3 md:h-3 rounded-full ${project.difficulty === 'Advanced' ? 'bg-rose-500' : project.difficulty === 'Intermediate' ? 'bg-amber-500' : 'bg-emerald-500'}`} />
                <span className="text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-widest">{project.difficulty} Engineering Level</span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-5 md:p-6 bg-white rounded-2xl md:rounded-3xl border border-slate-100 shadow-sm">
                <p className="text-[9px] md:text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Commercial License</p>
                <p className="text-2xl md:text-3xl font-sora font-extrabold text-slate-900">
                  {project.price ? project.price : <span className="text-emerald-600">Standard License</span>}
                </p>
              </div>
              <p className="text-[10px] md:text-xs text-slate-400 font-medium px-2 md:px-4 leading-relaxed italic">
                Strategic engineering assets including production source code and architecture manifests.
              </p>
            </div>
          </div>

          {/* Right: Technical Details & Player */}
          <div className={`transition-all duration-500 bg-white ${isPlaying ? 'w-full' : 'md:w-7/12'} p-8 md:p-16 flex flex-col`}>
            {isPlaying && project.demoUrl ? (
              <div className="flex-grow flex flex-col h-full min-h-[400px]">
                <div className="mb-6 flex items-center justify-between">
                  <h3 className="text-xl font-bold text-slate-900 line-clamp-1">Demo: {project.title}</h3>
                  <button 
                    onClick={() => setIsPlaying(false)}
                    className="text-blue-600 font-bold text-sm uppercase tracking-widest flex items-center gap-2 hover:gap-3 transition-all"
                  >
                    <svg className="w-4 h-4 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                    Close Demo
                  </button>
                </div>
                <div className="relative flex-grow bg-slate-900 rounded-3xl overflow-hidden shadow-2xl">
                  <iframe 
                    className="absolute inset-0 w-full h-full"
                    src={`https://www.youtube.com/embed/${project.demoUrl}?autoplay=1&rel=0&showinfo=0`}
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            ) : (
              <>
                <h4 className="text-[9px] md:text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em] mb-4 md:mb-6">System Specification</h4>
                <p className="text-base md:text-lg text-slate-600 leading-relaxed mb-8 md:mb-12 font-medium">
                  {project.description}
                </p>

                <h4 className="text-[9px] md:text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em] mb-4 md:mb-6">Technology Stack</h4>
                <div className="flex flex-wrap gap-2 md:gap-3 mb-6">
                  {project.technologies.map((tech, i) => (
                    <span key={i} className="px-3 py-1.5 md:px-5 md:py-2.5 bg-slate-50 text-slate-700 rounded-lg md:rounded-xl text-[10px] md:text-xs font-bold border border-slate-100">
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Tech Logos Area */}
                <div className="flex flex-wrap gap-6 mb-10 md:mb-16 items-center p-6 bg-slate-50/50 rounded-2xl border border-slate-100/50">
                  {project.technologies.map((tech, i) => {
                    const slug = getTechSlug(tech);
                    return (
                      <div key={i} className="group/icon relative" title={tech}>
                        <img 
                          src={`https://cdn.simpleicons.org/${slug}`} 
                          alt={tech}
                          className="w-6 h-6 md:w-8 md:h-8 object-contain opacity-40 group-hover/icon:opacity-100 transition-opacity grayscale group-hover/icon:grayscale-0"
                          onError={(e) => (e.currentTarget.style.display = 'none')}
                        />
                      </div>
                    );
                  })}
                </div>

                <div className="mt-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button 
                    onClick={() => onPurchase(project.title)}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 md:py-5 rounded-xl md:rounded-2xl transition-all shadow-xl shadow-blue-100 active:scale-95 text-xs md:text-sm uppercase tracking-widest"
                  >
                    Purchase Full License
                  </button>
                  {project.demoUrl && (
                    <button 
                      onClick={() => setIsPlaying(true)}
                      className="bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 md:py-5 rounded-xl md:rounded-2xl transition-all shadow-xl text-center active:scale-95 text-xs md:text-sm flex items-center justify-center gap-2 uppercase tracking-widest group"
                    >
                      <svg className="w-5 h-5 fill-current group-hover:scale-110 transition-transform" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                      Watch Demo
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

interface ProjectsViewProps {
  onNavigate: (view: ViewType, sectionId?: string, prefill?: string) => void;
}

const ProjectsView: React.FC<ProjectsViewProps> = ({ onNavigate }) => {
  const [activeDomain, setActiveDomain] = useState<DomainType | 'All'>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = useMemo(() => {
    return projectLibrary.filter(project => {
      const matchesDomain = activeDomain === 'All' || project.domain === activeDomain;
      const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesDomain && matchesSearch;
    });
  }, [activeDomain, searchTerm]);

  return (
    <div className="animate-fadeIn">
      {/* Detail Modal */}
      <ProjectModal 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
        onPurchase={(title) => {
          setSelectedProject(null);
          onNavigate('contact', undefined, title);
        }}
      />

      <div className="mb-20 text-center max-w-4xl mx-auto">
        <span className="inline-block py-1.5 px-4 rounded-full bg-blue-50 text-blue-600 text-[10px] font-bold uppercase tracking-[0.3em] mb-6 shadow-sm border border-blue-100">Project Ecosystem</span>
        <h1 className="text-5xl md:text-7xl font-sora font-extrabold mb-8 text-slate-900 tracking-tighter">
          The Build Library.
        </h1>
        <p className="text-slate-500 text-lg md:text-xl font-medium leading-relaxed max-w-2xl mx-auto">
          Access our massive repository of {projectLibrary.length}+ industry-grade architectures and high-performance software systems.
        </p>
      </div>

      <div className="bg-slate-50 border border-slate-100 p-6 md:p-10 rounded-[2rem] md:rounded-[4rem] mb-20 flex flex-col gap-8 shadow-sm">
        <div className="relative flex-grow">
          <input 
            type="text" 
            placeholder="Search from 150+ specialized software builds..."
            className="w-full bg-white border border-slate-200 rounded-2xl md:rounded-[2rem] px-14 py-4 md:py-5 text-slate-900 focus:outline-none focus:border-blue-500 transition-all font-medium text-base md:text-lg shadow-inner"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <svg className="w-5 h-5 md:w-6 md:h-6 absolute left-5 top-4 md:top-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
        </div>

        <div className="flex flex-wrap justify-center gap-2 md:gap-3">
          {['All', ...DOMAINS].map(domain => (
            <button 
              key={domain}
              onClick={() => setActiveDomain(domain as any)}
              className={`px-4 py-2.5 md:px-6 md:py-3.5 rounded-xl md:rounded-2xl text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-300 ${activeDomain === domain ? 'bg-blue-600 text-white shadow-xl shadow-blue-200 scale-105' : 'bg-white text-slate-500 border border-slate-200 hover:bg-slate-50 hover:border-slate-300'}`}
            >
              {domain}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
        {filteredProjects.map((project, idx) => (
          <div 
            key={idx} 
            onClick={() => setSelectedProject(project)}
            className="group bg-white border border-slate-100 rounded-[2.5rem] md:rounded-[3rem] transition-all duration-500 overflow-hidden flex flex-col shadow-sm hover:shadow-[0_25px_60px_-15px_rgba(37,99,235,0.2)] hover:scale-[1.02] hover:border-blue-400 cursor-pointer"
          >
            <div className="h-48 md:h-56 overflow-hidden relative">
              <img 
                src={getPlaceholder(project.domain)} 
                alt={project.title} 
                loading="lazy"
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000 grayscale group-hover:grayscale-0"
              />
              <div className="absolute top-6 left-6 md:top-8 md:left-8 z-10">
                <span className="bg-white/95 backdrop-blur-md text-[8px] md:text-[9px] font-bold uppercase tracking-widest px-4 py-2 md:px-5 md:py-2.5 rounded-full border border-slate-200 shadow-sm text-blue-600">
                  {project.domain}
                </span>
              </div>
              <div className="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/5 transition-colors duration-500 flex items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 bg-white text-slate-900 px-5 py-2.5 md:px-6 md:py-3 rounded-full text-[9px] md:text-[10px] font-bold uppercase tracking-widest transition-all duration-500 translate-y-4 group-hover:translate-y-0 shadow-2xl">
                  Inspect Specification
                </span>
              </div>
            </div>

            <div className="p-8 md:p-12 flex-grow flex flex-col">
              <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-4 line-clamp-2 h-14 md:h-16 leading-tight tracking-tight group-hover:text-blue-600 transition-colors">
                {project.title}
              </h3>
              
              {/* Project Excerpt */}
              <p className="text-slate-500 text-sm line-clamp-2 mb-8 font-medium leading-relaxed">
                {project.description}
              </p>

              <div className="flex justify-between items-center pt-6 md:pt-8 border-t border-slate-100 mt-auto">
                <div className="flex items-center gap-2 md:gap-2.5">
                  <div className={`w-2 md:w-2.5 h-2 md:h-2.5 rounded-full shadow-sm ${project.difficulty === 'Advanced' ? 'bg-rose-500' : project.difficulty === 'Intermediate' ? 'bg-amber-500' : 'bg-emerald-500'}`} />
                  <span className="text-[8px] md:text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em]">{project.difficulty}</span>
                </div>
                <div className="text-blue-600 text-[8px] md:text-[10px] font-extrabold uppercase tracking-widest bg-blue-50 px-2.5 py-1.5 md:px-3 md:py-1.5 rounded-lg">
                  {project.price ? 'Commercial' : 'Enterprise'}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-40 bg-slate-50 rounded-[4rem] border border-dashed border-slate-300">
          <div className="text-6xl mb-6">🔎</div>
          <p className="text-slate-400 font-bold uppercase tracking-[0.3em]">No matching builds in archive.</p>
        </div>
      )}
    </div>
  );
};

export default ProjectsView;

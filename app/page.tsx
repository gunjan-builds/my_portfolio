"use client";

import React, { useState } from "react";
import { 
  Github, 
  Linkedin, 
  Mail, 
  MapPin, 
  Award, 
  BookOpen, 
  Code, 
  ExternalLink, 
  Cpu, 
  Calendar, 
  FileText, 
  Menu, 
  X, 
  Compass, 
  CheckCircle2, 
  User, 
  ChevronRight, 
  Layers,
  Sparkles,
  Search,
  Maximize2
} from "lucide-react";

// Types
interface Project {
  id: number;
  title: string;
  badge?: string;
  hook: string;
  context: string;
  tech: string[];
  images: string[];
  docLink?: string;
}

interface Cert {
  name: string;
  file: string;
  type: "pdf" | "image";
}

export default function PortfolioPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Lightbox Modal State
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxSrc, setLightboxSrc] = useState("");
  const [lightboxTitle, setLightboxTitle] = useState("");
  const [lightboxDesc, setLightboxDesc] = useState("");

  // Projects Active Tab (active screenshot per project)
  const [projectImgIndex, setProjectImgIndex] = useState<{ [key: number]: number }>({
    1: 0,
    2: 0,
    3: 0,
    4: 0,
  });

  const openLightbox = (src: string, title: string, desc: string = "") => {
    setLightboxSrc(src);
    setLightboxTitle(title);
    setLightboxDesc(desc);
    setLightboxOpen(true);
  };

  const handleNextProjectImage = (projId: number, maxImages: number) => {
    setProjectImgIndex(prev => ({
      ...prev,
      [projId]: (prev[projId] + 1) % maxImages
    }));
  };

  // Portfolio Data directly parsed from my_info.txt
  const projects: Project[] = [
    {
      id: 1,
      title: "Indrayani River Tourism Website",
      hook: "A localized, responsive web application designed to promote regional tourism and showcase the cultural and ecological significance of the Indrayani River.",
      context: "Built to solve the lack of centralized, accessible travel and historical information for regional tourists. Focused on creating an intuitive, visually engaging user interface with smooth navigation.",
      tech: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
      images: ["/images/project11.png", "/images/project12.png"]
    },
    {
      id: 2,
      title: "Smart To-Do List with Priority Detection",
      badge: "Hackathon Build",
      hook: "A dynamic productivity web application developed and launched during a fast-paced college hackathon to automatically categorize and sort tasks based on real-time urgency metrics.",
      context: "Built under a strict competitive deadline to eliminate manual task-sorting inefficiency. Implemented clean, conditional JavaScript logic to dynamically update and re-order the task queue based on priority weights.",
      tech: ["JavaScript (ES6+)", "HTML5", "CSS3", "LocalStorage API", "Responsive UI"],
      images: ["/images/project21.png", "/images/project22.png"],
      docLink: "/certificates_from_college/datathon_certificate.pdf"
    },
    {
      id: 3,
      title: "Digital Voting System Model",
      hook: "A structural digital simulation of a secure, electronic voting machine designed to handle data tallying and prevent fraudulent duplicate voting.",
      context: "Built as a foundational engineering lab project to bridge the gap between digital logic design theory and software implementation. Focused on secure state management and strict input validation.",
      tech: ["Digital Electronics", "Logic Gates", "State Simulation"],
      // Swapped image order: project32 first (project layout), project31 second (hand view)
      images: ["/images/project32.png.jpeg", "/images/project31.png.jpeg"]
    },
    {
      id: 4,
      title: "Algorithmic Problem-Solving Suite",
      hook: "A compiled repository of optimized low-level programs written to solve complex mathematical, sorting, and data-tracking challenges.",
      context: "Developed to demonstrate fundamental algorithmic understanding and logical optimization, focusing on low-level structures and custom arithmetic evaluations.",
      tech: ["C", "C++", "Data Structures", "Algorithms"],
      images: ["/images/project4.png"]
    }
  ];

  const collegeCertifications: Cert[] = [
    { name: "AI Fluency Certification", file: "/certificates_from_college/AI Fluency certificate.pdf", type: "pdf" },
    { name: "AI Foundation for Students", file: "/certificates_from_college/AI F for Students Certificate.pdf", type: "pdf" },
    { name: "AI Foundation for Non-Profits", file: "/certificates_from_college/AI F for NonProfits.pdf", type: "pdf" },
    { name: "Cisco Networking Essentials 1", file: "/certificates_from_college/cisco 1.pdf", type: "pdf" },
    { name: "Cisco Networking Essentials 2", file: "/certificates_from_college/cisco 2.pdf", type: "pdf" },
    { name: "Datathon Challenge Certificate", file: "/certificates_from_college/datathon_certificate.pdf", type: "pdf" },
    { name: "Data Visualization (DV) Certificate", file: "/certificates_from_college/DVCertificate.png", type: "image" },
    { name: "IBM Career Management Essentials", file: "/certificates_from_college/IBMcareer_man_essentails.png", type: "image" },
    { name: "JavaScript Core Certificate", file: "/certificates_from_college/certificate javascript.png", type: "image" },
    { name: "Claude 101 AI Certificate", file: "/certificates_from_college/claude101certi.png", type: "image" },
    { name: "Infosys Python Core Certificate", file: "/certificates_from_college/infosyspy.png", type: "image" },
    { name: "Infosys Machine Learning Intro", file: "/certificates_from_college/infosysmachine.png", type: "image" },
    { name: "Nasscom Professional Certificate", file: "/certificates_from_college/nasscomm.png", type: "image" }
  ];

  const firstName = "GUNJAN";
  const middleName = "SATISH";
  const lastName = "POHOKAR";

  return (
    <div className="min-h-screen text-slate-100 selection:bg-cyan-900 selection:text-cyan-200">
      
      {/* Sticky Header Nav Bar */}
      <header className="sticky top-0 bg-slate-950/85 backdrop-blur-md border-b border-slate-800 z-50 shadow-md transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded border-2 border-indigo-400 flex items-center justify-center font-mono font-bold text-indigo-400 bg-slate-900 shadow-[2px_2px_0px_rgba(6,182,212,0.8)]">
                G
              </div>
              <div>
                <span className="font-mono text-[9px] text-cyan-400 block tracking-wider font-semibold">ENGINEER_PORTFOLIO</span>
                <span className="font-bold tracking-tight text-white text-sm">GUNJAN SATISH POHOKAR</span>
              </div>
            </div>

            {/* Desktop Navigation Links - Numbers Removed */}
            <nav className="hidden md:flex space-x-8 text-sm font-medium font-sans text-slate-300">
              <a href="#about" className="hover:text-cyan-400 transition-colors py-2 block relative group">
                About
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-cyan-400 transition-all group-hover:w-full"></span>
              </a>
              <a href="#projects" className="hover:text-cyan-400 transition-colors py-2 block relative group">
                Projects
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-cyan-400 transition-all group-hover:w-full"></span>
              </a>
              <a href="#education" className="hover:text-cyan-400 transition-colors py-2 block relative group">
                Education
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-cyan-400 transition-all group-hover:w-full"></span>
              </a>
              <a href="#bento" className="hover:text-cyan-400 transition-colors py-2 block relative group">
                Achievements
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-cyan-400 transition-all group-hover:w-full"></span>
              </a>
              <a href="#contact" className="hover:text-cyan-400 transition-colors py-2 block relative group">
                Contact
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-cyan-400 transition-all group-hover:w-full"></span>
              </a>
            </nav>

            {/* CTA Links & Social Icons */}
            <div className="hidden lg:flex items-center gap-4 border-l border-slate-800 pl-4">
              <a 
                href="https://github.com/gunjan-builds" 
                target="_blank" 
                rel="noreferrer" 
                className="p-2 text-slate-400 hover:text-cyan-400 hover:bg-slate-900 rounded transition-colors"
                title="GitHub Profile"
              >
                <Github size={18} />
              </a>
              <a 
                href="https://www.linkedin.com/in/gunjan-pohokar-435b12405/" 
                target="_blank" 
                rel="noreferrer" 
                className="p-2 text-slate-400 hover:text-cyan-400 hover:bg-slate-900 rounded transition-colors"
                title="LinkedIn Profile"
              >
                <Linkedin size={18} />
              </a>
              <a 
                href="mailto:gunjanpohokarofficial2@gmail.com" 
                className="text-xs bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 text-white font-mono px-3 py-1.5 rounded hover:opacity-90 transition-all flex items-center gap-1 shadow-md shadow-cyan-500/10"
              >
                <Mail size={12} /> CONNECT
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded text-slate-400 hover:text-white hover:bg-slate-900"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-950 border-b border-slate-800 font-mono py-4 px-6 space-y-3">
            <a 
              href="#about" 
              onClick={() => setMobileMenuOpen(false)}
              className="block text-slate-300 hover:text-cyan-400 py-1 border-b border-slate-900"
            >
              About
            </a>
            <a 
              href="#projects" 
              onClick={() => setMobileMenuOpen(false)}
              className="block text-slate-300 hover:text-cyan-400 py-1 border-b border-slate-900"
            >
              Projects
            </a>
            <a 
              href="#education" 
              onClick={() => setMobileMenuOpen(false)}
              className="block text-slate-300 hover:text-cyan-400 py-1 border-b border-slate-900"
            >
              Education & Entrances
            </a>
            <a 
              href="#bento" 
              onClick={() => setMobileMenuOpen(false)}
              className="block text-slate-300 hover:text-cyan-400 py-1 border-b border-slate-900"
            >
              Achievements Bento
            </a>
            <a 
              href="#contact" 
              onClick={() => setMobileMenuOpen(false)}
              className="block text-slate-300 hover:text-cyan-400 py-1"
            >
              Contact
            </a>

            <div className="flex items-center gap-4 pt-3 border-t border-slate-900">
              <a href="https://github.com/gunjan-builds" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-cyan-400">
                <Github size={20} />
              </a>
              <a href="https://www.linkedin.com/in/gunjan-pohokar-435b12405/" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-cyan-400">
                <Linkedin size={20} />
              </a>
              <a href="mailto:gunjanpohokarofficial2@gmail.com" className="text-xs bg-indigo-600 text-white font-mono px-3 py-1.5 rounded flex items-center gap-1">
                <Mail size={12} /> CONNECT
              </a>
            </div>
          </div>
        )}
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative">

        {/* Hero Section */}
        <section id="about" className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20 items-center">
          
          {/* Hero Content */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Welcoming Visitor System Indicator */}
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-widest bg-slate-900/80 border border-slate-800 px-3 py-1.5 rounded w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-ping"></span>
              Hello, Visitor! Welcome to my engineering laboratory.
            </div>

            {/* Engineering Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-medium shadow-sm">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
              Emerging Engineer & Problem Solver
            </div>

            {/* Name with letter-by-letter dancing text animation */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-none text-white select-none">
              {/* Gunjan */}
              <span className="inline-block mr-3">
                {firstName.split("").map((char, index) => (
                  <span 
                    key={`first-${index}`} 
                    className="dance-char dancing-text"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    {char}
                  </span>
                ))}
              </span>
              
              {/* Satish */}
              <span className="inline-block mr-3">
                {middleName.split("").map((char, index) => (
                  <span 
                    key={`middle-${index}`} 
                    className="dance-char dancing-text"
                    style={{ animationDelay: `${(firstName.length + index) * 0.1}s` }}
                  >
                    {char}
                  </span>
                ))}
              </span>

              {/* Pohokar */}
              <span className="inline-block">
                {lastName.split("").map((char, index) => (
                  <span 
                    key={`last-${index}`} 
                    className="dance-char dancing-text"
                    style={{ animationDelay: `${(firstName.length + middleName.length + index) * 0.1}s` }}
                  >
                    {char}
                  </span>
                ))}
              </span>
            </h1>

            {/* Changed typography settings: mixed size/weight */}
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-mono tracking-widest text-indigo-400 uppercase bg-indigo-950/40 px-2 py-0.5 border border-indigo-900/60 rounded">
                STAGE_01 // LEVEL_B.TECH
              </span>
              <p className="text-lg font-bold font-sans text-cyan-400 tracking-wide">
                Information Technology Undergraduate
              </p>
            </div>

            <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-xl">
              Engineering undergraduate bridging foundational structural logic, engineering mathematics, and hardware fundamentals with modern software development. Passionate about building clean, efficient solutions to real-world problems.
            </p>

            {/* Info Parameters Grid */}
            <div className="grid grid-cols-2 gap-4 border-t border-slate-800 pt-6 max-w-lg">
              <div>
                <span className="text-[10px] font-mono text-slate-500 block uppercase tracking-wider">Education Stage</span>
                <span className="font-semibold text-slate-200 text-sm">Year 1 Completed B.Tech (IT)</span>
              </div>
              <div>
                <span className="text-[10px] font-mono text-slate-500 block uppercase tracking-wider">Institution Focus</span>
                <span className="font-semibold text-indigo-400 text-sm">MIT Academy of Engineering</span>
              </div>
              <div>
                <span className="text-[10px] font-mono text-slate-500 block uppercase tracking-wider">Email Inquiry</span>
                <a href="mailto:gunjanpohokarofficial2@gmail.com" className="font-semibold text-cyan-400 hover:underline text-sm block truncate">
                  gunjanpohokarofficial2@gmail.com
                </a>
              </div>
              <div>
                <span className="text-[10px] font-mono text-slate-500 block uppercase tracking-wider">Geographic Region</span>
                <span className="font-semibold text-slate-200 text-sm">Maharashtra, India</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 pt-2">
              <a 
                href="https://github.com/gunjan-builds" 
                target="_blank" 
                rel="noreferrer"
                className="px-6 py-3 rounded font-mono text-sm font-semibold bg-gradient-to-r from-cyan-600 to-indigo-605 bg-gradient-to-r from-cyan-600 to-indigo-600 text-white hover:opacity-95 transition-all flex items-center gap-2 shadow-lg shadow-cyan-500/25 active:translate-y-[2px]"
              >
                <Github size={16} /> VIEW GITHUB
              </a>
              <a 
                href="https://www.linkedin.com/in/gunjan-pohokar-435b12405/" 
                target="_blank" 
                rel="noreferrer"
                className="px-6 py-3 rounded font-mono text-sm font-semibold border border-slate-700 text-slate-300 bg-slate-900/60 hover:bg-slate-800 transition-all flex items-center gap-2 shadow-md active:translate-y-[2px]"
              >
                <Linkedin size={16} /> CONNECT ON LINKEDIN
              </a>
            </div>
          </div>

          {/* Hero Profile Photo Container */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative group">
              {/* Outer technical glowing corners */}
              <div className="absolute -inset-2 rounded border border-cyan-500/25 group-hover:border-cyan-500/70 transition-colors pointer-events-none"></div>
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-cyan-500"></div>
              <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-cyan-500"></div>
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-cyan-500"></div>
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-cyan-500"></div>

              {/* Photo Frame */}
              <div className="w-72 h-80 sm:w-80 sm:h-96 bg-slate-900 border border-slate-800 p-2 overflow-hidden shadow-2xl">
                <div className="w-full h-full relative overflow-hidden bg-slate-950 border border-slate-800">
                  {/* Colorful profile photo - no grayscale */}
                  <img 
                    src="/images/profile-photo.jpg.jpeg" 
                    alt="Gunjan Satish Pohokar"
                    className="w-full h-full object-cover object-center scale-100 hover:scale-105 transition-all duration-500"
                  />
                  {/* Technology Scanner Line overlay */}
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-cyan-400 opacity-60 scanner-line"></div>
                </div>
              </div>

              {/* Lab photo description */}
              <div className="mt-3 text-center lg:text-right font-mono text-[10px] text-slate-500">
                SYS_CAPT: POHOKAR_GUNJAN.IMG // FULL_COLOR
              </div>
            </div>
          </div>
        </section>

        {/* Section Divider */}
        <div className="border-t border-slate-800 my-10 flex items-center justify-between font-mono text-[10px] text-slate-550 text-slate-500">
          <span>SEC_01 // CORE_PROJECTS</span>
          <span className="w-1/3 border-t border-dashed border-slate-800"></span>
          <span>SELECT_TO_EXPAND_METRICS</span>
        </div>

        {/* Projects Showcase Section */}
        <section id="projects" className="mb-20">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div>
              <span className="font-mono text-xs text-cyan-400 uppercase tracking-widest font-semibold block">// 01 / DEVELOPMENT_RECORDS</span>
              <h2 className="text-3xl font-extrabold text-white">Featured Engineering Projects</h2>
            </div>
            <div className="bg-slate-900 border border-slate-800 text-slate-400 text-xs px-3 py-1 font-mono rounded shadow-md">
              INDEX_COUNT: {projects.length}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <div 
                key={project.id}
                className="bg-slate-900/40 backdrop-blur-md border border-slate-800 rounded p-6 shadow-xl flex flex-col justify-between hover:border-cyan-500/50 transition-all hover:shadow-cyan-950/20 group relative overflow-hidden"
              >
                {/* Tech scan coordinate header */}
                <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-800">
                  <span className="text-[10px] font-mono text-slate-500">PROJECT_ID // 00{project.id}</span>
                  {project.badge && (
                    <span className="glow-badge px-2.5 py-0.5 text-[10px] font-mono font-bold bg-gradient-to-r from-indigo-500 to-cyan-500 text-white rounded uppercase tracking-wider flex items-center gap-1 shadow-sm">
                      <Sparkles size={8} /> {project.badge}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs font-semibold font-mono text-cyan-400 uppercase mb-3">
                    {project.tech.join(" / ")}
                  </p>
                  <p className="text-slate-300 text-sm leading-relaxed mb-4">
                    {project.hook}
                  </p>
                  <div className="bg-slate-950/80 border-l-2 border-cyan-500 p-3 mb-6 text-xs text-slate-400">
                    <span className="font-mono block uppercase text-[9px] font-semibold text-slate-500 mb-1">Context / Problem Statement</span>
                    {project.context}
                  </div>
                </div>

                {/* Screenshot Interactive Grid */}
                <div className="space-y-3">
                  <div className="relative h-44 w-full bg-slate-950 border border-slate-800 rounded overflow-hidden group/img">
                    {/* Colorful screenshots */}
                    <img 
                      src={project.images[projectImgIndex[project.id] || 0]} 
                      alt={`${project.title} preview`} 
                      className="w-full h-full object-cover object-top hover:scale-[1.02] transition-transform duration-300 cursor-pointer"
                      onClick={() => openLightbox(
                        project.images[projectImgIndex[project.id] || 0],
                        project.title,
                        project.hook
                      )}
                    />
                    
                    {/* Lightbox button overlay */}
                    <button 
                      onClick={() => openLightbox(
                        project.images[projectImgIndex[project.id] || 0],
                        project.title,
                        project.hook
                      )}
                      className="absolute bottom-2 right-2 p-1.5 bg-black/60 text-white rounded hover:bg-black transition-colors"
                      title="Enlarge Image"
                    >
                      <Maximize2 size={12} />
                    </button>

                    {/* Screenshot indicators */}
                    {project.images.length > 1 && (
                      <div className="absolute top-2 left-2 flex gap-1.5">
                        {project.images.map((_, idx) => (
                          <button
                            key={idx}
                            onClick={() => setProjectImgIndex(prev => ({ ...prev, [project.id]: idx }))}
                            className={`w-4 h-4 rounded-full border border-slate-700 flex items-center justify-center text-[8px] font-mono font-bold transition-all ${
                              (projectImgIndex[project.id] || 0) === idx 
                                ? 'bg-cyan-500 text-slate-950' 
                                : 'bg-black/60 text-slate-400 hover:bg-black/80'
                            }`}
                          >
                            {idx + 1}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex gap-2">
                    {project.images.length > 1 && (
                      <button 
                        onClick={() => handleNextProjectImage(project.id, project.images.length)}
                        className="flex-1 text-center py-1.5 bg-slate-955 bg-slate-950 border border-slate-805 border-slate-800 text-[10px] font-mono font-semibold rounded hover:bg-slate-900 transition-colors text-slate-300"
                      >
                        NEXT_SCREENSHOT [{ (projectImgIndex[project.id] || 0) + 1 }/{ project.images.length }]
                      </button>
                    )}
                    {project.docLink && (
                      <a 
                        href={project.docLink} 
                        target="_blank" 
                        rel="noreferrer"
                        className="flex-1 text-center py-1.5 bg-cyan-955 bg-cyan-955 bg-cyan-950 border border-cyan-900 text-cyan-400 text-[10px] font-mono font-semibold rounded hover:bg-cyan-900/50 transition-colors flex items-center justify-center gap-1"
                      >
                        <FileText size={10} /> HACKATHON_CERT.PDF
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section Divider */}
        <div className="border-t border-slate-800 my-10 flex items-center justify-between font-mono text-[10px] text-slate-500">
          <span>SEC_02 // EDUCATION_TIMELINE</span>
          <span className="w-1/3 border-t border-dashed border-slate-800"></span>
          <span>SYSTEM_VALIDATION: SECURE</span>
        </div>

        {/* National Board & Entrances Section */}
        <section id="education" className="mb-20 grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Education Timeline */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="font-mono text-xs text-cyan-400 uppercase tracking-widest font-semibold block">// 02 / ACADEMIC_CHRONOLOGY</span>
              <h2 className="text-3xl font-extrabold text-white">National Board Merit Timeline</h2>
            </div>

            {/* Timeline linear cards */}
            <div className="relative border-l-2 border-slate-800 pl-6 ml-4 space-y-8">
              
              {/* Engineering Node */}
              <div className="relative">
                {/* Node pin */}
                <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 border-slate-900 bg-cyan-400"></div>
                <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800 p-5 rounded shadow-xl hover:border-cyan-500/40 transition-all">
                  <div className="flex justify-between items-start gap-2 mb-2">
                    <span className="px-2 py-0.5 bg-indigo-600 text-white font-mono text-[9px] rounded font-semibold uppercase tracking-wide">
                      Pursuing B.Tech
                    </span>
                    <span className="text-xs font-mono text-slate-505 text-slate-500">2024 - PRESENT</span>
                  </div>
                  <h3 className="font-bold text-white text-base">MIT Academy of Engineering, Alandi Pune</h3>
                  <p className="text-xs font-mono text-cyan-400 mb-2">INFORMATION TECHNOLOGY (UNDERGRADUATE)</p>
                  <p className="text-slate-400 text-xs mb-3 leading-relaxed">
                    Successfully completed first year engineering courses with deep integration in math logics, digital circuits and basic scripting.
                  </p>
                  <div className="bg-slate-950 p-3 border border-slate-850 border-slate-800 rounded text-xs">
                    <span className="font-semibold block font-mono text-[9px] text-slate-500 uppercase mb-1">Key Completed Coursework</span>
                    <div className="flex flex-wrap gap-1.5">
                      {["Introduction to Programming", "Digital Logic Design", "Calculus & Linear Algebra", "Professional Communication"].map((c, i) => (
                        <span key={i} className="px-2 py-0.5 bg-slate-900 border border-slate-800 rounded text-[10px] text-slate-300 font-mono">
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* 12th State Board Node */}
              <div className="relative">
                {/* Node pin */}
                <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 border-slate-900 bg-slate-800"></div>
                <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800 p-5 rounded shadow-xl hover:border-cyan-500/30 transition-all">
                  <div className="flex justify-between items-start gap-2 mb-2">
                    <div className="flex items-center gap-1.5">
                      <span className="px-2 py-0.5 bg-slate-950 border border-slate-800 text-slate-300 font-mono text-[9px] rounded font-semibold uppercase tracking-wide">
                        State Board (Science)
                      </span>
                      <span className="text-xs font-mono text-cyan-400 font-bold bg-cyan-950/60 px-1.5 py-0.5 rounded">Score: 80%</span>
                    </div>
                    <span className="text-xs font-mono text-slate-500">2024 COMPLETED</span>
                  </div>
                  <h3 className="font-bold text-white text-base">Jagdamb Junior College, Chandur Bazar</h3>
                  <p className="text-xs font-mono text-slate-400 mb-2">AMRAVATI, MAHARASHTRA</p>
                  
                  {/* Photo Displayed Directly on page */}
                  <div className="mt-3 relative h-40 w-full bg-slate-955 bg-slate-950 border border-slate-800 rounded overflow-hidden">
                    <img 
                      src="/activities/boards-12th.png.jpeg" 
                      alt="12th Grade Board Certificate"
                      className="w-full h-full object-cover object-center cursor-pointer"
                      onClick={() => openLightbox("/activities/boards-12th.png.jpeg", "12th Grade Board Certificate", "Scorecard clipping of State Board 12th Class.")}
                    />
                    <div className="absolute bottom-2 left-2 px-2 py-1 bg-black/75 rounded text-white text-[8px] font-mono">
                      12TH_GRADE_SCORECARD
                    </div>
                  </div>
                </div>
              </div>

              {/* 10th CBSE Node */}
              <div className="relative">
                {/* Node pin */}
                <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 border-slate-900 bg-slate-800"></div>
                <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800 p-5 rounded shadow-xl hover:border-cyan-500/30 transition-all">
                  <div className="flex justify-between items-start gap-2 mb-2">
                    <div className="flex items-center gap-1.5">
                      <span className="px-2 py-0.5 bg-slate-950 border border-slate-800 text-slate-300 font-mono text-[9px] rounded font-semibold uppercase tracking-wide">
                        CBSE Board
                      </span>
                      <span className="text-xs font-mono text-cyan-400 font-bold bg-cyan-950/60 px-1.5 py-0.5 rounded">Score: 93.8%</span>
                    </div>
                    <span className="text-xs font-mono text-slate-500">2022 COMPLETED</span>
                  </div>
                  <h3 className="font-bold text-white text-base">Jagdamb Public School, Chandur-Bazar</h3>
                  <p className="text-xs font-mono text-slate-400 mb-2">AMRAVATI, MAHARASHTRA</p>
                  
                  {/* Photo Displayed Directly on page */}
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <div className="relative h-28 bg-slate-950 border border-slate-800 rounded overflow-hidden">
                      <img 
                        src="/activities/boards-10th1.png.jpeg" 
                        className="w-full h-full object-cover cursor-pointer"
                        alt="10th CBSE 1"
                        onClick={() => openLightbox("/activities/boards-10th1.png.jpeg", "10th CBSE Certificate - Section 1", "Certificate displaying 10th CBSE performance (93.8%).")}
                      />
                    </div>
                    <div className="relative h-28 bg-slate-950 border border-slate-800 rounded overflow-hidden">
                      <img 
                        src="/activities/boards-10th2.png.jpeg" 
                        className="w-full h-full object-cover cursor-pointer"
                        alt="10th CBSE 2"
                        onClick={() => openLightbox("/activities/boards-10th2.png.jpeg", "10th CBSE Certificate - Section 2", "Marklist and grading details.")}
                      />
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* India's Toughest Engineering Entrances */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="font-mono text-xs text-slate-500 uppercase tracking-widest block">// 03 / COMPETITIVE_EXAMINATIONS</span>
              <h2 className="text-3xl font-extrabold text-white">India's Toughest Entrances</h2>
            </div>

            <div className="bg-gradient-to-b from-slate-900 to-indigo-950 text-slate-100 p-6 rounded border border-slate-800 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/10 rounded-full blur-2xl"></div>
              
              <div className="font-mono text-[9px] text-cyan-400 mb-3 tracking-widest uppercase">
                ENGINEERING_CREDENTIALS // NATIONAL_RANKINGS
              </div>
              <h3 className="text-xl font-bold mb-4 tracking-tight text-white flex items-center gap-2">
                <Award className="text-cyan-400" size={20} /> Entrance Validation Block
              </h3>
              
              <p className="text-slate-400 text-xs leading-relaxed mb-4">
                Conquered and qualified through India’s most demanding academic exams—including JEE Mains, MHT-CET, and JEE Advanced (nationally revered as one of the toughest and most competitive entrance exams in the world).
              </p>

              {/* Entrance scores lists & Directly visible scorecards */}
              <div className="space-y-4 font-mono">
                
                {/* JEE Advanced Result Image directly visible */}
                <div className="border border-slate-800 bg-slate-950/70 p-3 rounded space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-200">JEE Advanced Scorecard</span>
                    <span className="px-1.5 py-0.5 text-[8px] font-bold bg-cyan-950 text-cyan-400 border border-cyan-800/40 rounded uppercase">
                      QUALIFIED
                    </span>
                  </div>
                  <div className="h-28 w-full bg-slate-900 rounded overflow-hidden cursor-pointer"
                    onClick={() => openLightbox("/activities/jeeadv-result.png.jpeg", "JEE Advanced Scorecard", "JEE Advanced Verification scorecard.")}
                  >
                    <img src="/activities/jeeadv-result.png.jpeg" className="w-full h-full object-cover" alt="JEE Advanced" />
                  </div>
                </div>

                {/* JEE Mains Scorecard directly visible */}
                <div className="border border-slate-800 bg-slate-950/70 p-3 rounded space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-200">JEE Mains Scorecard</span>
                    <span className="px-1.5 py-0.5 text-[8px] font-bold bg-cyan-950 text-cyan-400 border border-cyan-800/40 rounded uppercase">
                      QUALIFIED
                    </span>
                  </div>
                  <div className="h-28 w-full bg-slate-900 rounded overflow-hidden cursor-pointer"
                    onClick={() => openLightbox("/activities/jee-result.png.jpeg", "JEE Main Scorecard", "JEE Main Verification scorecard.")}
                  >
                    <img src="/activities/jee-result.png.jpeg" className="w-full h-full object-cover" alt="JEE Main" />
                  </div>
                </div>

                {/* MHT-CET Scorecard directly visible */}
                <div className="border border-slate-800 bg-slate-955 bg-slate-950/70 p-3 rounded space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-200">MHT-CET Scorecard</span>
                    <span className="px-1.5 py-0.5 text-[8px] font-bold bg-cyan-950 text-cyan-400 border border-cyan-800/40 rounded uppercase">
                      QUALIFIED
                    </span>
                  </div>
                  <div className="h-28 w-full bg-slate-900 rounded overflow-hidden cursor-pointer"
                    onClick={() => openLightbox("/activities/mhtcet-result.png.jpeg", "MHT-CET Scorecard", "MHT-CET Verification scorecard.")}
                  >
                    <img src="/activities/mhtcet-result.png.jpeg" className="w-full h-full object-cover" alt="MHT-CET" />
                  </div>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* Section Divider */}
        <div className="border-t border-slate-800 my-10 flex items-center justify-between font-mono text-[10px] text-slate-500">
          <span>SEC_03 // BENTO_GRID_RECORDS</span>
          <span className="w-1/3 border-t border-dashed border-slate-800"></span>
          <span>LOAD_CAPABILITY_MATRIX</span>
        </div>

        {/* Multidisciplinary Achievements Bento Grid */}
        <section id="bento" className="mb-20">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            {/* Title updated to Gunjan's Achievements */}
            <div>
              <span className="font-mono text-xs text-cyan-400 uppercase tracking-widest font-semibold block">// 04 / MULTIDISCIPLINARY_RECORD</span>
              <h2 className="text-3xl font-extrabold text-white">Gunjan's Achievements</h2>
            </div>
            <div className="bg-slate-900 border border-slate-800 text-slate-400 text-xs px-3 py-1 font-mono rounded shadow-md">
              GRID_COMPARTMENTS: 6
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            
            {/* Box 1: News clipping (Gita Recitation Victory) - Col Span 7 */}
            <div className="md:col-span-7 bg-slate-900/40 border border-slate-800 rounded p-6 shadow-xl flex flex-col justify-between hover:border-cyan-500/40 transition-all group">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2 py-0.5 bg-slate-950 border border-slate-800 text-white font-mono text-[9px] rounded font-semibold uppercase tracking-wide">
                    Regional Winner
                  </span>
                  <span className="text-[10px] font-mono text-slate-500">// GRID_01_GITA_PATHAN</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Gita Pathan Recitation Victory</h3>
                <p className="text-slate-300 text-xs leading-relaxed mb-4">
                  Secured <strong>First Place</strong> in a highly competitive regional 'Gita Pathan' contest, demonstrating dedication, memory precision, and a deep commitment to mastering complex disciplines.
                </p>
              </div>

              {/* News clip directly visible - added object-top class so top heading/photo is visible */}
              <div className="relative h-48 w-full bg-slate-950 border border-slate-800 rounded overflow-hidden mt-2 cursor-pointer"
                onClick={() => openLightbox("/activities/gita.png.jpeg", "Regional News Clip - Gita Recitation", "Regional newspaper clipping celebrating Gita recitation championship.")}
              >
                <img 
                  src="/activities/gita.png.jpeg" 
                  alt="News Clip for Gita Pathan Recitation"
                  className="w-full h-full object-cover object-top transition-all duration-300"
                />
                <div className="absolute inset-0 bg-cyan-900/5 group-hover:opacity-0 transition-opacity"></div>
                <div className="absolute bottom-2 left-2 px-2 py-1 bg-black/75 rounded text-white text-[8px] font-mono flex items-center gap-1">
                  <i className="w-2.5 h-2.5">🔍</i> CLICK_FOR_LIGHTBOX
                </div>
              </div>

              {/* Other recitation participations */}
              <div className="mt-3 flex items-center gap-1.5 flex-wrap">
                <span className="text-[9px] font-mono text-slate-500 block uppercase">Gram-Gita Contest:</span>
                {["pathan1.png.jpeg", "pathan2.png.jpeg", "pathan3.png.jpeg", "pathan4.png.jpeg"].map((p, idx) => (
                  <button 
                    key={idx}
                    onClick={() => openLightbox(`/activities/${p}`, `Gram Gita Contest Gallery - Item ${idx+1}`, `Additional verification image.`)}
                    className="px-2 py-0.5 bg-slate-950 hover:bg-slate-900 border border-slate-800 rounded text-[9px] font-mono text-cyan-400 font-semibold"
                  >
                    IMG_{idx+1}
                  </button>
                ))}
              </div>
            </div>

            {/* Box 2: National Mathematics Day - Col Span 5 */}
            <div className="md:col-span-5 bg-slate-900/40 border border-slate-800 rounded p-6 shadow-xl flex flex-col justify-between hover:border-cyan-500/40 transition-all group">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2 py-0.5 bg-cyan-955 bg-cyan-950 border border-cyan-900 text-cyan-400 font-mono text-[9px] rounded font-semibold uppercase tracking-wide">
                    2nd Rank
                  </span>
                  <span className="text-[10px] font-mono text-slate-500">// GRID_02_MATHS_DAY</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">National Mathematics Day</h3>
                <p className="text-slate-300 text-xs leading-relaxed mb-4">
                  Participated and ranked 2nd in the National Mathematics Day Competition, showcasing analytical abilities and a passion for complex problem-solving.
                </p>
              </div>

              {/* Math assets row - directly visible */}
              <div className="space-y-2 mt-2">
                <div className="grid grid-cols-2 gap-2">
                  <div 
                    onClick={() => openLightbox("/activities/math-cert1.png.jpeg", "Mathematics Day Rank Card 1", "Certificate showing 2nd Rank.")}
                    className="h-28 bg-slate-955 bg-slate-950 border border-slate-800 rounded overflow-hidden relative cursor-pointer"
                  >
                    <img src="/activities/math-cert1.png.jpeg" className="w-full h-full object-cover hover:scale-102 transition-transform" alt="Math cert 1" />
                  </div>
                  <div 
                    onClick={() => openLightbox("/activities/math-cert2.png.jpeg", "Mathematics Day Rank Card 2", "Secondary Certificate showing participation rank.")}
                    className="h-28 bg-slate-955 bg-slate-950 border border-slate-800 rounded overflow-hidden relative cursor-pointer"
                  >
                    <img src="/activities/math-cert2.png.jpeg" className="w-full h-full object-cover hover:scale-102 transition-transform" alt="Math cert 2" />
                  </div>
                </div>
                <div className="text-center font-mono text-[9px] text-slate-500 block uppercase">
                  Maths day certificates directly displayed
                </div>
              </div>
            </div>

            {/* Box 3: Mathematics Poster Presentation - Col Span 4 */}
            <div className="md:col-span-4 bg-slate-900/40 border border-slate-800 rounded p-6 shadow-xl flex flex-col justify-between hover:border-cyan-500/40 transition-all group">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2 py-0.5 bg-slate-900 border border-slate-800 text-white font-mono text-[9px] rounded font-semibold uppercase tracking-wide">
                    College Presentation
                  </span>
                  <span className="text-[10px] font-mono text-slate-500">// GRID_03_MATH_POSTER</span>
                </div>
                <h3 className="font-bold text-white text-lg mb-2">Math Poster Presentation</h3>
                <p className="text-slate-300 text-xs leading-relaxed mb-4">
                  Designed and presented a poster visualising complex mathematical theories.
                </p>
              </div>

              {/* Directly visible poster */}
              <div 
                onClick={() => openLightbox("/activities/math-poster.png.jpeg", "Math Poster Presentation Layout", "Design details of the Mathematics Poster presented at MIT Academy of Engineering.")}
                className="h-36 bg-slate-950 border border-slate-800 rounded overflow-hidden cursor-pointer relative"
              >
                <img src="/activities/math-poster.png.jpeg" className="w-full h-full object-cover" alt="Math poster" />
                <div className="absolute inset-0 bg-cyan-900/5 group-hover:opacity-0 transition-opacity"></div>
              </div>
            </div>

            {/* Box 4: Creative Arts & Drawing - Col Span 4 */}
            <div className="md:col-span-4 bg-slate-900/40 border border-slate-800 rounded p-6 shadow-xl flex flex-col justify-between hover:border-cyan-500/40 transition-all group">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2 py-0.5 bg-slate-950 border border-slate-800 text-slate-300 font-mono text-[9px] rounded font-semibold uppercase tracking-wide">
                    Spatial UI/UX Logic
                  </span>
                  <span className="text-[10px] font-mono text-slate-500">// GRID_04_DRAWING</span>
                </div>
                <h3 className="font-bold text-white text-lg mb-2">Creative Arts & Drawing</h3>
                <p className="text-slate-300 text-xs leading-relaxed mb-4">
                  Earned recognition and certificates in drawing exhibitions. Refines visual design sense, spatial awareness.
                </p>
              </div>

              {/* Directly visible drawing certificate */}
              <div 
                onClick={() => openLightbox("/activities/drawing-cert1.png.jpeg", "Drawing Exhibition Certificate", "Creative art competition certificates.")}
                className="h-36 bg-slate-950 border border-slate-800 rounded overflow-hidden cursor-pointer relative"
              >
                <img src="/activities/drawing-cert1.png.jpeg" className="w-full h-full object-cover" alt="Drawing Certificate" />
              </div>
            </div>

            {/* Box 5: Extracurriculars (Speech & Anchoring) - Col Span 4 */}
            <div className="md:col-span-4 bg-slate-900/40 border border-slate-800 rounded p-6 shadow-xl flex flex-col justify-between hover:border-cyan-500/40 transition-all group">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2 py-0.5 bg-slate-950 border border-slate-800 text-slate-300 font-mono text-[9px] rounded font-semibold uppercase tracking-wide">
                    Anchoring & Speech
                  </span>
                  <span className="text-[10px] font-mono text-slate-500">// GRID_05_PUBLIC_SPEAK</span>
                </div>
                <h3 className="font-bold text-white text-lg mb-2">Public Speaking & Anchoring</h3>
                <p className="text-slate-300 text-xs leading-relaxed mb-4">
                  Actively participated in public speaking competitions, anchoring in schools and hosting institutional activities.
                </p>
              </div>

              {/* Directly visible speech image */}
              <div 
                onClick={() => openLightbox("/activities/speech1.png.jpeg", "Speech & Anchoring event", "Verification speech certificate.")}
                className="h-36 bg-slate-950 border border-slate-800 rounded overflow-hidden cursor-pointer relative"
              >
                <img src="/activities/speech1.png.jpeg" className="w-full h-full object-cover" alt="Speech image" />
              </div>
            </div>

            {/* Box 6: Coursework certifications & Scholastic Awards - Col Span 12 */}
            <div className="md:col-span-12 bg-slate-900 border border-slate-800 rounded p-6 shadow-2xl text-slate-300">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-6 pb-4 border-b border-slate-800">
                <div>
                  <span className="font-mono text-xs text-cyan-400 uppercase tracking-widest font-semibold block">
                    // DIGITAL_CREDENTIAL_VAULT
                  </span>
                  <h3 className="text-xl font-bold text-white mt-1">Coursework & Scholastic Certificates</h3>
                </div>
                <div className="flex gap-2">
                  <span className="px-2 py-0.5 bg-slate-800 text-cyan-400 text-[10px] font-mono border border-slate-700 rounded">
                    Olympiads: 5 Items
                  </span>
                  <span className="px-2 py-0.5 bg-slate-800 text-cyan-400 text-[10px] font-mono border border-slate-700 rounded">
                    Awards: 5 Items
                  </span>
                  <span className="px-2 py-0.5 bg-slate-800 text-cyan-400 text-[10px] font-mono border border-slate-700 rounded">
                    Technical: 13 Items
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Column A: Academic/Course Certifications - Directly visible thumbnails */}
                <div className="space-y-3">
                  <h4 className="font-mono text-xs text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1">
                    <BookOpen size={14} className="text-cyan-400" /> College Certifications
                  </h4>
                  
                  {/* Directly visible certificates grid */}
                  <div className="grid grid-cols-3 gap-1.5 mb-2">
                    <div 
                      onClick={() => openLightbox("/certificates_from_college/certificate javascript.png", "JavaScript Certificate", "Language certification")}
                      className="h-16 bg-slate-955 bg-slate-905 bg-slate-950 border border-slate-800 rounded overflow-hidden cursor-pointer"
                      title="JavaScript Cert"
                    >
                      <img src="/certificates_from_college/certificate javascript.png" className="w-full h-full object-cover" alt="JS Cert" />
                    </div>
                    <div 
                      onClick={() => openLightbox("/certificates_from_college/claude101certi.png", "Claude 101 AI Certificate", "AI fluency certification")}
                      className="h-16 bg-slate-955 bg-slate-950 border border-slate-800 rounded overflow-hidden cursor-pointer"
                      title="Claude 101 AI Cert"
                    >
                      <img src="/certificates_from_college/claude101certi.png" className="w-full h-full object-cover" alt="Claude Cert" />
                    </div>
                    <div 
                      onClick={() => openLightbox("/certificates_from_college/IBMcareer_man_essentails.png", "IBM Career Essentials", "IBM Professional qualification")}
                      className="h-16 bg-slate-955 bg-slate-955 bg-slate-950 border border-slate-800 rounded overflow-hidden cursor-pointer"
                      title="IBM Cert"
                    >
                      <img src="/certificates_from_college/IBMcareer_man_essentails.png" className="w-full h-full object-cover" alt="IBM Cert" />
                    </div>
                  </div>

                  <div className="bg-slate-950 border border-slate-800 rounded p-3 h-44 overflow-y-auto space-y-2">
                    {collegeCertifications.map((c, i) => (
                      <div key={i} className="flex justify-between items-center border-b border-slate-900 pb-2 text-[11px]">
                        <span className="truncate pr-2 font-mono text-slate-400" title={c.name}>{c.name}</span>
                        {c.type === "pdf" ? (
                          <a 
                            href={c.file} 
                            target="_blank" 
                            rel="noreferrer"
                            className="px-1.5 py-0.5 bg-cyan-955 bg-cyan-950 text-cyan-400 border border-cyan-800/40 rounded text-[9px] font-mono hover:bg-cyan-900"
                          >
                            PDF
                          </a>
                        ) : (
                          <button 
                            onClick={() => openLightbox(c.file, c.name, "Professional technical coursework completion credential.")}
                            className="px-1.5 py-0.5 bg-slate-800 text-slate-300 border border-slate-700 rounded text-[9px] font-mono hover:bg-slate-700"
                          >
                            VIEW
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Column B: Olympiads & RTSE */}
                <div className="space-y-3">
                  <h4 className="font-mono text-xs text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1">
                    <Cpu size={14} className="text-cyan-400" /> Scholastic Olympiads & RTSE
                  </h4>
                  
                  {/* Directly visible olympiad photo thumbnail */}
                  <div className="h-16 bg-slate-950 border border-slate-800 rounded overflow-hidden cursor-pointer mb-2"
                    onClick={() => openLightbox("/activities/olympiad1.png.jpeg", "Olympiad Certificate", "High school math olympiad rank credential.")}
                  >
                    <img src="/activities/olympiad1.png.jpeg" className="w-full h-full object-cover object-top" alt="Olympiad Topper" />
                  </div>

                  <div className="bg-slate-950 border border-slate-800 rounded p-3 h-44 overflow-y-auto space-y-3">
                    <div>
                      <span className="text-[10px] text-slate-500 uppercase block font-mono mb-1.5">Class Olympiads:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {["olympiad1.png.jpeg", "olympiad2.png.jpeg", "olympiad3.png.jpeg", "olympiad4.png.jpeg", "olympiad5.png.jpeg"].map((o, idx) => (
                          <button
                            key={idx}
                            onClick={() => openLightbox(`/activities/${o}`, `Olympiad Examination Certificate ${idx+1}`, "Scholastic Science & Mathematics Olympiad class topper credentials.")}
                            className="px-2 py-1 bg-slate-900 border border-slate-800 hover:border-cyan-800 text-[10px] text-slate-300 font-mono rounded"
                          >
                            OLYMPIAD_{idx+1}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="border-t border-slate-900 pt-2">
                      <span className="text-[10px] text-slate-505 block font-mono mb-1.5">Rationalist Talent Search (RTSE):</span>
                      <div className="flex flex-wrap gap-1.5">
                        {["rtse1.png.jpeg", "rtse2.png.jpeg"].map((r, idx) => (
                          <button
                            key={idx}
                            onClick={() => openLightbox(`/activities/${r}`, `RTSE Certificate ${idx+1}`, "Rationalist Talent Search Examination Certificate details.")}
                            className="px-2 py-1 bg-slate-900 border border-slate-800 hover:border-cyan-800 text-[10px] text-slate-300 font-mono rounded"
                          >
                            RTSE_CERT_{idx+1}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Column C: Historical Merit Awards & Gallery */}
                <div className="space-y-3">
                  <h4 className="font-mono text-xs text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1">
                    <Award size={14} className="text-cyan-400" /> Childhood Excellence Awards
                  </h4>
                  
                  {/* Directly visible award photo thumbnail */}
                  <div className="h-16 bg-slate-955 bg-slate-950 border border-slate-800 rounded overflow-hidden cursor-pointer mb-2"
                    onClick={() => openLightbox("/activities/award1.png", "Childhood Excellence Certificate", "Early childhood appreciation recognition card.")}
                  >
                    <img src="/activities/award1.png" className="w-full h-full object-cover object-top" alt="Childhood Award" />
                  </div>

                  <div className="bg-slate-950 border border-slate-800 rounded p-3 h-44 overflow-y-auto">
                    <p className="text-[11px] text-slate-500 leading-relaxed mb-3 font-mono">
                      Acquired numerous awards and appreciation certs for scholastic excellence and curricular contributions since early childhood.
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {["award1.png", "award2.png", "award3.png", "award4.png", "award5.png"].map((a, idx) => (
                        <button
                          key={idx}
                          onClick={() => openLightbox(`/activities/${a}`, `Childhood Merit Award ${idx+1}`, "Historical merit recognition card.")}
                          className="px-2 py-1.5 bg-slate-900 border border-slate-800 hover:border-cyan-800 text-[10px] text-slate-300 font-mono rounded"
                        >
                          AWARD_MEDAL_{idx+1}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </section>

        {/* Section Divider */}
        <div className="border-t border-slate-800 my-10 flex items-center justify-between font-mono text-[10px] text-slate-500">
          <span>SEC_04 // CONTACT_GATEWAY</span>
          <span className="w-1/3 border-t border-dashed border-slate-800"></span>
          <span>SUBMIT_SECURE_INQUIRY</span>
        </div>

        {/* Contact Gateway Section */}
        <section id="contact" className="mb-20 max-w-3xl mx-auto">
          <div className="text-center space-y-4 mb-8">
            <span className="font-mono text-xs text-cyan-400 uppercase tracking-widest font-semibold block">// 05 / SECURE_CONTACT_API</span>
            <h2 className="text-3xl font-extrabold text-white">Get in Touch</h2>
            <p className="text-slate-400 text-sm max-w-lg mx-auto">
              Let's Connect! Whether you want to discuss engineering concepts, collaborative projects, or potential internship opportunities, my inbox is open.
            </p>
          </div>

          <div className="bg-slate-900/40 border border-slate-800 rounded p-6 shadow-xl relative group hover:border-cyan-500/45 transition-all">
            <form onSubmit={(e) => { e.preventDefault(); alert("Verification Successful: This contact portal is configured locally. To wire up, add a backend API handler."); }} className="space-y-4 font-mono text-xs">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="form_name" className="text-slate-505 block uppercase text-[10px] mb-1 font-semibold">Recipient Target</label>
                  <input 
                    type="text" 
                    id="form_name"
                    value="Gunjan Satish Pohokar" 
                    disabled 
                    className="w-full bg-slate-950 border border-slate-800 rounded p-3 text-slate-500 cursor-not-allowed"
                  />
                </div>
                <div>
                  <label htmlFor="form_email" className="text-slate-505 block uppercase text-[10px] mb-1 font-semibold">Target Route Address</label>
                  <input 
                    type="email" 
                    id="form_email"
                    value="gunjanpohokarofficial2@gmail.com" 
                    disabled 
                    className="w-full bg-slate-950 border border-slate-800 rounded p-3 text-slate-500 cursor-not-allowed"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="sender_name" className="text-slate-400 block uppercase text-[10px] mb-1 font-bold">Your Name / Identity</label>
                <input 
                  type="text" 
                  id="sender_name"
                  required 
                  placeholder="ENTER YOUR FULL NAME"
                  className="w-full bg-slate-955 bg-slate-950 border border-slate-800 rounded p-3 text-white focus:outline-none focus:border-cyan-500 transition-colors"
                />
              </div>

              <div>
                <label htmlFor="sender_email" className="text-slate-400 block uppercase text-[10px] mb-1 font-bold">Your Return E-mail</label>
                <input 
                  type="email" 
                  id="sender_email"
                  required 
                  placeholder="ENTER YOUR CONTACT EMAIL ADDRESS"
                  className="w-full bg-slate-955 bg-slate-950 border border-slate-800 rounded p-3 text-white focus:outline-none focus:border-cyan-500 transition-colors"
                />
              </div>

              <div>
                <label htmlFor="sender_message" className="text-slate-400 block uppercase text-[10px] mb-1 font-bold">Secure Payload / Message</label>
                <textarea 
                  id="sender_message"
                  required 
                  rows={4} 
                  placeholder="TYPE YOUR PROFESSIONAL CORRESPONDENCE HERE..."
                  className="w-full bg-slate-955 bg-slate-950 border border-slate-800 rounded p-3 text-white focus:outline-none focus:border-cyan-500 transition-colors"
                />
              </div>

              <button 
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-cyan-600 to-indigo-650 text-slate-955 text-slate-950 hover:opacity-95 font-bold rounded text-sm transition-all shadow-md shadow-cyan-500/10 active:translate-y-[2px]"
              >
                TRANSMIT_MESSAGE // EXECUTE_API
              </button>

            </form>
          </div>
        </section>

      </main>

      {/* Footer dashboard */}
      <footer className="border-t border-slate-800 bg-slate-955 bg-slate-950 py-8 mt-12 text-center text-xs font-mono text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex justify-center gap-6">
            <a href="https://github.com/gunjan-builds" target="_blank" rel="noreferrer" className="hover:text-white">
              [GITHUB]
            </a>
            <a href="https://www.linkedin.com/in/gunjan-pohokar-435b12405/" target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors">
              [LINKEDIN]
            </a>
            <a href="mailto:gunjanpohokarofficial2@gmail.com" className="hover:text-white">
              [EMAIL_GATE]
            </a>
          </div>
          <div>
            &copy; 2026 GUNJAN SATISH POHOKAR. ALL RIGHTS RESERVED. SECURED SYSTEM VER. 1.2.0
          </div>
        </div>
      </footer>

      {/* Lightbox Modal Overlay */}
      {lightboxOpen && (
        <div 
          className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <div 
            className="bg-slate-900 rounded border-2 border-cyan-500 p-3 max-w-3xl w-full flex flex-col relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button 
              onClick={() => setLightboxOpen(false)}
              className="absolute top-2 right-2 p-1.5 bg-slate-950 text-white rounded hover:bg-slate-800 transition-colors z-10"
              title="Close Lightbox"
            >
              <X size={16} />
            </button>

            <div className="max-h-[70vh] overflow-hidden flex items-center justify-center bg-slate-950 border border-slate-800 rounded">
              <img 
                src={lightboxSrc} 
                alt={lightboxTitle} 
                className="max-h-[70vh] object-contain"
              />
            </div>

            <div className="mt-3 font-mono text-slate-300">
              <span className="text-[10px] text-cyan-400 block uppercase font-bold tracking-wider">// VERIFICATION_VIEW</span>
              <h4 className="font-bold text-white text-base">{lightboxTitle}</h4>
              {lightboxDesc && <p className="text-slate-400 text-xs mt-1">{lightboxDesc}</p>}
              <div className="mt-3 flex justify-between items-center text-[9px] text-slate-500 border-t border-slate-800 pt-2">
                <span>PATH: {lightboxSrc}</span>
                <span>STATUS: VERIFIED_ASSET</span>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

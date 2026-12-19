"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  ArrowUpRight,
  Layers,
  Sparkles,
  Clock,
  Globe,
  ChevronLeft,
  ChevronRight,
  Store,
  ShoppingBag,
  X,
} from "lucide-react";

interface ResearchMetric {
  label: string;
  value: string;
  detail?: string;
}

interface Project {
  id: string;
  title: string;
  subtitle?: string;
  projectType?: string;
  status?: string;
  category: string;
  tech: string;
  techList?: string[];
  image?: string;
  githubUrl?: string;
  liveUrl?: string;
  resourcesUrl?: string;
  resourcesLabel?: string;
  description?: string;
  descriptionParagraphs?: string[];
  keyFeatures?: string[];
  researchResults?: ResearchMetric[];
  evaluationNote?: string;
  isOngoing?: boolean;
}

// Featured research project data.
export const researchProject: Project = {
  id: "dermavet-ai",
  title: "DermaVet AI",
  subtitle:
    "Explainable AI-Based Canine Skin Disease Classification and Veterinary Decision Support",
  projectType:
    "Final Year Research Project — AI / Machine Learning / Deep Learning",
  status:
    "Research implementation and evaluation completed; further system development and validation ongoing.",
  category: "EXPLAINABLE AI RESEARCH",
  tech: "Python, PyTorch, Torchvision, Convolutional Neural Networks, Transfer Learning, Ensemble Learning, Grad-CAM, Probability Calibration, NumPy, Kaggle Notebooks",
  techList: [
    "Python",
    "PyTorch",
    "Torchvision",
    "Convolutional Neural Networks",
    "Transfer Learning",
    "Ensemble Learning",
    "Grad-CAM",
    "Probability Calibration",
    "NumPy",
    "Kaggle Notebooks",
  ],
  resourcesUrl:
    "https://drive.google.com/drive/folders/162F3d7S2OeBsMz_8NRbvTA8dOoBmILIC",
  resourcesLabel: "View Project Resources",
  descriptionParagraphs: [
    "DermaVet AI is an explainable deep learning research project designed to support veterinary assessment of canine skin conditions. It combines four pretrained CNN architectures—ResNet50, EfficientNetV2-S, DenseNet121, and MobileNetV2—to classify six categories of canine skin images.",
    "The research investigates Class-Competence-Aware Dynamic Fusion (CCE-DF), a method that combines calibrated model predictions using class-specific competence estimates. It also evaluates uncertainty-based review decisions and ensemble-aligned Grad-CAM visual explanations.",
    "The project focuses on classification performance, confidence reliability, review effectiveness, and explanation faithfulness and stability.",
  ],
  keyFeatures: [
    "Multi-CNN Classification: Four fine-tuned CNN models for six-class canine skin image classification.",
    "Competence-Aware Ensemble: CCE-DF combines calibrated CNN predictions using class-specific competence estimates.",
    "Probability Calibration: Temperature scaling to evaluate and improve confidence estimates.",
    "Uncertainty-Based Review: Flags potentially uncertain predictions using model disagreement and confidence signals.",
    "Explainable AI: Ensemble-aligned Grad-CAM visualizations highlighting image regions influencing predictions.",
    "Research Evaluation: Baseline comparisons covering accuracy, Macro-F1, ECE, NLL, Brier score, review effectiveness, deletion AOPC, and explanation stability.",
  ],
  researchResults: [
    { label: "Audited Dataset", value: "3,694", detail: "images" },
    { label: "Test Dataset", value: "579", detail: "images" },
    {
      label: "Classification Categories",
      value: "6",
      detail: "canine skin classes",
    },
    { label: "CNN Architectures", value: "4", detail: "pretrained models" },
    { label: "Proposed CCE-DF Accuracy", value: "80.31%" },
    { label: "Proposed CCE-DF Macro-F1", value: "71.40%" },
    {
      label: "Best Ensemble Accuracy",
      value: "81.69%",
      detail: "ECF1V-inspired",
    },
    { label: "Equal-Weight Fusion", value: "81.52%", detail: "accuracy" },
    {
      label: "CCE-DF Calibration (ECE)",
      value: "0.0485",
      detail: "Expected Calibration Error",
    },
    {
      label: "Review Gate Detection",
      value: "65 / 114",
      detail: "errors in 137 flagged images",
    },
    {
      label: "Explainability Subset",
      value: "60",
      detail: "class-balanced test images",
    },
    {
      label: "Ensemble Grad-CAM AOPC",
      value: "0.1158",
      detail: "mean deletion AOPC",
    },
  ],
  evaluationNote:
    "Evaluation Note: Simpler baselines performed better on some metrics (such as ECF1V-inspired at 81.69% and equal-weight fusion at 81.52% accuracy compared with CCE-DF at 80.31%). This project is an academic research evaluation for veterinary decision support and is not a deployed clinical diagnosis system; clinical effectiveness has not been established.",
};

const featuredProjects: Project[] = [
  {
    ...researchProject,
    title: "DERMAVET AI",
    category: "AI RESEARCH",
    tech: "Python, PyTorch, CNN, Grad-CAM",
    image: "/projects/dermavet-ai.png",
  },
  {
    id: "1",
    title: "PERFECT MIND",
    category: "AI WELLNESS",
    tech: "React, Flask, TensorFlow, MySQL",
    projectType: "Full-Stack AI Application — 2025",
    subtitle: "AI-Powered Stress Detection System",
    description:
      "Perfect Mind is a full-stack AI-powered wellness application that combines facial-expression analysis, voice-based sentiment analysis, and an AI wellness interview. It integrates machine learning with a React interface, Flask APIs, and MySQL to support stress-history tracking.",
    keyFeatures: [
      "CNN-based facial-expression analysis for the stress detection workflow.",
      "Voice-based sentiment analysis and speech recognition.",
      "AI wellness interview powered by Google Gemini and natural language processing (NLP).",
      "Secure Flask REST APIs with JWT authentication.",
      "Interactive React dashboards for tracking stress history, backed by MySQL.",
    ],
    techList: [
      "React.js",
      "Flask",
      "Python",
      "TensorFlow",
      "CNN",
      "NLP",
      "Google Gemini",
      "Speech Recognition",
      "REST API",
      "JWT",
      "MySQL",
    ],
    researchResults: [
      {
        label: "CNN Model Test Accuracy",
        value: "90.8%",
        detail: "Facial-expression analysis component",
      },
    ],
    evaluationNote:
      "The reported 90.8% test accuracy relates to the CNN model, not the overall stress assessment or a validated clinical diagnostic outcome.",
    image: "/projects/perfect-mind.png",
    githubUrl: "https://github.com/tharu-thennakoon/stress-detection-new",
    liveUrl: "https://github.com/tharu-thennakoon/stress-detection-new",
  },
  {
    id: "2",
    title: "BRAILLEMATE",
    category: "ACCESSIBILITY",
    tech: "ML, OCR, OBR, STT/TTS",
    projectType: "Accessibility Application — October 2024 to March 2025",
    subtitle: "AI-Powered English and Sinhala Braille Communication",
    description:
      "BrailleMate is an AI-powered accessibility application supporting English and Sinhala Braille communication for visually impaired users. It integrates character and Braille recognition with speech technologies to support bidirectional communication.",
    keyFeatures: [
      "Optical Character Recognition (OCR) for recognizing printed text.",
      "Optical Braille Recognition (OBR) for recognizing Braille content.",
      "English and Sinhala Braille communication support.",
      "Speech recognition and Text-to-Speech for bidirectional communication.",
      "Presented at the Hult Prize 2025 on-campus finals as an accessibility-focused innovation.",
    ],
    techList: [
      "Machine Learning",
      "OCR",
      "OBR",
      "Speech Recognition",
      "Text-to-Speech",
    ],
    image: "/projects/braillemate.png",
    githubUrl: "https://www.sdgp.lk/project/09827619-fc7a-431e-a05d-f0938cabb249",
    liveUrl: "https://www.sdgp.lk/project/09827619-fc7a-431e-a05d-f0938cabb249",
  },
  {
    id: "3",
    title: "EVENT TICKETING",
    category: "FULL-STACK",
    tech: "Spring Boot, React, MySQL, JWT",
    projectType: "Full-Stack Application — November to December 2024",
    subtitle: "Real-Time Event Ticketing System",
    description:
      "A real-time event booking platform developed using React, Spring Boot, MySQL, and RESTful services. The application allows users to browse events and manage reservations through a responsive interface.",
    keyFeatures: [
      "Browse available events and manage event reservations.",
      "React frontend integrated with Spring Boot REST APIs.",
      "MySQL-backed event and reservation management.",
      "JWT-based authentication.",
      "Responsive user interface styled with Tailwind CSS.",
    ],
    techList: [
      "Spring Boot",
      "Java",
      "React.js",
      "MySQL",
      "REST API",
      "JWT",
      "Tailwind CSS",
    ],
    image: "/projects/event-ticketing.png",
    githubUrl: "https://github.com/tharu-thennakoon",
    liveUrl: "https://github.com/tharu-thennakoon",
  },
];

const freelanceProjects: Project[] = [
  {
    id: "4",
    title: "THE OTHER WORLD",
    category: "IMMIGRATION & STUDY ABROAD",
    tech: "WordPress, Elementor, Custom CSS, Responsive UI",
    image: "/projects/other-world.png",
    description:
      "Full-scale modern web portal developed for an international immigration and study abroad consultancy firm featuring global visa assessment flows, destination directories, and consultation bookings.",
    keyFeatures: [
      "Interactive visa eligibility assessment flow",
      "Global study abroad country guides & directories",
      "Direct appointment and consultation booking system",
    ],
    isOngoing: true,
  },
  {
    id: "5",
    title: "KEVINACOSMETICS.LK",
    category: "E-COMMERCE & BEAUTY",
    tech: "React.js, JavaScript, CSS3, State Management",
    image: "/projects/kevinacosmetics.png",
    description:
      "Responsive cosmetics e-commerce website with product listings, category navigation and modern UI components.",
    keyFeatures: [
      "Reusable React components with optimized state management",
      "Mobile-first responsive design with modern UI/UX principles",
      "Smooth category navigation and interactive shopping cart",
    ],
    isOngoing: false,
  },
  {
    id: "6",
    title: "CHICKEN SHOP POS PRO",
    category: "RETAIL & INVENTORY MANAGEMENT",
    tech: "PHP, Laravel, MySQL, Blade, JavaScript, Tailwind CSS",
    image: "/projects/chicken-shop-pos.png",
    description:
      "Complete point-of-sale and inventory control system developed for a commercial chicken shop, featuring fast order checkout, real-time stock deductions, supplier purchase tracking, and financial sales reporting.",
    keyFeatures: [
      "Rapid cashier billing terminal & barcode searching",
      "Automated real-time inventory and supplier purchase tracking",
      "Comprehensive revenue analytics & exportable PDF reports",
    ],
    isOngoing: false,
  },
];

type ProjectPopup =
  | {
      project: Project;
      mode: "hover";
      position: { left: number; top: number; width: number; maxHeight: number };
    }
  | { project: Project; mode: "pinned" };

const POPUP_ID = "work-project-details";

function getHoverPosition(rect: DOMRect, pointerX: number) {
  const margin = 12;
  const gap = 8;
  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;
  const width = Math.min(520, viewportWidth - 2 * margin);
  const maxHeight = Math.min(640, viewportHeight - 2 * margin);

  let left: number;

  if (rect.right + gap + width <= viewportWidth - margin) {
    left = rect.right + gap;
  } else if (rect.left - gap - width >= margin) {
    left = rect.left - gap - width;
  } else {
    // On narrower screens or wide freelance cards, open away from the pointer.
    left =
      pointerX < viewportWidth / 2
        ? viewportWidth - width - margin
        : margin;
  }

  const top = Math.max(
    margin,
    Math.min(rect.top, viewportHeight - maxHeight - margin)
  );

  return { left, top, width, maxHeight };
}

export default function Work() {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [currentFreelanceIndex, setCurrentFreelanceIndex] = useState(0);

  const [popup, setPopup] = useState<ProjectPopup | null>(null);
  const openTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const cancelHoverTimers = useCallback(() => {
    if (openTimer.current !== null) {
      clearTimeout(openTimer.current);
      openTimer.current = null;
    }
    if (closeTimer.current !== null) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  const closePopup = useCallback(
    (restoreFocus = false) => {
      cancelHoverTimers();
      setPopup(null);

      if (restoreFocus) {
        triggerRef.current?.focus({ preventScroll: true });
      }
      triggerRef.current = null;
    },
    [cancelHoverTimers]
  );

  const showHoverPopup = (
    project: Project,
    event: ReactPointerEvent<HTMLDivElement>
  ) => {
    if (event.pointerType !== "mouse" || popup?.mode === "pinned") return;

    cancelHoverTimers();
    if (popup?.project.id === project.id) return;

    const position = getHoverPosition(
      event.currentTarget.getBoundingClientRect(),
      event.clientX
    );

    openTimer.current = setTimeout(() => {
      openTimer.current = null;
      setPopup((current) =>
        current?.mode === "pinned"
          ? current
          : { project, mode: "hover", position }
      );
    }, 160);
  };

  const scheduleHoverClose = () => {
    cancelHoverTimers();

    closeTimer.current = setTimeout(() => {
      closeTimer.current = null;
      setPopup((current) =>
        current?.mode === "pinned" ? current : null
      );
    }, 280);
  };

  const pinProject = (project: Project, trigger: HTMLElement | null) => {
    cancelHoverTimers();
    triggerRef.current = trigger;
    setPopup({ project, mode: "pinned" });
  };

  // Ensure timers are cleaned up if the Work component is unmounted.
  useEffect(() => cancelHoverTimers, [cancelHoverTimers]);

  useEffect(() => {
    if (!popup) return;

    const isPinned = popup.mode === "pinned";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closePopup(isPinned);
        return;
      }

      // Keep keyboard focus inside the pinned modal.
      if (isPinned && event.key === "Tab") {
        const focusable = panelRef.current?.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex="0"]'
        );
        if (!focusable?.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (!first || !last) return;

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    const onPageMove = () => {
      if (!isPinned) closePopup();
    };

    const previousOverflow = document.body.style.overflow;
    let frame: number | undefined;

    if (isPinned) {
      document.body.style.overflow = "hidden";
      frame = window.requestAnimationFrame(() => closeButtonRef.current?.focus());
    }

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", onPageMove);
    window.addEventListener("resize", onPageMove);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onPageMove);
      window.removeEventListener("resize", onPageMove);

      if (isPinned) {
        document.body.style.overflow = previousOverflow;
        if (frame !== undefined) window.cancelAnimationFrame(frame);
      }
    };
  }, [popup, closePopup]);


  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  const nextFreelance = () => {
    closePopup();
    setCurrentFreelanceIndex((prev) => (prev + 1) % freelanceProjects.length);
  };

  const prevFreelance = () => {
    closePopup();
    setCurrentFreelanceIndex(
      (prev) => (prev - 1 + freelanceProjects.length) % freelanceProjects.length
    );
  };

  const activeFreelance = freelanceProjects[currentFreelanceIndex];

  return (
    <section id="work" className="py-24 bg-white relative overflow-hidden">
      {/* Background Decorative Contour Blob */}
      <div className="absolute right-0 top-1/4 w-80 h-80 pointer-events-none select-none opacity-25">
        <svg viewBox="0 0 200 200" className="w-full h-full fill-[#EFF6FF]">
          <path d="M 40,20 C 120,-10 190,40 180,120 C 170,200 110,190 40,170 C -30,150 -10,50 40,20 Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 relative z-10 space-y-20">
        {/* Section Main Header */}
        <div className="text-center space-y-3">
          <span className="text-xs sm:text-sm font-extrabold tracking-widest text-[#2563EB] uppercase">
            PORTFOLIO SHOWCASE
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0F172A] tracking-tight">
            Selected Work &amp; Projects
          </h2>
          <p className="text-sm sm:text-base text-[#64748B] max-w-2xl mx-auto font-normal">
            Software engineering, machine learning applications, and client
            solutions.
          </p>
        </div>

        {/* 1. Featured Software & AI Projects Grid */}
        <div className="space-y-8">
          <div className="flex items-center space-x-3 border-b border-slate-200/80 pb-4">
            <div className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" />
            <h3 className="text-lg sm:text-xl font-black text-[#0F172A] tracking-tight">
              Software &amp; AI Systems
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-7 lg:gap-8">
            {featuredProjects.map((project) => (
              <div
                key={project.id}
                onPointerEnter={(event) => showHoverPopup(project, event)}
                onPointerLeave={scheduleHoverClose}
                onClick={(event) => {
                  if (event.target instanceof Element && event.target.closest("a, button")) return;
                  pinProject(
                    project,
                    event.currentTarget.querySelector<HTMLElement>("[data-project-trigger]")
                  );
                }}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-md shadow-slate-100 hover:shadow-xl hover:border-[#2563EB]/40 transition-all duration-300 flex flex-col group cursor-pointer"
              >
                {/* Project Image */}
                <button
                  type="button"
                  data-project-trigger
                  onClick={(event) => {
                    event.stopPropagation();
                    pinProject(project, event.currentTarget);
                  }}
                  aria-label={`View ${project.title} details`}
                  aria-haspopup="dialog"
                  aria-expanded={popup?.project.id === project.id}
                  aria-controls={popup?.project.id === project.id ? POPUP_ID : undefined}
                  className="relative w-full aspect-16/10 bg-[#0F172A] overflow-hidden flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#2563EB]"
                >
                  {project.image && !failedImages[project.id] ? (
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={() => handleImageError(project.id)}
                    />
                  ) : (
                    <span className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-linear-to-br from-[#1E293B] to-[#0F172A] text-white">
                      <span className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-[#3B82F6] mb-3">
                        <Layers className="w-6 h-6" />
                      </span>
                      <span className="text-xs font-bold text-white tracking-wider">
                        {project.title} Preview
                      </span>
                      {project.image && (
                        <code className="text-[11px] bg-white/10 px-2 py-0.5 rounded text-[#93C5FD] mt-1 font-mono">
                          public{project.image}
                        </code>
                      )}
                    </span>
                  )}
                </button>

                {/* Card Footer Details */}
                <div className="p-6 flex items-center justify-between flex-1">
                  <div className="space-y-1.5 min-w-0 flex-1">
                    <span className="text-[11px] font-extrabold text-[#2563EB] tracking-wider uppercase bg-[#EFF6FF] px-2.5 py-0.5 rounded-md border border-[#DBEAFE]">
                      #{project.category}
                    </span>
                    <h4 className="text-lg font-black text-[#0F172A] tracking-tight group-hover:text-[#2563EB] transition-colors truncate">
                      {project.title}
                    </h4>
                    <p className="text-xs text-[#64748B] font-medium truncate">
                      {project.tech}
                    </p>
                  </div>

                  {/* Circular Arrow Button */}
                  {(project.resourcesUrl ?? project.githubUrl ?? project.liveUrl) && (
                    <a
                      href={project.resourcesUrl ?? project.githubUrl ?? project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-slate-50 border border-slate-200 text-[#0F172A] flex items-center justify-center group-hover:bg-[#2563EB] group-hover:text-white group-hover:border-[#2563EB] transition-all duration-300 shrink-0 ml-3 shadow-xs"
                      aria-label={project.resourcesLabel ?? `View ${project.title}`}
                    >
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Freelance & Client Projects Section */}
        <div className="space-y-8 pt-4">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/80 pb-4">
            <div className="flex items-center space-x-3">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <h3 className="text-lg sm:text-xl font-black text-[#0F172A] tracking-tight">
                Freelance &amp; Client Projects
              </h3>
            </div>

            <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200/80">
              <Clock className="w-3.5 h-3.5" />
              <span>Commercial Client Deliverables</span>
            </span>
          </div>

          {/* Active Freelance Project Showcase Card */}
          {activeFreelance && (
            <div className="transition-all duration-500">
              <div
                key={activeFreelance.id}
                onPointerEnter={(event) => showHoverPopup(activeFreelance, event)}
                onPointerLeave={scheduleHoverClose}
                onClick={(event) => {
                  if (event.target instanceof Element && event.target.closest("a, button")) return;
                  pinProject(
                    activeFreelance,
                    event.currentTarget.querySelector<HTMLElement>("[data-project-trigger]")
                  );
                }}
                className="bg-white rounded-3xl overflow-hidden border border-slate-200/90 shadow-lg shadow-slate-200/40 hover:shadow-2xl hover:border-[#2563EB]/50 transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 group"
              >
                {/* Left Side: Large Project Showcase Image */}
                <button
                  type="button"
                  data-project-trigger
                  onClick={(event) => {
                    event.stopPropagation();
                    pinProject(activeFreelance, event.currentTarget);
                  }}
                  aria-label={`View ${activeFreelance.title} details`}
                  aria-haspopup="dialog"
                  aria-expanded={popup?.project.id === activeFreelance.id}
                  aria-controls={popup?.project.id === activeFreelance.id ? POPUP_ID : undefined}
                  className="lg:col-span-7 relative aspect-16/10 lg:aspect-auto min-h-80 bg-[#0F172A] overflow-hidden flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#2563EB]"
                >
                  {activeFreelance.image && !failedImages[activeFreelance.id] ? (
                    <Image
                      src={activeFreelance.image}
                      alt={activeFreelance.title}
                      fill
                      sizes="(max-width: 1023px) 100vw, 60vw"
                      className="object-cover group-hover:scale-103 transition-transform duration-700"
                      onError={() => handleImageError(activeFreelance.id)}
                    />
                  ) : (
                    <span className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-linear-to-br from-[#1E293B] to-[#0F172A] text-white">
                      <span className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-[#3B82F6] mb-3">
                        {activeFreelance.id === "4" ? (
                          <Globe className="w-6 h-6" />
                        ) : activeFreelance.id === "5" ? (
                          <ShoppingBag className="w-6 h-6" />
                        ) : (
                          <Store className="w-6 h-6" />
                        )}
                      </span>
                      <span className="text-xs font-bold text-white tracking-wider">
                        {activeFreelance.title} Preview
                      </span>
                    </span>
                  )}
                </button>

                {/* Right Side: Detailed Project Specs */}
                <div className="lg:col-span-5 p-7 sm:p-9 flex flex-col justify-between space-y-6 bg-slate-50/50">
                  <div className="space-y-4">
                    {/* Status & Category Badges */}
                    <div className="flex flex-wrap items-center gap-2.5">
                      {activeFreelance.isOngoing ? (
                        <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-500 text-white text-[11px] font-extrabold tracking-wider uppercase shadow-xs">
                          <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                          <span>ONGOING PROJECT</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-blue-600 text-white text-[11px] font-extrabold tracking-wider uppercase shadow-xs">
                          <span className="w-2 h-2 rounded-full bg-white" />
                          <span>DELIVERED</span>
                        </span>
                      )}

                      <span className="text-[11px] font-extrabold text-[#2563EB] tracking-wider uppercase bg-[#EFF6FF] px-3 py-1 rounded-full border border-[#DBEAFE]">
                        FREELANCE
                      </span>
                    </div>

                    <h4 className="text-2xl sm:text-3xl font-black text-[#0F172A] tracking-tight group-hover:text-[#2563EB] transition-colors">
                      {activeFreelance.title}
                    </h4>

                    <p className="text-xs sm:text-sm font-semibold text-[#2563EB]">
                      {activeFreelance.category}
                    </p>

                    <p className="text-xs sm:text-sm text-[#475569] font-normal leading-relaxed">
                      {activeFreelance.description}
                    </p>

                    {/* Key Features List */}
                    {activeFreelance.keyFeatures && (
                      <div className="space-y-1.5 pt-1">
                        <span className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider block">
                          Key Features:
                        </span>
                        <ul className="space-y-1">
                          {activeFreelance.keyFeatures.map((feature, fIdx) => (
                            <li
                              key={fIdx}
                              className="text-xs text-[#334155] flex items-start space-x-2"
                            >
                              <span className="text-[#2563EB] font-bold shrink-0 mt-0.5">
                                ✔
                              </span>
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div className="space-y-3 pt-4 border-t border-slate-200">
                    <div className="space-y-1">
                      <span className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider">
                        Technologies Used:
                      </span>
                      <p className="text-xs text-[#0F172A] font-semibold">
                        {activeFreelance.tech}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <span className="text-xs text-[#64748B] font-medium flex items-center space-x-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                        <span>Commercial Client Deliverable</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Navigator Controls */}
          <div className="flex items-center justify-center pt-2">
            <div className="inline-flex items-center space-x-4 bg-white px-5 py-2.5 rounded-full border border-slate-200 shadow-md shadow-slate-100">
              {/* Previous Button */}
              <button
                type="button"
                onClick={prevFreelance}
                className="w-9 h-9 rounded-full bg-slate-50 border border-slate-200 text-[#0F172A] flex items-center justify-center hover:bg-[#2563EB] hover:text-white hover:border-[#2563EB] transition-all duration-200 shadow-xs cursor-pointer"
                aria-label="Previous Freelance Project"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {/* Dot Navigator Indicators & Counter */}
              <div className="flex items-center space-x-2 px-2">
                {freelanceProjects.map((project, dotIdx) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => {
                      closePopup();
                      setCurrentFreelanceIndex(dotIdx);
                    }}
                    className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                      dotIdx === currentFreelanceIndex
                        ? "w-7 bg-[#2563EB]"
                        : "w-2.5 bg-slate-300 hover:bg-slate-400"
                    }`}
                    aria-label={`Go to slide ${dotIdx + 1}`}
                    aria-current={dotIdx === currentFreelanceIndex ? "true" : undefined}
                  />
                ))}
              </div>

              <span className="text-xs font-extrabold text-[#0F172A] tracking-wider font-mono">
                {String(currentFreelanceIndex + 1).padStart(2, "0")} /{" "}
                {String(freelanceProjects.length).padStart(2, "0")}
              </span>

              {/* Next Button */}
              <button
                type="button"
                onClick={nextFreelance}
                className="w-9 h-9 rounded-full bg-slate-50 border border-slate-200 text-[#0F172A] flex items-center justify-center hover:bg-[#2563EB] hover:text-white hover:border-[#2563EB] transition-all duration-200 shadow-xs cursor-pointer"
                aria-label="Next Freelance Project"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Shared project details popup. Hover to preview; click or tap to pin. */}
      {popup &&
        createPortal(
          <div
            className={
              popup.mode === "pinned"
                ? "fixed inset-0 z-[1000] flex items-center justify-center bg-slate-950/45 px-4 py-6 backdrop-blur-[2px]"
                : "fixed inset-0 z-[1000] pointer-events-none"
            }
            onClick={(event) => {
              if (
                popup.mode === "pinned" &&
                event.target === event.currentTarget
              ) {
                closePopup(true);
              }
            }}
          >
            <div
              ref={panelRef}
              id={POPUP_ID}
              role="dialog"
              aria-modal={popup.mode === "pinned" ? true : undefined}
              aria-labelledby="work-project-details-title"
              onPointerEnter={cancelHoverTimers}
              onPointerLeave={scheduleHoverClose}
              style={
                popup.mode === "hover"
                  ? {
                      position: "fixed",
                      left: popup.position.left,
                      top: popup.position.top,
                      width: popup.position.width,
                      maxHeight: popup.position.maxHeight,
                    }
                  : undefined
              }
              className={`pointer-events-auto flex flex-col rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/20 overflow-hidden ${
                popup.mode === "pinned"
                  ? "w-full max-w-3xl max-h-[88dvh]"
                  : ""
              }`}
            >
              {/* Popup header */}
              <div className="shrink-0 flex items-start justify-between gap-4 border-b border-slate-200 bg-white p-5 sm:p-6">
                <div className="min-w-0 space-y-2">
                  <span className="inline-block rounded-md bg-[#EFF6FF] border border-[#DBEAFE] px-2.5 py-1 text-[11px] font-bold tracking-wide text-[#2563EB]">
                    {popup.project.category}
                  </span>
                  <h3
                    id="work-project-details-title"
                    className="text-xl sm:text-2xl font-black tracking-tight text-[#0F172A]"
                  >
                    {popup.project.title}
                  </h3>
                  {popup.project.subtitle && (
                    <p className="text-sm font-medium leading-relaxed text-[#475569]">
                      {popup.project.subtitle}
                    </p>
                  )}
                  {popup.project.projectType && (
                    <p className="text-xs font-semibold text-[#2563EB]">
                      {popup.project.projectType}
                    </p>
                  )}
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => closePopup(popup.mode === "pinned")}
                  aria-label="Close project details"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 text-[#475569] hover:bg-slate-100 hover:text-[#0F172A] focus-visible:outline-2 focus-visible:outline-[#2563EB] transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Scrollable full details */}
              <div
                tabIndex={popup.mode === "pinned" ? 0 : undefined}
                aria-label="Project information"
                className="min-h-0 overflow-y-auto overscroll-contain p-5 sm:p-6 space-y-6 focus-visible:outline-2 focus-visible:outline-[#2563EB]"
              >
                {(popup.project.status || popup.project.isOngoing !== undefined) && (
                  <div className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs sm:text-sm leading-relaxed text-emerald-800">
                    <Clock className="h-4 w-4 shrink-0 mt-0.5" />
                    <span>
                      {popup.project.status ??
                        (popup.project.isOngoing ? "Ongoing project" : "Delivered project")}
                    </span>
                  </div>
                )}

                {(popup.project.descriptionParagraphs?.length || popup.project.description) && (
                  <div className="space-y-2.5">
                    <h4 className="text-sm font-bold text-[#0F172A]">
                      Project Overview
                    </h4>
                    {(
                      popup.project.descriptionParagraphs ??
                      (popup.project.description ? [popup.project.description] : [])
                    ).map((paragraph, index) => (
                      <p
                        key={index}
                        className="text-sm leading-relaxed text-[#475569]"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                )}

                {!!popup.project.keyFeatures?.length && (
                  <div className="space-y-3">
                    <h4 className="text-sm font-bold text-[#0F172A]">
                      Key Features
                    </h4>
                    <ul className="space-y-2.5">
                      {popup.project.keyFeatures.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#475569]"
                        >
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF] text-xs font-bold text-[#2563EB]">
                            ✓
                          </span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {!!popup.project.researchResults?.length && (
                  <div className="space-y-3">
                    <h4 className="text-sm font-bold text-[#0F172A]">
                      Results &amp; Evaluation
                    </h4>
                    <div className="grid grid-cols-2 gap-3">
                      {popup.project.researchResults.map((metric) => (
                        <div
                          key={metric.label}
                          className="min-w-0 rounded-xl border border-slate-200 bg-slate-50 p-3 sm:p-4"
                        >
                          <p className="text-lg sm:text-xl font-black text-[#2563EB]">
                            {metric.value}
                          </p>
                          <p className="mt-1 text-xs font-semibold leading-snug text-[#0F172A]">
                            {metric.label}
                          </p>
                          {metric.detail && (
                            <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                              {metric.detail}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                    {popup.project.evaluationNote && (
                      <p className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-xs leading-relaxed text-[#475569]">
                        {popup.project.evaluationNote}
                      </p>
                    )}
                  </div>
                )}

                <div className="space-y-3 border-t border-slate-200 pt-4">
                  <h4 className="text-sm font-bold text-[#0F172A]">
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {(
                      popup.project.techList ??
                      popup.project.tech.split(",").map((technology) => technology.trim())
                    ).filter(Boolean).map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md border border-[#DBEAFE] bg-[#EFF6FF] px-2.5 py-1.5 text-xs font-medium text-[#2563EB]"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Keep the project link visible while scrolling. */}
              {(popup.project.resourcesUrl ??
                popup.project.githubUrl ??
                popup.project.liveUrl) && (
                <div className="shrink-0 border-t border-slate-200 bg-white p-4 sm:px-6">
                  <a
                    href={
                      popup.project.resourcesUrl ??
                      popup.project.githubUrl ??
                      popup.project.liveUrl
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 py-3 text-sm font-bold text-white hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] transition-colors"
                  >
                    {popup.project.resourcesLabel ?? "View Project"}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              )}
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}

import React, { useState, useEffect, useRef } from 'react';

const solutionGroups = [
  {
    title: "Digital Marketing Services",
    subtitle: "Drive traffic, generate leads, and boost ROI",
    solutions: [
      {
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <circle cx="11" cy="11" r="8"/>
            <path d="M21 21l-4.35-4.35"/>
          </svg>
        ),
        title: "SEO Optimization",
        description: "Improve search rankings and organic traffic with data-driven SEO strategies and technical optimization.",
        gradient: "from-blue-500 via-cyan-500 to-teal-400",
        glowColor: "rgba(59, 130, 246, 0.4)",
        link: "/digital-marketing",
        category: "Digital Marketing",
        categoryDesc: "Drive traffic, generate leads, and boost ROI"
      },
      {
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
          </svg>
        ),
        title: "PPC Advertising",
        description: "Targeted ads with measurable ROI through strategic campaign management and conversion optimization.",
        gradient: "from-orange-500 via-amber-500 to-yellow-400",
        glowColor: "rgba(249, 115, 22, 0.4)",
        link: "/digital-marketing",
        category: "Digital Marketing",
        categoryDesc: "Drive traffic, generate leads, and boost ROI"
      },
      {
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
          </svg>
        ),
        title: "Social Media Marketing",
        description: "Build brand presence across platforms with engaging content and strategic social media campaigns.",
        gradient: "from-pink-500 via-rose-500 to-red-400",
        glowColor: "rgba(236, 72, 153, 0.4)",
        link: "/digital-marketing",
        category: "Digital Marketing",
        categoryDesc: "Drive traffic, generate leads, and boost ROI"
      },
      {
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14,2 14,8 20,8"/>
          </svg>
        ),
        title: "Content Marketing",
        description: "Engaging content that converts visitors into customers with compelling storytelling and strategic distribution.",
        gradient: "from-purple-500 via-indigo-500 to-blue-400",
        glowColor: "rgba(168, 85, 247, 0.4)",
        link: "/digital-marketing",
        category: "Digital Marketing",
        categoryDesc: "Drive traffic, generate leads, and boost ROI"
      },
    ]
  },
  {
    title: "Cloud & Hosting Services",
    subtitle: "Scalable, secure cloud infrastructure solutions",
    solutions: [
      {
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>
            <path d="M12 14l-3 3m0 0l3 3m-3-3h6"/>
          </svg>
        ),
        title: "Azure Migration",
        description: "Seamless cloud migration and management",
        gradient: "from-blue-600 via-cyan-500 to-blue-400",
        glowColor: "rgba(37, 99, 235, 0.4)",
        link: "/cloud-solutions",
        category: "Cloud & Hosting Services",
        categoryDesc: "Scalable, secure cloud infrastructure solutions"
      },
      {
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
            <path d="M8 21h8M12 17v4"/>
            <path d="M7 7h10M7 11h10"/>
          </svg>
        ),
        title: "AWS Solutions",
        description: "Comprehensive Amazon Web Services",
        gradient: "from-orange-500 via-yellow-500 to-amber-400",
        glowColor: "rgba(249, 115, 22, 0.4)",
        link: "/cloud-solutions",
        category: "Cloud & Hosting Services",
        categoryDesc: "Scalable, secure cloud infrastructure solutions"
      },
      {
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L2 7v10c0 5.55 3.84 9.74 9 11 5.16-1.26 9-5.45 9-11V7l-10-5z"/>
            <path d="M9 12l2 2 4-4"/>
          </svg>
        ),
        title: "Google Cloud",
        description: "Google Cloud Platform optimization",
        gradient: "from-red-500 via-yellow-500 to-green-500",
        glowColor: "rgba(239, 68, 68, 0.4)",
        link: "/cloud-solutions",
        category: "Cloud & Hosting Services",
        categoryDesc: "Scalable, secure cloud infrastructure solutions"
      },
      {
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            <circle cx="12" cy="9" r="2"/>
            <path d="M12 11v6"/>
          </svg>
        ),
        title: "Backup & DR",
        description: "Data protection and disaster recovery",
        gradient: "from-cyan-500 via-blue-500 to-indigo-500",
        glowColor: "rgba(6, 182, 212, 0.4)",
        link: "/cloud-solutions",
        category: "Cloud & Hosting Services",
        categoryDesc: "Scalable, secure cloud infrastructure solutions"
      },
    ]
  },
  {
    title: "Cybersecurity Services",
    subtitle: "Comprehensive security solutions and compliance",
    solutions: [
      {
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L2 7v10c0 5.55 3.84 9.74 9 11 5.16-1.26 9-5.45 9-11V7l-10-5z"/>
            <path d="M12 8v4M12 16h.01"/>
          </svg>
        ),
        title: "VAPT Testing",
        description: "Vulnerability assessment and penetration testing",
        gradient: "from-blue-600 via-indigo-600 to-blue-500",
        glowColor: "rgba(37, 99, 235, 0.4)",
        link: "/cybersecurity-services",
        category: "Cybersecurity Services",
        categoryDesc: "Comprehensive security solutions and compliance"
      },
      {
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <circle cx="12" cy="12" r="3"/>
            <path d="M12 1v6m0 6v6M5.64 5.64l4.24 4.24m4.24 4.24l4.24 4.24M1 12h6m6 0h6M5.64 18.36l4.24-4.24m4.24-4.24l4.24-4.24"/>
          </svg>
        ),
        title: "SOC Services",
        description: "24/7 security operations center monitoring",
        gradient: "from-cyan-600 via-blue-600 to-indigo-500",
        glowColor: "rgba(8, 145, 178, 0.4)",
        link: "/cybersecurity-services",
        category: "Cybersecurity Services",
        categoryDesc: "Comprehensive security solutions and compliance"
      },
      {
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L2 7v10c0 5.55 3.84 9.74 9 11 5.16-1.26 9-5.45 9-11V7l-10-5z"/>
            <circle cx="12" cy="9" r="1"/>
            <path d="M12 10v6"/>
          </svg>
        ),
        title: "SIEM Solutions",
        description: "Security information and event management",
        gradient: "from-indigo-600 via-purple-600 to-blue-600",
        glowColor: "rgba(79, 70, 229, 0.4)",
        link: "/cybersecurity-services",
        category: "Cybersecurity Services",
        categoryDesc: "Comprehensive security solutions and compliance"
      },
      {
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14,2 14,8 20,8"/>
            <path d="M9 15l2 2 4-4"/>
          </svg>
        ),
        title: "Compliance",
        description: "ISO 27001, SOX, GDPR compliance support",
        gradient: "from-blue-500 via-cyan-500 to-teal-500",
        glowColor: "rgba(59, 130, 246, 0.4)",
        link: "/cybersecurity-services",
        category: "Cybersecurity Services",
        categoryDesc: "Comprehensive security solutions and compliance"
      },
    ]
  },
  {
    title: "Core Technology Solutions",
    subtitle: "Comprehensive IT infrastructure and development services",
    solutions: [
      {
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L2 7v10c0 5.55 3.84 9.74 9 11 5.16-1.26 9-5.45 9-11V7l-10-5z"/>
            <path d="M12 8v8M8 12h8"/>
          </svg>
        ),
        title: "Digital Transformation & Consulting",
        description: "Digital strategy, business optimization, and change management solutions to modernize your operations and drive sustainable growth.",
        gradient: "from-purple-600 via-blue-600 to-cyan-500",
        glowColor: "rgba(147, 51, 234, 0.4)",
        link: "/digital-marketing",
        category: "Technology Consulting",
        categoryDesc: "Transform your business with strategic digital solutions"
      },
      {
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L2 7v10c0 5.55 3.84 9.74 9 11 5.16-1.26 9-5.45 9-11V7l-10-5z"/>
            <circle cx="12" cy="10" r="3"/>
            <path d="M7 19.07C8.46 20.65 10.18 21.5 12 21.5s3.54-.85 5-2.43"/>
          </svg>
        ),
        title: "Cybersecurity Services",
        description: "Security assessment, managed services, and compliance management to protect your digital assets and maintain regulatory standards.",
        gradient: "from-red-500 via-pink-500 to-rose-400",
        glowColor: "rgba(239, 68, 68, 0.4)",
        link: "/cybersecurity-services",
        category: "Security Solutions",
        categoryDesc: "Protect your digital assets with advanced security"
      },
      {
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>
          </svg>
        ),
        title: "Cloud Solutions & Infrastructure",
        description: "Cloud migration, multi-cloud management, and infrastructure as code to optimize your technology stack and reduce operational costs.",
        gradient: "from-blue-500 via-teal-500 to-green-400",
        glowColor: "rgba(59, 130, 246, 0.4)",
        link: "/cloud-solutions",
        category: "Cloud Infrastructure",
        categoryDesc: "Scale seamlessly with cutting-edge cloud technology"
      },
      {
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
            <polyline points="7.5,4.21 12,6.81 16.5,4.21"/>
            <polyline points="7.5,19.79 7.5,14.6 3,12"/>
            <polyline points="21,12 16.5,14.6 16.5,19.79"/>
          </svg>
        ),
        title: "Enterprise Solutions",
        description: "Application development, system integration, and DevOps automation to streamline your business processes and enhance productivity.",
        gradient: "from-orange-500 via-amber-500 to-yellow-400",
        glowColor: "rgba(249, 115, 22, 0.4)",
        link: "/enterprise-solutions",
        category: "Enterprise Development",
        categoryDesc: "Build robust solutions for enterprise-scale operations"
      },
    ]
  },
  {
    title: "Advanced Services",
    subtitle: "AI, analytics, and specialized IT services",
    solutions: [
      {
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M9 12l2 2 4-4"/>
            <path d="M21 12c.552 0 1-.448 1-1V5c0-.552-.448-1-1-1H3c-.552 0-1 .448-1 1v6c0 .552.448 1 1 1h18zM21 14H3c-.552 0-1 .448-1 1v4c0 .552.448 1 1 1h18c.552 0 1-.448 1-1v-4c0-.552-.448-1-1-1z"/>
          </svg>
        ),
        title: "AI & Data Analytics",
        description: "Artificial intelligence, machine learning, and business intelligence solutions to unlock insights and automate decision-making processes.",
        gradient: "from-indigo-600 via-purple-600 to-pink-500",
        glowColor: "rgba(99, 102, 241, 0.4)",
        link: "/ai-data-analytics",
        category: "AI & Analytics",
        categoryDesc: "Unlock insights with intelligent data solutions"
      },
      {
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            <path d="M9 12l2 2 4-4"/>
          </svg>
        ),
        title: "Managed Services",
        description: "24/7 monitoring, support, and disaster recovery solutions to ensure your systems run smoothly and your business stays operational.",
        gradient: "from-emerald-500 via-teal-500 to-cyan-400",
        glowColor: "rgba(16, 185, 129, 0.4)",
        link: "/managed-services",
        category: "Managed IT Services",
        categoryDesc: "Ensure seamless operations with expert management"
      },
      {
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
            <circle cx="9" cy="7" r="4"/>
            <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
          </svg>
        ),
        title: "IT Augmentation",
        description: "Scale your tech teams with global talent to accelerate project delivery and fill critical skill gaps in your organization.",
        gradient: "from-violet-600 via-fuchsia-500 to-pink-400",
        glowColor: "rgba(139, 92, 246, 0.4)",
        link: "/it-augmentation",
        category: "Talent Solutions",
        categoryDesc: "Augment your teams with world-class IT talent"
      },
      {
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
            <line x1="8" y1="21" x2="16" y2="21"/>
            <line x1="12" y1="17" x2="12" y2="21"/>
          </svg>
        ),
        title: "IT Support",
        description: "Comprehensive technical support and helpdesk services to keep your team productive and systems running smoothly.",
        gradient: "from-cyan-500 via-blue-500 to-indigo-400",
        glowColor: "rgba(6, 182, 212, 0.4)",
        link: "/managed-services",
        category: "Technical Support",
        categoryDesc: "Get expert support for uninterrupted productivity"
      },
    ]
  }
];

const solutions = solutionGroups.flatMap(group => group.solutions);

interface SolutionCardProps {
  solution: typeof solutions[0];
  index: number;
  isGrid?: boolean;
  onHover?: (category: string, desc: string) => void;
  onLeave?: () => void;
}

const SolutionCard: React.FC<SolutionCardProps> = ({ solution, index, isGrid = false, onHover, onLeave }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePosition({ x, y });
  };

  const handleCardClick = () => {
    window.location.href = solution.link;
  };

  return (
    <div
      className="solution-card group"
      style={{
        minWidth: isGrid ? 'auto' : '380px',
        width: isGrid ? '100%' : 'auto',
        height: '500px',
        background: 'rgba(15, 23, 42, 0.95)',
        backdropFilter: 'blur(20px)',
        borderRadius: '32px',
        padding: '40px 32px',
        position: 'relative',
        overflow: 'hidden',
        cursor: 'pointer',
        border: '1px solid rgba(148, 163, 184, 0.1)',
        transition: 'all 0.8s cubic-bezier(0.23, 1, 0.32, 1)',
        transform: isHovered ? 'translateY(-20px) scale(1.05)' : 'translateY(0) scale(1)',
        boxShadow: isHovered 
          ? `0 40px 80px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(148, 163, 184, 0.2), 0 0 60px ${solution.glowColor}`
          : '0 20px 40px rgba(0, 0, 0, 0.2), 0 0 0 1px rgba(148, 163, 184, 0.1)',
        animationDelay: `${index * 0.2}s`,
      }}
      onMouseEnter={() => {
        setIsHovered(true);
        if (onHover && solution.category && solution.categoryDesc) {
          onHover(solution.category, solution.categoryDesc);
        }
      }}
      onMouseLeave={() => {
        setIsHovered(false);
        if (onLeave) {
          onLeave();
        }
      }}
      onMouseMove={handleMouseMove}
      onClick={handleCardClick}
    >
      {/* Animated gradient overlay */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, ${solution.glowColor}, transparent 50%)`,
          borderRadius: '32px',
        }}
      />

      {/* Animated border */}
      <div
        className="absolute inset-0 rounded-[32px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000"
        style={{
          background: `linear-gradient(45deg, ${solution.glowColor}, transparent, ${solution.glowColor})`,
          padding: '2px',
          mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          maskComposite: 'xor',
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
        }}
      />

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full opacity-0 group-hover:opacity-60"
            style={{
              left: `${20 + i * 15}%`,
              top: `${10 + i * 12}%`,
              animation: isHovered ? `float-particle-${i} 3s ease-in-out infinite` : 'none',
              animationDelay: `${i * 0.3}s`,
            }}
          />
        ))}
      </div>

      {/* Icon container with advanced effects */}
      <div
        className="relative mb-8"
        style={{
          width: '100px',
          height: '100px',
          borderRadius: '28px',
          background: `linear-gradient(135deg, ${solution.gradient.replace('from-', '').replace('via-', '').replace('to-', '').split(' ').map(color => {
            const colorMap: { [key: string]: string } = {
              'purple-600': '#9333ea', 'blue-600': '#2563eb', 'cyan-600': '#0891b2', 'cyan-500': '#06b6d4',
              'red-500': '#ef4444', 'pink-500': '#ec4899', 'rose-400': '#fb7185',
              'blue-500': '#3b82f6', 'blue-400': '#60a5fa', 'teal-500': '#14b8a6', 'green-400': '#4ade80', 'green-500': '#22c55e',
              'orange-500': '#f97316', 'amber-500': '#f59e0b', 'amber-400': '#fbbf24', 'yellow-500': '#eab308', 'yellow-400': '#facc15',
              'indigo-600': '#4f46e5', 'indigo-500': '#6366f1', 'emerald-500': '#10b981', 'cyan-400': '#22d3ee',
              'violet-600': '#8b5cf6', 'fuchsia-500': '#d946ef', 'pink-400': '#f472b6',
            };
            return colorMap[color] || '#3b82f6';
          }).join(', ')})`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'all 0.8s cubic-bezier(0.23, 1, 0.32, 1)',
          transform: isHovered ? 'scale(1.2) rotate(360deg)' : 'scale(1) rotate(0deg)',
          boxShadow: isHovered 
            ? `0 20px 60px ${solution.glowColor}, inset 0 0 20px rgba(255, 255, 255, 0.1)`
            : `0 15px 40px ${solution.glowColor}`,
        }}
      >
        <div
          style={{
            width: '60px',
            height: '60px',
            color: 'white',
            transition: 'all 0.6s ease',
            transform: isHovered ? 'scale(1.1)' : 'scale(1)',
            filter: 'drop-shadow(0 4px 8px rgba(0, 0, 0, 0.3))',
          }}
        >
          {solution.icon}
        </div>

        {/* Rotating ring */}
        <div
          className="absolute inset-0 rounded-[28px] border-2 border-white/20"
          style={{
            animation: isHovered ? 'spin 2s linear infinite' : 'none',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10">
        <h3
          className="text-2xl font-bold mb-6 leading-tight"
          style={{
            color: isHovered ? '#f1f5f9' : '#e2e8f0',
            transition: 'all 0.6s ease',
            textShadow: isHovered ? '0 0 20px rgba(255, 255, 255, 0.3)' : 'none',
          }}
        >
          {solution.title}
        </h3>

        <p
          className="text-base leading-relaxed mb-8"
          style={{
            color: isHovered ? '#cbd5e1' : '#94a3b8',
            transition: 'all 0.6s ease',
          }}
        >
          {solution.description}
        </p>

        {/* CTA Button */}
        <button
          className="inline-flex items-center px-8 py-4 rounded-full font-semibold text-base transition-all duration-600 relative overflow-hidden"
          style={{
            background: isHovered 
              ? `linear-gradient(135deg, ${solution.gradient.replace('from-', '').replace('via-', '').replace('to-', '').split(' ').map(color => {
                  const colorMap: { [key: string]: string } = {
                    'purple-600': '#9333ea', 'blue-600': '#2563eb', 'cyan-500': '#06b6d4',
                    'red-500': '#ef4444', 'pink-500': '#ec4899', 'rose-400': '#fb7185',
                    'blue-500': '#3b82f6', 'teal-500': '#14b8a6', 'green-400': '#4ade80',
                    'orange-500': '#f97316', 'amber-500': '#f59e0b', 'yellow-400': '#facc15',
                    'indigo-600': '#4f46e5', 'emerald-500': '#10b981', 'cyan-400': '#22d3ee',
                    'violet-600': '#8b5cf6', 'fuchsia-500': '#d946ef', 'pink-400': '#f472b6',
                  };
                  return colorMap[color] || '#3b82f6';
                }).join(', ')})`
              : 'rgba(148, 163, 184, 0.1)',
            color: isHovered ? 'white' : '#e2e8f0',
            border: `2px solid ${isHovered ? 'transparent' : 'rgba(148, 163, 184, 0.2)'}`,
            transform: isHovered ? 'translateX(8px)' : 'translateX(0)',
            boxShadow: isHovered ? `0 10px 30px ${solution.glowColor}` : 'none',
          }}
          onClick={(e) => {
            e.stopPropagation();
            handleCardClick();
          }}
        >
          Explore Solution
          <span
            className="ml-3 transition-transform duration-600"
            style={{
              transform: isHovered ? 'translateX(4px)' : 'translateX(0)',
            }}
          >
            →
          </span>
        </button>
      </div>
    </div>
  );
};

interface InsightCardsProps {
  title?: string;
  highlightedWord?: string;
  displayMode?: 'scroll' | 'carousel';
}

const InsightCards: React.FC<InsightCardsProps> = ({ 
  title = "Services We",
  highlightedWord = "Provide",
  displayMode = 'carousel'
}) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isAutoScrollPaused, setIsAutoScrollPaused] = useState(false);
  const [currentGroupIndex, setCurrentGroupIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState("Digital Marketing");
  const [activeCategoryDesc, setActiveCategoryDesc] = useState("Drive traffic, generate leads, and boost ROI");
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const currentGroup = solutionGroups[currentGroupIndex];

  const handleNext = () => {
    setCurrentGroupIndex((prev) => (prev + 1) % solutionGroups.length);
  };

  const handlePrev = () => {
    setCurrentGroupIndex((prev) => (prev - 1 + solutionGroups.length) % solutionGroups.length);
  };

  const handleCardHover = (category: string, desc: string) => {
    if (displayMode === 'scroll') {
      setActiveCategory(category);
      setActiveCategoryDesc(desc);
    }
  };

  const handleCardLeave = () => {
    if (displayMode === 'scroll') {
      setActiveCategory("Digital Marketing");
      setActiveCategoryDesc("Drive traffic, generate leads, and boost ROI");
    }
  };

  useEffect(() => {
    if (displayMode === 'carousel') {
      setActiveCategory(currentGroup.title);
      setActiveCategoryDesc(currentGroup.subtitle);
    }
  }, [currentGroupIndex, displayMode, currentGroup]);

  useEffect(() => {
    const interval = setInterval(() => {
      setScrollProgress(prev => (prev + 0.1) % 100);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const handleManualScroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 450;
      const currentScroll = scrollContainerRef.current.scrollLeft;
      const newScroll = direction === 'left' 
        ? currentScroll - scrollAmount 
        : currentScroll + scrollAmount;
      
      scrollContainerRef.current.scrollTo({
        left: newScroll,
        behavior: 'smooth'
      });
    }
  };

  const toggleAutoScroll = () => {
    setIsAutoScrollPaused(!isAutoScrollPaused);
  };

  return (
    <>
      <style>{`
        @keyframes float-particle-0 {
          0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.6; }
          50% { transform: translateY(-15px) rotate(180deg); opacity: 1; }
        }
        @keyframes float-particle-1 {
          0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.4; }
          50% { transform: translateY(-20px) rotate(-180deg); opacity: 0.8; }
        }
        @keyframes float-particle-2 {
          0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.5; }
          50% { transform: translateY(-12px) rotate(90deg); opacity: 0.9; }
        }
        @keyframes float-particle-3 {
          0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.3; }
          50% { transform: translateY(-18px) rotate(-90deg); opacity: 0.7; }
        }
        @keyframes float-particle-4 {
          0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.6; }
          50% { transform: translateY(-14px) rotate(270deg); opacity: 1; }
        }
        @keyframes float-particle-5 {
          0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.4; }
          50% { transform: translateY(-16px) rotate(-270deg); opacity: 0.8; }
        }

        @keyframes slideInDown {
          from { opacity: 0; transform: translateY(-60px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes slideInUp {
          from { opacity: 0; transform: translateY(60px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes autoScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(-380px * 7 - 8px * 6)); }
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.3); }
          50% { box-shadow: 0 0 40px rgba(59, 130, 246, 0.6); }
        }

        @keyframes fadeInScale {
          from { 
            opacity: 0; 
            transform: scale(0.9);
          }
          to { 
            opacity: 1; 
            transform: scale(1);
          }
        }

        .solutions-scroll {
          animation: autoScroll 42s linear infinite;
        }

        .solutions-scroll:hover,
        .solutions-scroll.paused {
          animation-play-state: paused;
        }

        .solutions-scroll::-webkit-scrollbar {
          display: none;
        }

        .solution-card {
          animation: slideInUp 0.8s ease-out both;
        }

        .category-content {
          animation: fadeInScale 0.5s ease-out;
        }
      `}</style>

      <div
        className="min-h-screen overflow-x-hidden relative"
        style={{
          fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          background: '#0D0D0D',
        }}
      >
        <div className="relative z-10 py-10 md:py-14">
          {/* Header */}
          <div className="text-center mb-20 px-8">
            <>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8">
                <span className="text-white">{title} </span>
                <span className="text-primary">{highlightedWord}</span>
              </h2>
              <div className="w-20 h-1 bg-primary mx-auto mb-10"></div>
              
              {/* Dynamic Subtitle and Description */}
              <div className="category-content" key={activeCategory}>
                <h3 
                  className="text-2xl md:text-3xl font-bold mb-4 bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent"
                  style={{
                    animation: 'fadeInScale 0.5s ease-out',
                  }}
                >
                  {activeCategory}
                </h3>
                
                <p
                  className="text-lg md:text-xl max-w-3xl mx-auto leading-relaxed"
                  style={{
                    color: '#94a3b8',
                    animation: 'fadeInScale 0.5s ease-out 0.1s both',
                  }}
                >
                  {activeCategoryDesc}
                </p>
              </div>
            </>
          </div>

          <div className="relative overflow-hidden py-12">
            {displayMode === 'carousel' ? (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-8 max-w-[1800px] mx-auto transition-all duration-500">
                  {currentGroup.solutions.map((solution, index) => (
                    <SolutionCard 
                      key={index} 
                      solution={solution} 
                      index={index} 
                      isGrid={true}
                      onHover={handleCardHover}
                      onLeave={handleCardLeave}
                    />
                  ))}
                </div>
                
                {/* Navigation Arrows */}
                <div className="flex justify-center items-center gap-8 mt-12">
                  <button
                    onClick={handlePrev}
                    className="group flex items-center justify-center w-16 h-16 rounded-full transition-all duration-500 hover:scale-110 active:scale-95"
                    style={{
                      background: 'linear-gradient(135deg, rgba(147, 51, 234, 0.2), rgba(59, 130, 246, 0.2))',
                      border: '2px solid rgba(147, 51, 234, 0.3)',
                      color: '#e2e8f0',
                      backdropFilter: 'blur(20px)',
                      boxShadow: '0 8px 32px rgba(147, 51, 234, 0.2)',
                    }}
                  >
                    <svg 
                      width="24" 
                      height="24" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2.5" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                      className="group-hover:scale-110 transition-transform duration-300"
                    >
                      <polyline points="15,18 9,12 15,6"></polyline>
                    </svg>
                  </button>

                  {/* Dots indicator */}
                  <div className="flex gap-3">
                    {solutionGroups.map((_, index) => (
                      <div
                        key={index}
                        onClick={() => setCurrentGroupIndex(index)}
                        className="cursor-pointer transition-all duration-300"
                        style={{
                          width: currentGroupIndex === index ? '32px' : '12px',
                          height: '12px',
                          borderRadius: '6px',
                          background: currentGroupIndex === index 
                            ? 'linear-gradient(135deg, #9333ea, #3b82f6)' 
                            : 'rgba(148, 163, 184, 0.3)',
                        }}
                      />
                    ))}
                  </div>

                  <button
                    onClick={handleNext}
                    className="group flex items-center justify-center w-16 h-16 rounded-full transition-all duration-500 hover:scale-110 active:scale-95"
                    style={{
                      background: 'linear-gradient(135deg, rgba(147, 51, 234, 0.2), rgba(59, 130, 246, 0.2))',
                      border: '2px solid rgba(147, 51, 234, 0.3)',
                      color: '#e2e8f0',
                      backdropFilter: 'blur(20px)',
                      boxShadow: '0 8px 32px rgba(147, 51, 234, 0.2)',
                    }}
                  >
                    <svg 
                      width="24" 
                      height="24" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2.5" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                      className="group-hover:scale-110 transition-transform duration-300"
                    >
                      <polyline points="9,18 15,12 9,6"></polyline>
                    </svg>
                  </button>
                </div>
              </>
            ) : (
              <div className="solutions-scroll flex gap-8 px-8">
                {solutions.map((solution, index) => (
                  <SolutionCard 
                    key={index} 
                    solution={solution} 
                    index={index} 
                    isGrid={false}
                    onHover={handleCardHover}
                    onLeave={handleCardLeave}
                  />
                ))}
                
                {solutions.map((solution, index) => (
                  <SolutionCard 
                    key={`duplicate-${index}`} 
                    solution={solution} 
                    index={index} 
                    isGrid={false}
                    onHover={handleCardHover}
                    onLeave={handleCardLeave}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default InsightCards;

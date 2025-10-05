import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const services = [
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
  },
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
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
        <polyline points="22 4 12 14.01 9 11.01"/>
      </svg>
    ),
    title: "Quality Assurance & Testing",
    description: "Comprehensive testing services including automation, performance testing, and quality management to ensure reliable software delivery.",
    gradient: "from-sky-500 via-blue-500 to-indigo-500",
    glowColor: "rgba(14, 165, 233, 0.4)",
    link: "/quality-assurance",
  },
];

const ServiceCard: React.FC<{ service: typeof services[0]; index: number }> = ({ service, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleCardClick = () => {
    window.location.href = service.link;
  };

  return (
    <div
      className="group"
      style={{
        minWidth: 'calc(25% - 24px)',
        height: '500px',
        background: 'rgba(15, 23, 42, 0.95)',
        backdropFilter: 'blur(20px)',
        borderRadius: '32px',
        padding: '40px 32px',
        position: 'relative',
        overflow: 'hidden',
        cursor: 'pointer',
        border: isHovered ? `2px solid ${service.glowColor}` : '2px solid rgba(148, 163, 184, 0.1)',
        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        transform: isHovered ? 'scale(1.02)' : 'scale(1)',
        boxShadow: isHovered 
          ? `0 10px 30px -10px ${service.glowColor}`
          : '0 4px 12px rgba(0, 0, 0, 0.1)',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleCardClick}
    >
      {/* Animated gradient overlay */}
      <div
        className="absolute inset-0 rounded-[32px] opacity-0 group-hover:opacity-100 transition-all duration-500"
        style={{
          background: `linear-gradient(135deg, ${service.glowColor}, transparent, ${service.glowColor})`,
        }}
      />

      {/* Shine effect on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div 
          className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white/10"
          style={{
            animation: isHovered ? 'shine 1.5s ease-in-out' : 'none',
          }}
        ></div>
      </div>

      {/* Icon container */}
      <div
        className="relative mb-8"
        style={{
          width: '100px',
          height: '100px',
          borderRadius: '28px',
          background: `linear-gradient(135deg, ${service.gradient.replace('from-', '').replace('via-', '').replace('to-', '').split(' ').map(color => {
            const colorMap: { [key: string]: string } = {
              'purple-600': '#9333ea', 'blue-600': '#2563eb', 'cyan-500': '#06b6d4',
              'red-500': '#ef4444', 'pink-500': '#ec4899', 'rose-400': '#fb7185',
              'blue-500': '#3b82f6', 'teal-500': '#14b8a6', 'green-400': '#4ade80',
              'orange-500': '#f97316', 'amber-500': '#f59e0b', 'yellow-400': '#facc15',
              'indigo-600': '#4f46e5', 'emerald-500': '#10b981', 'cyan-400': '#22d3ee',
              'violet-600': '#8b5cf6', 'fuchsia-500': '#d946ef', 'pink-400': '#f472b6',
              'sky-500': '#0ea5e9',
            };
            return colorMap[color] || '#3b82f6';
          }).join(', ')})`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'all 0.5s ease',
          transform: isHovered ? 'scale(1.1)' : 'scale(1)',
          boxShadow: isHovered 
            ? `0 10px 30px -5px ${service.glowColor}`
            : `0 5px 20px ${service.glowColor}`,
        }}
      >
        <div
          style={{
            width: '60px',
            height: '60px',
            color: 'white',
            transition: 'all 0.5s ease',
            transform: isHovered ? 'scale(1.1) rotate(12deg)' : 'scale(1) rotate(0deg)',
            filter: 'drop-shadow(0 4px 8px rgba(0, 0, 0, 0.3))',
          }}
        >
          {service.icon}
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        <h3
          className="text-2xl font-bold mb-6 leading-tight"
          style={{
            color: isHovered ? '#ffffff' : '#e2e8f0',
            transition: 'color 0.5s ease',
          }}
        >
          {service.title}
        </h3>

        <p
          className="text-base mb-10 leading-relaxed"
          style={{
            color: isHovered ? '#f1f5f9' : '#94a3b8',
            transition: 'color 0.5s ease',
          }}
        >
          {service.description}
        </p>

        <button
          className="relative overflow-hidden px-8 py-4 rounded-full font-semibold text-sm"
          style={{
            background: isHovered
              ? `linear-gradient(135deg, ${service.gradient.replace('from-', '').replace('via-', '').replace('to-', '').split(' ').map(color => {
                  const colorMap: { [key: string]: string } = {
                    'purple-600': '#9333ea', 'blue-600': '#2563eb', 'cyan-500': '#06b6d4',
                    'red-500': '#ef4444', 'pink-500': '#ec4899', 'rose-400': '#fb7185',
                    'blue-500': '#3b82f6', 'teal-500': '#14b8a6', 'green-400': '#4ade80',
                    'orange-500': '#f97316', 'amber-500': '#f59e0b', 'yellow-400': '#facc15',
                    'indigo-600': '#4f46e5', 'emerald-500': '#10b981', 'cyan-400': '#22d3ee',
                    'violet-600': '#8b5cf6', 'fuchsia-500': '#d946ef', 'pink-400': '#f472b6',
                    'sky-500': '#0ea5e9',
                  };
                  return colorMap[color] || '#3b82f6';
                }).join(', ')})`
              : 'rgba(148, 163, 184, 0.1)',
            color: isHovered ? 'white' : '#e2e8f0',
            border: `2px solid ${isHovered ? 'transparent' : 'rgba(148, 163, 184, 0.2)'}`,
            boxShadow: isHovered ? `0 10px 30px ${service.glowColor}` : 'none',
            transition: 'all 0.5s ease',
          }}
          onClick={(e) => {
            e.stopPropagation();
            handleCardClick();
          }}
        >
          Explore Solution
          <span
            className="ml-3 inline-block transition-transform duration-500"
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

const ServicesWeProvide: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const cardsPerView = 4;
  const totalSlides = Math.ceil(services.length / cardsPerView);

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-10 md:py-14 bg-black relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-white">Services We </span>
            <span className="text-primary">Provide</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Cards Container */}
          <div className="overflow-hidden">
            <div
              className="flex gap-8 transition-transform duration-700 ease-in-out"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {Array.from({ length: totalSlides }).map((_, slideIndex) => (
                <div key={slideIndex} className="flex gap-8 min-w-full">
                  {services
                    .slice(slideIndex * cardsPerView, (slideIndex + 1) * cardsPerView)
                    .map((service, index) => (
                      <ServiceCard
                        key={slideIndex * cardsPerView + index}
                        service={service}
                        index={index}
                      />
                    ))}
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={handlePrevious}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-primary/10 hover:bg-primary/20 backdrop-blur-sm border border-primary/30 rounded-full p-4 transition-all duration-300 hover:scale-110 z-10"
            aria-label="Previous slides"
          >
            <ChevronLeft className="w-6 h-6 text-primary" />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-primary/10 hover:bg-primary/20 backdrop-blur-sm border border-primary/30 rounded-full p-4 transition-all duration-300 hover:scale-110 z-10"
            aria-label="Next slides"
          >
            <ChevronRight className="w-6 h-6 text-primary" />
          </button>

          {/* Slide Indicators */}
          <div className="flex justify-center gap-3 mt-12">
            {Array.from({ length: totalSlides }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'w-8 bg-primary'
                    : 'w-2 bg-primary/30 hover:bg-primary/50'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesWeProvide;

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";

const MotionH2 = motion.h2;
const MotionDiv = motion.div;

const getInitials = (text) => {
  const parts = (text || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  const firstTwo = parts.slice(0, 2).map((p) => p[0]?.toUpperCase());
  return firstTwo.join("") || "•";
};

export default function Experience() {
  const rootRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    setReduceMotion(Boolean(mq?.matches));
  }, []);

  useEffect(() => {
    const mq = window.matchMedia?.("(max-width: 639px)");
    const update = () => setIsMobile(Boolean(mq?.matches));
    update();
    if (!mq) return;
    mq.addEventListener?.("change", update);
    return () => mq.removeEventListener?.("change", update);
  }, []);

  useEffect(() => {
    if (!rootRef.current) return;
    const el = rootRef.current;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries?.[0]?.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  const experiences = useMemo(
    () => [
      {
        role: "Full Stack Engineer",
        company: "Printeast",
        employment: "Full-time",
        dates: "Feb 2026 - Present",
        duration: "2 mos",
        location: "Hyderabad, Telangana, India - Remote",
        highlights: [
          "Engineering a full-stack AI platform powering intelligent print-on-demand workflows",
          "Building scalable backend systems and integrating AI-driven automation, recommendations, and analytics modules",
          "Deploying and optimizing applications across cloud environments with a focus on performance, scalability, and reliability",
        ],
      },
      {
        role: "AI/ML LEAD",
        company: "GDGoC SKNCOE",
        employment: "",
        secondary: "Google Developer Groups SKNCOE",
        dates: "Aug 2025 - Present",
        duration: "8 mos",
        location: "",
        highlights: [],
      },
      {
        role: "Django Developer",
        company: "Phalmora",
        employment: "Part-time",
        dates: "Jan 2020 - Feb 2026",
        duration: "2 mos",
        location: "Remote",
        highlights: [
          "Developed and maintained scalable backend services for a School Management System, supporting student, teacher, and admin workflows",
          "Designed and implemented RESTful APIs for seamless integration with a Flutter-based mobile application",
          "Enabled real-time data synchronization between backend and mobile app, ensuring smooth user experience across modules like attendance, notifications, and academic records",
          "Integrated authentication and role-based access control for secure multi-user access (admin, teacher, student)",
          "Collaborated closely with frontend (Flutter) team to optimize API performance and reduce latency",
        ],
      },
      {
        role: "Software Engineer Internship",
        company: "Leadequator",
        employment: "Full-time",
        dates: "Nov 2025 - Dec 2025",
        duration: "2 mos",
        location: "Pune District, Maharashtra, India - Remote",
        highlights: [
          "Developed intelligent AI agents to collect, process, and analyze data for business intelligence and decision-making",
          "Built data pipelines to extract insights from multiple sources, enabling automated reporting and analytics workflows",
          "Designed backend services to support insight generation systems, improving data accessibility for business cases",
          "Deployed and managed production-ready services on VPS environments, ensuring high availability and performance",
          "Configured servers, handled deployments, and optimized system reliability for continuous data processing workloads",
        ],
      },
      {
        role: "System Engineering Intern",
        company: "Thinkdex",
        employment: "Full-time",
        dates: "Jan 2024 - Mar 2024",
        duration: "3 mos",
        location: "Kolkata, West Bengal, India - Remote",
        highlights: [
          "Re-architected a legacy Python codebase into high-performance Golang microservices, significantly improving scalability and system efficiency",
        ],
      },
    ],
    []
  );

  return (
    <section
      ref={rootRef}
      id="experience"
      className="relative w-full overflow-hidden bg-gradient-to-l from-[oklch(90.1%_0.076_70.697)] via-orange-50 to-white"
    >
      <style>{`
        .exp-blob {
          position: absolute;
          width: 360px;
          height: 360px;
          border-radius: 9999px;
          filter: blur(50px);
          opacity: 0.22;
          transform: translate3d(0,0,0);
          animation: expDrift 10s ease-in-out infinite;
          pointer-events: none;
          z-index: 0;
        }
        .exp-blob.one { left: -160px; top: -140px; background: radial-gradient(circle at 30% 30%, rgba(255, 120, 0, 0.55), rgba(255, 120, 0, 0)); }
        .exp-blob.two { right: -160px; top: 40px; background: radial-gradient(circle at 60% 40%, rgba(0, 0, 0, 0.20), rgba(0, 0, 0, 0)); animation-duration: 12s; }
        .exp-blob.three { left: 10%; bottom: -260px; background: radial-gradient(circle at 40% 50%, rgba(255, 168, 80, 0.45), rgba(255, 168, 80, 0)); animation-duration: 14s; }
        @keyframes expDrift {
          0% { transform: translate3d(0px, 0px, 0) scale(1); }
          50% { transform: translate3d(28px, -18px, 0) scale(1.07); }
          100% { transform: translate3d(0px, 0px, 0) scale(1); }
        }
        .exp-line {
          background: linear-gradient(to bottom, rgba(249, 115, 22, 0.5), rgba(0,0,0,0.08), rgba(249,115,22,0.25));
          background-size: 200% 100%;
          animation: expShimmer 2.8s ease-in-out infinite;
        }
        @keyframes expShimmer {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>

      <div className="exp-blob one" />
      <div className="exp-blob two" />
      <div className="exp-blob three" />

      <div className="relative mx-auto max-w-6xl px-6 py-20 z-10">
        <div className="max-w-2xl">
          <MotionH2
            initial={{ opacity: 0, y: 14 }}
            animate={visible || reduceMotion ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-3xl sm:text-4xl font-semibold tracking-tight"
          >
            Experience
          </MotionH2>
          <p className="mt-3 text-sm sm:text-base text-neutral-700">
            A timeline of roles where I built scalable systems, shipped production features, and led AI-driven initiatives.
          </p>
        </div>

        <div className="relative mt-10">
          <div
            aria-hidden="true"
            className="exp-line absolute left-[20px] top-0 bottom-0 w-px hidden sm:block z-0"
            style={{ width: "1px" }}
          />

          <div className="space-y-8">
            {experiences.map((exp, idx) => {
              const delay = idx * 0.12;
              const isStatic = reduceMotion || !visible;

              return (
                <div key={idx} className="relative flex gap-4 sm:gap-6 items-start">
                  <div className="relative w-10 flex justify-center">
                    <div className="mt-3 h-10 w-10 rounded-full bg-black text-white/90 flex items-center justify-center border border-black/10 shadow-sm z-10">
                      <span className="text-sm font-mono">{getInitials(exp.role)}</span>
                    </div>
                  </div>

                  <MotionDiv
                    initial={{ opacity: 0, y: 18, scale: 0.99 }}
                    animate={
                      isStatic ? undefined : { opacity: 1, y: 0, scale: 1 }
                    }
                    transition={{ duration: 0.55, delay, ease: "easeOut" }}
                    whileHover={
                      isStatic || isMobile
                        ? undefined
                        : { y: -4, transition: { duration: 0.18 } }
                    }
                    className="relative flex-1 bg-white/70 backdrop-blur border border-black/5 shadow-sm"
                  >
                    <div className="p-5 sm:p-6">
                      <div className="flex flex-wrap items-baseline justify-between gap-3">
                        <div>
                          <p className="text-sm text-orange-700 font-mono">
                            {exp.company}
                            {exp.employment ? ` • ${exp.employment}` : ""}
                          </p>
                          {exp.secondary ? (
                            <p className="text-xs sm:text-sm text-neutral-600 mt-1">
                              {exp.secondary}
                            </p>
                          ) : null}
                          <h3 className="mt-1 text-lg sm:text-xl font-semibold">
                            {exp.role}
                          </h3>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-mono text-neutral-700">
                            {exp.dates} {exp.duration ? `• ${exp.duration}` : ""}
                          </p>
                          {exp.location ? (
                            <p className="text-xs sm:text-sm text-neutral-600 mt-1">
                              {exp.location}
                            </p>
                          ) : null}
                        </div>
                      </div>

                      {exp.highlights?.length ? (
                        <ul className="mt-4 space-y-2">
                          {exp.highlights.map((h, i) => (
                            <li key={i} className="flex gap-2 text-sm text-neutral-800 leading-relaxed">
                              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-orange-500/70 flex-none" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  </MotionDiv>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}


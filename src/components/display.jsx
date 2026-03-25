import React from "react";


// ✅ IMPORT YOUR REAL ICONS (exact names)
// SVGs
import go from "../assets/go.svg";
import django from "../assets/django.svg";
import fastapi from "../assets/fastapi.svg";
import aws from "../assets/aws-svgrepo-com.svg";
import mysql from "../assets/mysql-logo-svgrepo-com.svg";
import redis from "../assets/redis-svgrepo-com.svg";
import docker from "../assets/docker-svgrepo-com.svg";
import nginx from "../assets/nginx-svgrepo-com.svg";
import projectImg from "../assets/image.png";

// PNG (only one)
import langchain from "../assets/langchain.svg";

// optional (use whatever format they actually are)

const postgres = null;
import python from "../assets/python-svgrepo-com.svg";   // or .png
import cpp from "../assets/cpp-svgrepo-com.svg";
import mongodb from "../assets/mongodb-svgrepo-com.svg";
import javascript from "../assets/javascript-svgrepo-com.svg";
// import postgres from "../assets/postgresql.svg";

// ✅ IMAGE-BASED BADGE
function TechBadge({ icon, name }) {
  return (
    <div className="flex items-center gap-3 px-4 py-2 bg-white/80 backdrop-blur border rounded-xl shadow-sm hover:shadow-lg hover:-translate-y-1 hover:scale-105 transition-all duration-300">

      <div className="w-6 h-6 flex items-center justify-center">
        <img
          src={icon}
          alt={name}
          className="max-w-full max-h-full object-contain"
        />
      </div>

      <span className="text-sm font-medium">{name}</span>
    </div>
  );
}

function ProjectCard() {
  const scrollToExperience = () => {
    const el = document.getElementById("experience");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="w-full min-h-screen py-20 px-6 md:px-16 bg-gradient-to-l from-[oklch(90.1%_0.076_70.697)] via-orange-50 to-white">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        {/* LEFT */}
        <div>
          <p className="text-sm text-green-600 mb-3">● TECH STACK</p>

          <h1 className="text-3xl md:text-4xl lg:text-5xl leading-tight">
            Engineering scalable systems with AI at the core
          </h1>

          <p className="mt-5 text-gray-600 max-w-lg">
            From Golang microservices to LLM-powered pipelines, I build fast,
            scalable, and intelligent systems that handle real-world traffic and real-time data.
          </p>

          {/* TECH STACK */}
          <div className="mt-8 space-y-6">
            <div>
              <p className="text-sm text-gray-500 mb-2">Languages</p>
              <div className="flex flex-wrap gap-3">
                <TechBadge icon={go} name="Golang" />
                {python && <TechBadge icon={python} name="Python" />}
                {cpp && <TechBadge icon={cpp} name="C++" />}
                {javascript && <TechBadge icon={javascript} name="JavaScript" />}
              </div>
            </div>

            <div>
              <p className="text-sm text-gray-500 mb-2">Backend & AI</p>
              <div className="flex flex-wrap gap-3">
                <TechBadge icon={django} name="Django" />
                <TechBadge icon={fastapi} name="FastAPI" />
                <TechBadge icon={langchain} name="LangChain" />
              </div>
            </div>

            <div>
              <p className="text-sm text-gray-500 mb-2">DevOps & Cloud</p>
              <div className="flex flex-wrap gap-3">
                <TechBadge icon={docker} name="Docker" />
                <TechBadge icon={aws} name="AWS" />
                <TechBadge icon={nginx} name="NGINX" />
              </div>
            </div>

            <div>
              <p className="text-sm text-gray-500 mb-2">Databases</p>
              <div className="flex flex-wrap gap-3">
                {mongodb && <TechBadge icon={mongodb} name="MongoDB" />}
                <TechBadge icon={redis} name="Redis" />
                <TechBadge icon={mysql} name="MySQL" />
                {postgres && <TechBadge icon={postgres} name="PostgreSQL" />}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={scrollToExperience}
            className="mt-6 text-sm cursor-pointer hover:underline text-left"
          >
            View full resume →
          </button>
        </div>

        {/* RIGHT — FIXED */}
        <div className="flex justify-center items-center w-full mt-8 md:mt-0">
          <img
            src={projectImg}
            alt="project"
            className="rounded-2xl w-full max-w-sm md:max-w-xl object-cover"
          />
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;
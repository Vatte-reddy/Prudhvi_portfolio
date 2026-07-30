import { useState, useEffect, useRef } from "react";
import ProjectModal from "./ProjectModal";

import Matchhub from "./images/Match_hub_logo.png";
import Devtinder from "./images/Project_logo.png";



const projects = [
  {
    id: 1,
    title: "DevTinder",
    image: Devtinder,
    tech: ["Vite+React", "Redux", "Node", "Express","MongoDB","REST API's","Tailwind CSS","Postman","AWS EC2"],
    short:
      "DevTinder is a full-stack developer networking platform that helps developers discover, connect, and collaborate with like-minded professionals based on their skills and interests.",
    full: `
DevTinder is a full-stack developer networking platform inspired by Tinder, designed to help developers connect with like-minded professionals. Users can create profiles showcasing their skills, experience, and interests. The platform enables developers to discover, send connection requests, and build meaningful professional relationships. It features secure authentication, profile management, and real-time networking capabilities. Built using React.js, Node.js, Express.js, and MongoDB, DevTinder provides an intuitive and responsive user experience.    `,
    github: "https://github.com/Vatte-reddy/Devtinder",
  },

  {
    id: 2,
    title: "Netflix GPT",
    image: "https://wallpaperaccess.com/full/2772922.png",
    tech: ["React", "Redux", "TMDB API", "Gemini AI", "Tailwind CSS","Firebase"],
    short:
      "An AI-powered movie recommendation platform.",
    full: `
NetflixGPT is an AI-powered movie recommendation platform that combines a Netflix-style streaming interface with intelligent search capabilities. Users can discover movies and TV shows through natural language queries, receive personalized recommendations, and explore content using AI-driven suggestions.    `,
    github: "https://github.com/Vatte-reddy/netflix-gpt",
  },

  {
    id: 3,
    title: "AmbuConnect",
    image: "https://tse2.mm.bing.net/th/id/OIP.4CZSsHsmkmlEyMaPf1CfcQHaE8?pid=Api&P=0&h=180",
    tech: ["React", "Vite", "TypeScript", "Supabase", "Tailwind CSS", "React Hooks", "Gemini API", "NLP", "PowerShell", "Bash"],
    short:
      "AmbuConnect is a smart emergency healthcare platform that connects patients with nearby ambulances in real time, enabling quick booking, live tracking, and faster medical assistance during emergencies.",
    full: `
AmbuConnect is a smart emergency healthcare platform that connects patients with nearby ambulances in real time, enabling quick booking, live tracking, and faster medical assistance during emergencies.    `,
    github: "https://github.com/Vatte-reddy/AmbuConnect",
  },

  {
    id: 4,
    title: "Match-Hub",
    image: Matchhub,
    tech: ["React", "Express", "MongoDB", "JWT", "Bootstrap"],
    short:
      "A sports team matchmaking platform that connects teams looking for opponents.",
    full: `
MatchHub is a sports team matchmaking platform designed to connect teams looking for opponents. Users can create team profiles and specify their sport and location preferences. The platform uses location-based matching to find nearby teams for competitive games. Teams can send and receive match requests and coordinate upcoming matches. MatchHub simplifies sports networking and helps build an active local sports community.
    `,
    github: "https://github.com/Vatte-reddy/RTRP1",
   
  },

//   {
//     id: 5,
//     title: "AgriConnect",
//     image: "/projects/FoodLink_mainPage.png",
//     tech: ["React", "Vite"
// +, "Web APIs", "LocalStorage"],
//     short:
//       "A digital platform that bridges the gap between farmers, buyers, and agricultural service providers.",
//     full: `
// AgriConnect is a digital platform that bridges the gap between farmers, buyers, and agricultural service providers. It enables farmers to showcase and sell their produce directly to buyers, ensuring fair pricing and reducing middlemen involvement. The platform provides real-time market prices, crop-related information, and farming resources. Users can connect with agricultural experts for guidance and support. AgriConnect promotes efficient, transparent, and sustainable agricultural practices through technology.
//     `,
//     github: "https://github.com/Reddy-Chandra/FocusTab-Browser-Extension",
//   },



];

export default function Projects() {
  const [activeProject, setActiveProject] = useState(null);
  const [visibleCards, setVisibleCards] = useState([]);
  const cardRefs = useRef([]);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = cardRefs.current.indexOf(entry.target);
          if (index !== -1 && !visibleCards.includes(index)) {
            setVisibleCards(prev => [...prev, index]);
          }
        }
      });
    }, observerOptions);

    cardRefs.current.forEach(ref => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="px-4 sm:px-6 md:px-8 pt-16 sm:pt-20 pb-24 sm:pb-32 bg-gradient-to-b from-gray-900 via-gray-850 to-gray-800 relative">
      {/* Bottom decorative separator */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent"></div>
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
      
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10 sm:mb-14 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 md:mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-purple-400">Projects</span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg">Building solutions that make a difference</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {projects.map((project, index) => {
            const isVisible = visibleCards.includes(index);
            
            return (
              <div
                key={project.id}
                ref={el => cardRefs.current[index] = el}
                onClick={() => setActiveProject(project)}
                className={`group cursor-pointer transition-all duration-700 ${
                  isVisible 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-12'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="relative h-full bg-gray-800 rounded-xl overflow-hidden border border-gray-700 transition-all duration-300 hover:border-purple-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple-500/20">
                  
                  {/* Image container with zoom effect */}
                  <div className="relative h-40 sm:h-48 md:h-56 overflow-hidden bg-gray-900">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.parentElement.innerHTML = '<div class="w-full h-full flex items-center justify-center bg-gray-800 text-gray-600"><span class="text-4xl">📁</span></div>';
                      }}
                    />
                    {/* Overlay gradient on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    
                    {/* View Details badge */}
                    <div className="absolute bottom-2 right-2 sm:bottom-3 sm:right-3 px-2 sm:px-3 py-1 sm:py-1.5 bg-purple-600 rounded-lg opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                      <span className="text-[10px] sm:text-xs font-semibold text-white">View Details →</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4 sm:p-5 md:p-6">
                    {/* Tech badges */}
                    <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-3 sm:mb-4">
                      {project.tech.map((t, i) => (
                        <span
                          key={i}
                          className="text-[10px] sm:text-xs px-2 sm:px-2.5 py-0.5 sm:py-1 bg-purple-600/20 text-purple-300 rounded-md border border-purple-500/30 font-medium transition-colors duration-300 group-hover:bg-purple-600/30 group-hover:border-purple-500/50"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Title */}
                    <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3 text-white group-hover:text-purple-400 transition-colors duration-300">
                      {project.title}
                    </h3>
                    
                    {/* Description */}
                    <p className="text-gray-400 text-xs sm:text-sm leading-relaxed line-clamp-3 group-hover:text-gray-300 transition-colors duration-300">
                      {project.short}
                    </p>
                  </div>

                  {/* Bottom gradient accent */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {activeProject && (
        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}
    </section>
  );
}

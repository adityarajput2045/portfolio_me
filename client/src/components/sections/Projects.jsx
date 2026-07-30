import { motion } from "framer-motion";
import { FaGithub, FaArrowRight } from "react-icons/fa";
import { useState } from "react";
import ProjectModal from "../projects/ProjectModal";

const projects = [
  {
    title: "Melody – Music Player",
    image: "/project1.png",
    tech: "React.js • Tailwind CSS • JavaScript • HTML",
    description:
      "Developed a modern music streaming website using React, Vite, and Tailwind CSS with responsive UI, playlists, featured artists, trending songs, smooth animations, and an interactive music player.",
    github: "https://github.com/adityarajput2045/music",
    live: "#",
  },
  {
    title: "ApnaGram - Social Media",
    image: "/project3.png",
    tech: "React, Express, Node, MongoDB",
    description:
      "ApnaGram is a modern social media web application inspired by Instagram, built using the MERN Stack. It allows users to create accounts, upload posts, like and comment on photos, follow other users, manage profiles, and interact through a clean, responsive interface. The application features secure JWT authentication, real-time user interactions, and an optimized user experience across all devices.",
    github: "https://github.com/adityarajput2045/portfolio_me",
    live: "#",
  },
  {
    title: "Portfolio",
    image: "/project3.png",
    tech: "React • Framer Motion",
    description:
      "Developed a responsive portfolio website using React, Vite, Tailwind CSS, and Framer Motion featuring an AI chatbot, project showcase, contact form, resume download, smooth animations, and dark mode.",
    github: "https://github.com/adityarajput2045/portfolio_me",
    live: "#",
  },
];

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="py-32">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-center text-5xl font-black mb-5"
        >
          Featured Projects
        </motion.h2>

        <p className="text-center text-gray-400 max-w-2xl mx-auto mb-20">
          Some of my recent full stack projects.
        </p>

        <div className="grid lg:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -15 }}
              onClick={() => setSelectedProject(project)}
              className="cursor-pointer rounded-3xl overflow-hidden bg-white/5 border border-white/10 backdrop-blur-xl"
            >
              <div className="overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-60 w-full object-cover hover:scale-110 duration-700"
                />
              </div>

              <div className="p-8">
                <span className="text-blue-400 text-sm">
                  {project.tech}
                </span>

                <h3 className="text-3xl font-bold mt-4">
                  {project.title}
                </h3>

                <p className="text-gray-400 mt-4 leading-8">
                  {project.description}
                </p>

                <div className="flex justify-between mt-10">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-3 hover:text-blue-400"
                  >
                    <FaGithub />
                    GitHub
                  </a>

                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-3 text-blue-400"
                  >
                    Live
                    <FaArrowRight />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Project Modal */}
        <ProjectModal
          project={selectedProject}
          open={!!selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </section>
  );
};

export default Projects;
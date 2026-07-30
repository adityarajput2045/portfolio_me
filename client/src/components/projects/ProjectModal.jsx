import { AnimatePresence, motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaTimes } from "react-icons/fa";

const ProjectModal = ({ project, open, onClose }) => {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[9999] bg-black/70 backdrop-blur-sm flex items-center justify-center p-5"
        >
          <motion.div
            initial={{ scale: .8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: .8, opacity: 0 }}
            transition={{ duration: .3 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl rounded-3xl bg-white dark:bg-[#0B1220] overflow-hidden"
          >
            <div className="relative">

              <img
                src={project.image}
                alt={project.title}
                className="w-full h-80 object-cover"
              />

              <button
                onClick={onClose}
                className="absolute top-5 right-5 h-12 w-12 rounded-full bg-black/50 text-white flex items-center justify-center"
              >
                <FaTimes />
              </button>

            </div>

            <div className="p-8">

              <h2 className="text-4xl font-bold">
                {project.title}
              </h2>

              <p className="mt-5 text-gray-600 dark:text-gray-400 leading-8">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-3 mt-8">

                {project?.stack?.map((item) => (

                  <span
                    key={item}
                    className="px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400"
                  >
                    {item}
                  </span>

                ))}

              </div>

              <div className="flex gap-5 mt-10">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 px-6 py-3 rounded-xl bg-gray-900 text-white"
                >
                  <FaGithub />
                  GitHub
                </a>

                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 px-6 py-3 rounded-xl bg-blue-600 text-white"
                >
                  <FaExternalLinkAlt />
                  Live Demo
                </a>

              </div>

            </div>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";
import { SiTailwindcss, SiExpress, SiMongodb } from "react-icons/si";

const skills = [
  { name: "HTML5", icon: FaHtml5, color: "text-orange-500" },
  { name: "CSS3", icon: FaCss3Alt, color: "text-blue-500" },
  { name: "JavaScript", icon: FaJs, color: "text-yellow-400" },
  { name: "React", icon: FaReact, color: "text-cyan-400" },
  { name: "Node.js", icon: FaNodeJs, color: "text-green-500" },
  { name: "Express", icon: SiExpress, color: "text-gray-300" },
  { name: "MongoDB", icon: SiMongodb, color: "text-green-400" },
  { name: "Tailwind", icon: SiTailwindcss, color: "text-sky-400" },
  { name: "Git", icon: FaGitAlt, color: "text-orange-600" },
  { name: "GitHub", icon: FaGithub, color: "text-white" },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="relative py-32 bg-[#050816] overflow-hidden"
    >
      <div className="absolute left-0 top-20 h-72 w-72 rounded-full bg-blue-500/10 blur-[120px]" />
      <div className="absolute right-0 bottom-20 h-72 w-72 rounded-full bg-purple-500/10 blur-[120px]" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .7 }}
          className="text-center text-5xl font-black mb-6"
        >
          My Skills
        </motion.h2>

        <p className="text-center text-gray-400 max-w-2xl mx-auto">
          Technologies that I use to build modern full stack web applications.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8 mt-20">

          {skills.map((skill, index) => {
            const Icon = skill.icon;

            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 70 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * .08,
                }}
                whileHover={{
                  y: -12,
                  scale: 1.05,
                }}
                className="group relative rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-8 cursor-pointer overflow-hidden"
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-blue-500/10 to-purple-500/10" />

                <div
                  className={`relative text-6xl ${skill.color} group-hover:rotate-12 transition duration-500`}
                >
                  <Icon />
                </div>

                <h3 className="relative mt-8 text-2xl font-semibold">
                  {skill.name}
                </h3>

                <div className="relative mt-6 h-2 rounded-full bg-[#1b2238] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "90%" }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 1.2,
                    }}
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500"
                  />
                </div>

                <p className="relative text-sm text-gray-400 mt-4">
                  Professional knowledge
                </p>

              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
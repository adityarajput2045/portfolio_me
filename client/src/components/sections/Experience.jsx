import { motion } from "framer-motion";
import { MdWork, MdSchool } from "react-icons/md";

const timeline = [
  {
    icon: <MdWork />,
    type: "Experience",
    title: "General AI Data Annotation",
    company: "RWS Group",
    duration: "2024",
    description:
      " I have more than 0.5 years of experience working with RWS. I started my journey as a Remote Data Annotation Specialist, where I contributed to AI data annotation projects.",
  },
  {
    icon: <MdSchool />,
    type: "Education",
    title: "Bachelor of Technology (CSE)",
    company: "Dr. C. V. Raman University",
    duration: "2023 - 2027",
    description:
      "Computer Science Engineering with focus on Full Stack Development, DSA and Database Systems.",
  },
  {
    icon: <MdSchool />,
    type: "Education",
    title: "Intermediate",
    company: "Senior Secondary School Shmabhupur Koari",
    duration: "2021",
    description:
      "Passed intermediate with 'A' Grade with 79% with Science (Maths) feild.",
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-32 relative overflow-hidden"
    >
      <div className="absolute left-0 top-0 h-80 w-80 bg-blue-600/10 blur-[120px] rounded-full" />
      <div className="absolute right-0 bottom-0 h-80 w-80 bg-purple-600/10 blur-[120px] rounded-full" />

      <div className="max-w-6xl mx-auto px-6">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-5xl font-black mb-24"
        >
          Experience & Education
        </motion.h2>

        <div className="relative">

          <div className="absolute left-6 md:left-1/2 top-0 -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-500 to-purple-500 rounded-full" />

          {timeline.map((item, index) => (

            <motion.div
              key={index}
              initial={{
                opacity: 0,
                x: index % 2 === 0 ? -80 : 80,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: .8,
              }}
              className={`relative flex items-center mb-20 ${
                index % 2 === 0
                  ? "md:justify-start"
                  : "md:justify-end"
              }`}
            >

              <div className="hidden md:block md:w-1/2" />

              <div className="absolute left-6 md:left-1/2 -translate-x-1/2 h-14 w-14 rounded-full bg-blue-600 flex items-center justify-center text-2xl z-20">
                {item.icon}
              </div>

              <div className="ml-20 md:ml-0 md:w-[45%] rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 hover:border-blue-500 duration-300">

                <span className="text-blue-400 text-sm">
                  {item.type}
                </span>

                <h3 className="text-3xl font-bold mt-3">
                  {item.title}
                </h3>

                <h4 className="text-gray-300 mt-2">
                  {item.company}
                </h4>

                <p className="text-blue-500 mt-2">
                  {item.duration}
                </p>

                <p className="text-gray-400 mt-6 leading-8">
                  {item.description}
                </p>

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default Experience;
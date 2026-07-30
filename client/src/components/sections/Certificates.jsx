import { motion } from "framer-motion";
import { FaAward, FaExternalLinkAlt } from "react-icons/fa";

const certificates = [
  {
    title: "Full Stack Web Development",
    issuer: "PW Skills",
    year: "2026",
    image: "/certificates/fullstack.jpg",
    link: "#",
  },
  {
    title: "Software Development Internship",
    issuer: "RWS",
    year: "2026",
    image: "/certificates/rws.jpg",
    link: "#",
  },
  {
    title: "Git & GitHub",
    issuer: "GeeksforGeeks",
    year: "2025",
    image: "/certificates/git.jpg",
    link: "#",
  },
];

const Certificates = () => {
  return (
    <section
      id="certificates"
      className="py-32 bg-[#070B1A]"
    >
      <div className="max-w-7xl mx-auto px-6">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-5xl font-black"
        >
          Certificates
        </motion.h2>

        <p className="text-center text-gray-400 mt-5 max-w-xl mx-auto">
          Certifications that reflect my learning journey in Full Stack
          Development and Software Engineering.
        </p>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-10 mt-20">

          {certificates.map((item, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 70 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * .15 }}
              whileHover={{
                y: -12,
                rotateX: 3,
              }}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl"
            >

              <div className="overflow-hidden">

                <img
                  src={item.image}
                  alt={item.title}
                  className="h-60 w-full object-cover duration-700 group-hover:scale-110"
                />

              </div>

              <div className="p-8">

                <div className="flex items-center gap-3 text-blue-400">

                  <FaAward />

                  <span>{item.issuer}</span>

                </div>

                <h3 className="text-2xl font-bold mt-5">
                  {item.title}
                </h3>

                <p className="text-gray-400 mt-2">
                  {item.year}
                </p>

                <a
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-8 inline-flex items-center gap-3 text-blue-400 hover:text-blue-300"
                >
                  View Certificate
                  <FaExternalLinkAlt />
                </a>

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default Certificates;
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

const Contact = () => {
  const form = useRef();
  const [loading, setLoading] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .sendForm(
        // "YOUR_SERVICE_ID",
        // "YOUR_TEMPLATE_ID",
        // form.current,
        // "YOUR_PUBLIC_KEY"
        "service_t9bah7i",
        "template_s13ou4d",
        form.current,
        "k1DSDV6q4kooSZrTg"
      )
      
      .then(() => {
        alert("Message Sent Successfully!");
        form.current.reset();
      })
      .catch(() => {
        alert("Something went wrong!");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <section
      id="contact"
      className="py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-4"
        >
          Contact Me
        </motion.h2>

        <p className="text-center text-gray-400 mb-14">
          Have a project or opportunity? Let's connect.
        </p>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Left */}

          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >

            <div className="flex items-center gap-5">
              <div className="bg-cyan-500 p-4 rounded-xl">
                <FaEnvelope />
              </div>

              <div>
                <h3 className="font-semibold text-lg">Email</h3>
                <p className="text-gray-400">
                  ar20452045@gmail.com
                </p>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <div className="bg-cyan-500 p-4 rounded-xl">
                <FaPhoneAlt />
              </div>

              <div>
                <h3 className="font-semibold text-lg">Phone</h3>
                <p className="text-gray-400">
                  +918757295217, +918757002290
                </p>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <div className="bg-cyan-500 p-4 rounded-xl">
                <FaMapMarkerAlt />
              </div>

              <div>
                <h3 className="font-semibold text-lg">
                  Location
                </h3>

                <p className="text-gray-400">
                  Hajipur, Bihar, India, 844114
                </p>
              </div>
            </div>

          </motion.div>

          {/* Right */}

          <motion.form
            ref={form}
            onSubmit={sendEmail}
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6 bg-slate-900 p-8 rounded-3xl border border-slate-700"
          >

            <input
              type="text"
              name="user_name"
              placeholder="Your Name"
              required
              className="w-full p-4 text-white rounded-xl bg-slate-800 border border-slate-700 outline-none focus:border-cyan-500"
            />

            <input
              type="email"
              name="user_email"
              placeholder="Your Email"
              required
              className="w-full p-4 text-white rounded-xl bg-slate-800 border border-slate-700 outline-none focus:border-cyan-500"
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              required
              className="w-full p-4 text-white rounded-xl bg-slate-800 border border-slate-700 outline-none focus:border-cyan-500"
            />

            <textarea
              rows="6"
              name="message"
              placeholder="Write your message..."
              required
              className="w-full text-white p-4 rounded-xl bg-slate-800 border border-slate-700 outline-none resize-none focus:border-cyan-500"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-cyan-500 hover:bg-cyan-400 transition-all duration-300 py-4 rounded-xl font-semibold text-lg"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>

          </motion.form>

        </div>

      </div>
    </section>
  );
};

export default Contact;
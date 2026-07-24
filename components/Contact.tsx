"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, } from "lucide-react";
import { useState } from "react";

const socials = [
  { icon: Github, href: "https://github.com/TabinSheikh1", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/tabin-sheikh-64737a25a/", label: "LinkedIn" },
];

export default function Contact() {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Button clicked!");
    setLoading(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      alert("✅ Message sent successfully!");

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });

      setOpen(false);

    } catch (error) {
      console.error(error);
      alert("❌ Failed to send message.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <section id="contact" className="relative z-10 px-6 md:px-[8vw] py-32 md:py-[140px] max-w-[1400px] mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8 }}
        className="glass px-6 md:px-[8vw] py-16 md:py-[72px] text-center flex flex-col items-center"
      >
        <div className="eyebrow mb-5">( Contact )</div>
        <h2 className="font-display font-medium text-[clamp(2.2rem,5vw,4rem)] max-w-[16ch] leading-[1.08] mb-6">
          Let&rsquo;s build something{" "}
          <em className="not-italic bg-gradient-to-r from-gold-soft to-violet bg-clip-text text-transparent">
            worth remembering.
          </em>
        </h2>
        <p className="text-ink-dim max-w-[44ch] mb-10 font-light leading-relaxed">
          Have a project in mind or just want to say hi? My inbox is always open — I try to reply
          within a day.
        </p>
        <button
          onClick={() => setOpen(true)}
          className="text-gold hover:underline text-lg font-medium mb-10"
        >
          sheikhtabin@gmail.com
        </button>
        <div className="flex flex-wrap gap-4 justify-center">
          {socials.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className="w-[54px] h-[54px] rounded-full border border-white/[0.14] flex items-center
                justify-center transition-all duration-300 hover:bg-gold hover:border-gold hover:-translate-y-1 group"
            >
              <Icon size={20} className="text-ink transition-colors duration-300 group-hover:text-[#1a1420]" />
            </a>
          ))}
        </div>
      </motion.div>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-4"
          onClick={() => setOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-black w-full max-w-xl rounded-3xl p-8"
          >
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-3xl font-display">Send me a message</h3>

              <button
                onClick={() => setOpen(false)}
                className="text-2xl hover:text-gold transition"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 outline-none focus:border-gold"
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 outline-none focus:border-gold"
              />

              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 outline-none focus:border-gold"
              />

              <textarea
                rows={5}
                name="message"
                placeholder="Message"
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 outline-none resize-none focus:border-gold"
              />

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-gold py-3 font-semibold text-[#16131d] hover:opacity-90 transition disabled:opacity-50"
              >
                {loading ? "Sending..." : "Send Message"}
              </button>

            </form>
          </div>
        </div>
      )}
    </section>

  );
}

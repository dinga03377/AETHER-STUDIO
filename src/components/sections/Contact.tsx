"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Loader2,
} from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
  if (success) {
    const timer = setTimeout(() => {
      setSuccess("");
    }, 4000);

    return () => clearTimeout(timer);
  }
}, [success]);

useEffect(() => {
  if (
    errors.name ||
    errors.email ||
    errors.message
  ) {
    const timer = setTimeout(() => {
      setErrors({
        name: "",
        email: "",
        message: "",
      });
    }, 4000);

    return () => clearTimeout(timer);
  }
}, [errors]);

  // Handle Inputs
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setErrors({
      ...errors,
      [e.target.name]: "",
    });
  };

  // Validation
  const validate = () => {
    let valid = true;
    let newErrors = {
      name: "",
      email: "",
      message: "",
    };

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
      valid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
      valid = false;
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(
        formData.email
      )
    ) {
      newErrors.email = "Invalid email address";
      valid = false;
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
      valid = false;
    }

    setErrors(newErrors);

    return valid;
  };

  // Submit
  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setSuccess("");

    if (!validate()) return;

    setLoading(true);

    // Fake API Delay
    setTimeout(() => {
      setLoading(false);

      setSuccess(
        "Your message has been sent successfully."
      );

      setFormData({
        name: "",
        email: "",
        message: "",
      });
    }, 2000);
  };

  return (
    <section
      id="contact"
      className="relative py-32 px-6 border-t border-white/10 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-150 h-150 bg-purple-500/10 blur-[140px] rounded-full" />

      <div className="max-w-6xl mx-auto relative z-10 grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="uppercase tracking-[0.3em] text-sm text-gray-500">
            Contact
          </p>

          <h2 className="text-4xl md:text-6xl font-bold mt-6 leading-tight">
            Let’s Build Something Exceptional Together
          </h2>

          <p className="text-gray-400 mt-8 text-lg leading-relaxed">
            Whether you’re launching a new brand,
            redesigning a digital product, or creating
            a modern experience, we’d love to hear
            about your vision.
          </p>

          {/* CONTACT INFO */}
          <div className="mt-10 space-y-6">

            <div className="flex items-center gap-4 text-gray-300">
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                <Mail className="w-5 h-5" />
              </div>

              <p>jeremyrobert115@gmail.com</p>
            </div>

            <div className="flex items-center gap-4 text-gray-300">
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                <Phone className="w-5 h-5" />
              </div>

              <p>+234 070 6251 2084</p>
            </div>

            <div className="flex items-center gap-4 text-gray-300">
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                <MapPin className="w-5 h-5" />
              </div>

              <p>Abuja, Nigeria</p>
            </div>

          </div>
        </motion.div>

        {/* FORM */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-8 md:p-10"
        >
          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >

            {/* NAME */}
            <div>
              <label className="text-sm text-gray-400">
                Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                className="w-full mt-2 bg-black/40 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-white/30 transition"
              />

              {errors.name && (
                <p className="text-red-400 text-sm mt-2">
                  {errors.name}
                </p>
              )}
            </div>

            {/* EMAIL */}
            <div>
              <label className="text-sm text-gray-400">
                Email
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="hello@example.com"
                className="w-full mt-2 bg-black/40 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-white/30 transition"
              />

              {errors.email && (
                <p className="text-red-400 text-sm mt-2">
                  {errors.email}
                </p>
              )}
            </div>

            {/* MESSAGE */}
            <div>
              <label className="text-sm text-gray-400">
                Message
              </label>

              <textarea
                rows={5}
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your project..."
                className="w-full mt-2 bg-black/40 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-white/30 transition resize-none"
              />

              {errors.message && (
                <p className="text-red-400 text-sm mt-2">
                  {errors.message}
                </p>
              )}
            </div>

            {/* SUCCESS */}
            {success && (
              <div className="bg-green-500/10 border border-green-500/20 text-green-400 px-5 py-4 rounded-2xl">
                {success}
              </div>
            )}

            {/* BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-2xl bg-white text-black font-medium hover:bg-gray-200 transition flex items-center justify-center gap-3"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Sending...
                </>
              ) : (
                "Send Message"
              )}
            </button>

          </form>
        </motion.div>
      </div>
    </section>
  );
}
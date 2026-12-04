"use client";

import Link from "next/link";
import { useState } from "react";
import emailjs from "@emailjs/browser";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import { LuSend } from "react-icons/lu";

const contactInfo = [
  {
    icon: <FaEnvelope className="h-6 w-6" />,
    link: "mailto:kennetizokun@gmail.com",
    title: "Email",
    value: "kennetizokun@gmail.com",
  },
  {
    icon: <FaLinkedin className="h-6 w-6" />,
    link: "https://www.linkedin.com/in/kenneth-izokun/",
    title: "LinkedIn",
    value: "linkedin.com/in/kenneth-izokun",
  },
  {
    icon: <FaGithub className="h-6 w-6" />,
    link: "https://github.com/kennetizokun",
    title: "GitHub",
    value: "github.com/kennetizokun",
  },
];

const inputStyles =
  "my-4 w-full rounded-md bg-slate-800 px-4 py-3 text-gray-200 outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-indigo-500";

const initialFormData = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function ContactSection() {
  const [formData, setFormData] = useState(initialFormData);
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState("");


  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
    setStatus("")
  };

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    setIsSending(true);
    setStatus("");

    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        formData,
        {
          publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!,
        }
      );

      setStatus("Your message has been sent successfully!");
      setFormData(initialFormData);
    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus("Something went wrong. Please try again.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="py-10 lg:py-24">
      <div className="mx-auto grid w-[90%] max-w-5xl grid-cols-1 gap-8 md:grid-cols-2 md:gap-10">

        <div>
          <h2 className="py-3 text-center text-3xl font-bold tracking-wide text-transparent bg-clip-text bg-linear-to-r from-indigo-500 to-gray-300 md:text-4xl">
            Let&apos;s Work Together
          </h2>

          <p className="leading-7 text-gray-400 text-center">
            I&apos;m currently open to internship opportunities and junior
            frontend developer roles. Whether you&apos;re looking to
            collaborate on a project, have an opportunity to share, or
            simply want to connect, I&apos;d love to hear from you.
          </p>

          <div className="mb-10 mt-8 space-y-5">
            {contactInfo.map((item) => (
              <Link
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                key={item.title}
                className="group flex items-center gap-4 rounded-lg px-2 py-3 transition-colors hover:bg-white/5"
              >
                <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-white/5 text-white transition-transform group-hover:scale-105">
                  {item.icon}
                </div>

                <div>
                  <h4 className="font-medium text-white">
                    {item.title}
                  </h4>

                  <p className="text-sm text-gray-400">
                    {item.value}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>

   
        <div>
          <form
            onSubmit={handleSubmit}
            className="rounded-lg bg-slate-900 px-4 py-8"
          >
            <input
              type="text"
              name="name"
              placeholder="Your name"
              value={formData.name}
              onChange={handleChange}
              className={inputStyles}
              autoComplete="name"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your email"
              value={formData.email}
              onChange={handleChange}
              className={inputStyles}
              autoComplete="email"
              required
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
              className={inputStyles}
              required
            />

            <textarea
              name="message"
              placeholder="Your message"
              value={formData.message}
              onChange={handleChange}
              className={inputStyles}
              rows={5}
              required
            />

            <button
              type="submit"
              disabled={isSending}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-linear-to-r from-blue-900 to-purple-800 py-4 font-semibold text-white transition-all hover:from-blue-800 hover:to-purple-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <LuSend />
              {isSending ? "Sending..." : "Send Message"}
            </button>

            {status && (
              <p
                role="status"
                aria-live="polite"
                className="mt-4 text-center text-sm text-gray-300"
              >
                {status}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

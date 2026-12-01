import React from "react";
import Header from "../general/Header";
import { DiHtml5, DiJavascript, DiReact } from "react-icons/di";
import { RiNextjsFill, RiTailwindCssFill } from "react-icons/ri";
import { SiTypescript } from "react-icons/si";

const skills = [
  { name: "Javascript", icon: <DiJavascript /> },
  { name: "HTML5", icon: <DiHtml5 /> },
  { name: "React Js", icon: <DiReact /> },
  { name: "Next Js", icon: <RiNextjsFill /> },
  { name: "TypeScript", icon: <SiTypescript /> },
  { name: "TailwindCSS", icon: <RiTailwindCssFill /> },
];

export default function SkillSection() {
  return (
    <section id="skills" className="py-10">
      <Header title="My Skills" />
      <div className="flex flex-wrap justify-center gap-6">
        {skills.map((skill, index) => {
          return (
            <div
              key={index}
              className="bg-slate-900 text-center w-40 h-48 rounded-3xl flex flex-col items-center justify-center shadow-lg transition hover:scale-110"
            >
              <div className="text-5xl text-gray-300">{skill.icon}</div>
              <p className="text-indigo-500 mt-4">{skill.name}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

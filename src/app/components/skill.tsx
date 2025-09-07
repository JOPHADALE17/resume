"use client";

import styles from "../../styles/content.module.scss";

export default function SkillsCard() {
  return (
    <div className={`${styles.cards} ${styles.skillsSection}`}>
      <div>
        <h1>Skills:</h1>
        <ul className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {/* Your skills here */}
          {[
            "HTML",
            "CSS",
            "Next.js",
            "JavaScript",
            "PostgreSQL",
            "Python",
            "Django",
            "Rest API",
            "MySql",
            "React",
            "GIT",
            "Tailwind CSS",
            "SASS",
            "Xampp",
            "figma",
            "Ubuntu",
            "Photoshop",
            "Websockets",
            "Typescript",
          ].map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </div>

      <div className="h-0.5 bg-white my-4"></div>

      <div className="flex flex-row justify-between">
        <div>
          <h1>Bonus Skills:</h1>
          <ul className="flex flex-col gap-2">
            <li>C#</li>
            <li>Unity</li>
            <li>PHP</li>
            <li>Blender</li>
            <li>Flutter</li>
          </ul>
        </div>

        <div className="w-0.5 bg-white"></div>

        <div>
          <h1>Soft Skills:</h1>
          <ul className="flex flex-col gap-2">
            <li>English proficient (C2)</li>
            <li>Problem solving</li>
            <li>Analytical skill</li>
            <li>Innovative</li>
            <li>Critical Thinking</li>
            <li>Deep Curiosity</li>
            <li>Creativity</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

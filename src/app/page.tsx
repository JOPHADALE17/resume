"use client";
import styles from "../styles/founder.module.scss";
import ProfileCard from "./components/profile";
import SkillsCard from "./components/skill";
import ExperienceCard from "./components/experience";
import UrlsCard from "./components/urls";

// import Image from "next/image";

export default function Me() {
  return (
    // Hero.tsx
    <div className={styles.founder}>
      <div className="w-full min-h-screen flex items-start p-4 mt-25 mb-25">
        <div className="flex flex-col w-full gap-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="flex flex-col gap-4">
              <ProfileCard />
              <SkillsCard />
            </div>
            <div className="flex flex-col gap-4">
              <ExperienceCard />
              <UrlsCard />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

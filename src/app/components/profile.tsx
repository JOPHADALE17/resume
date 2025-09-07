"use client";

import Image from "next/image";
import styles from "../../styles/content.module.scss";

export default function ProfileCard() {
  return (
    <div className="flex flex-col">
      <div
        className={`${styles.cards} flex flex-col sm:flex-row items-center sm:items-start gap-4`}
      >
        <Image
          src="/images/me.jpg"
          alt="Profile"
          width={150}
          height={150}
          className={styles.profileImg}
        />
        <div className="text-center sm:text-left">
          <h1 className={styles.profileName}>Jophadale Carl Velasco</h1>
          <h3 className={`${styles.profileSchoolDetails}`}>
            Cebu Roosevelt Memorial Colleges | june 2024
          </h3>
          <p className={`${styles.profileDetails} pt-2`}>
            &quot; Full-stack developer proficient in Django and React.
            Continuously learning different technologies. Passionate about
            creating innovative solutions, enhancing user experiences, and
            building scalable applications. &quot;
          </p>
        </div>
      </div>
    </div>
  );
}

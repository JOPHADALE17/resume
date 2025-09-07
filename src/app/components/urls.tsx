"use client";

import { Github, Mail, Facebook } from "lucide-react"; // import icons
import styles from "../../styles/content.module.scss";

export default function UrlsCard() {
  return (
    <div
      className={`${styles.cards} ${styles.skillsSection} flex flex-col items-start gap-6`}
    >
      <div className="flex items-center gap-3">
        <Github size={24} />
        <a
          href="https://github.com/JOPHADALE17"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white hover:text-blue-500"
        >
          GitHub
        </a>
      </div>

      <div className="flex items-center gap-3">
        <Mail size={24} />
        <p>jophadalecarlvelasco94@gmail.com</p>
      </div>

      <div className="flex items-center gap-3 relative group">
        <Facebook size={24} />
        <a
          href="https://www.facebook.com/jophadalecarl.velasco.7/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white hover:text-blue-500"
        >
          Facebook
        </a>
      </div>
    </div>
  );
}

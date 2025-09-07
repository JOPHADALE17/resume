"use client";

import Accordion from "./utils/accordion";
import { useState } from "react";
import styles from "../../styles/content.module.scss";

export default function ExperienceCard() {
  const [openAccordionId, setOpenAccordionId] = useState<
    number | string | null
  >(null);

  const handleToggle = (id: number | string) => {
    setOpenAccordionId((prevId) => (prevId === id ? null : id));
  };

  return (
    <div className={`${styles.cards}`}>
      <h1>Experience:</h1>
      <div className="overflow-y-scroll max-h-110 md:max-h-143 mt-6 hide-scrollbar pr-5">
        {/* Freelance Web Developer */}
        <Accordion
          id="1"
          title="Freelance web developer — Medellin, Cebu, Philippines"
          subtitle="Self-employed | October 2024 — November2024"
          isOpen={openAccordionId === "1"}
          onToggle={handleToggle}
        >
          <ul className="flex flex-col gap-4">
            <li>
              Developed a scheduling system using Django, React.js, and React
              Native.
            </li>
            <li>
              Designed RESTful APIs for authentication and data management.
            </li>
            <li>Integrated WebSockets for real-time data.</li>
            <li>Collaborated with clients to deliver projects on time.</li>
          </ul>
        </Accordion>

        {/* Freelance Unity Developer */}
        <Accordion
          id="2"
          title="Freelance Unity Developer — San Remigio, Cebu, Philippines"
          subtitle="Self-employed | September 2024 — October 2024"
          isOpen={openAccordionId === "2"}
          onToggle={handleToggle}
        >
          <ul className="flex flex-col gap-4">
            <li>
              Developed an interactive tour guide app using Unity and Google
              Maps API.
            </li>
            <li>Created a cross-platform scheduling system.</li>
            <li>Optimized performance for mobile and desktop.</li>
            <li>Modeled 3D assets using Blender.</li>
          </ul>
        </Accordion>

        {/* Intern Web Developer */}
        <Accordion
          id="3"
          title="Intern Web Developer — San Remigio, Cebu, Philippines"
          subtitle="San Remigio Municipal Hall | February 2024 — June 2024"
          isOpen={openAccordionId === "3"}
          onToggle={handleToggle}
        >
          <ul className="flex flex-col gap-4">
            <li>Enhanced File Management System using PHP.</li>
            <li>
              Developed mobile app features with Django, React Native, and
              WebSockets.
              <ul
                className={`${styles.innerLIst} flex flex-col gap-4 pl-8 mt-4`}
              >
                <li>
                  A messaging feature for real-time communication with IT
                  support, implemented using WebSockets.
                </li>
                <li>
                  A Voucher Tracking System leveraging WebSockets for real-time
                  monitoring.
                </li>
                <li>A Budget Management System for financial tracking.</li>
              </ul>
            </li>
          </ul>
        </Accordion>
        <Accordion
          id="4"
          title="Capstone Project"
          isOpen={openAccordionId === "4"}
          onToggle={handleToggle}
        >
          <ul className="flex flex-col gap-4">
            <li>
              Developed an indoor navigation system using Unity and Blender.
            </li>
            <li>3D modeled the entire interior of the school using Blender.</li>
            <li>
              Implemented Unity&apos;s AI Navigation system using NavMesh,
              NavMesh Agent, and NavMesh Obstacle to guide characters between
              dynamic positions.
            </li>
          </ul>
        </Accordion>
        <Accordion
          id="5"
          title="Thesis Project"
          isOpen={openAccordionId === "5"}
          onToggle={handleToggle}
        >
          <ul className="flex flex-col gap-4">
            <li>
              Developed an application with Flutter to help students navigate
              inside the school and guide them through processes like payments,
              admission slips, clearances, and more.
            </li>
            <li>
              Integrated speech-to-text and text-to-speech functionalities for
              accessibility.
            </li>
            <li>
              Enabled users to search or type tasks, with the app providing
              step-by-step guidance for each process.
            </li>
            <li>
              Utilized images exclusively to guide students through navigation
              within the school, enhancing visual clarity.
            </li>
          </ul>
        </Accordion>
      </div>
    </div>
  );
}

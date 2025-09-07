"use client";
import { ReactNode } from "react";

interface AccordionProps {
  id: number | string;
  title: string;
  subtitle?: string;
  isOpen: boolean;
  onToggle: (id: number | string) => void;
  children: ReactNode;
}

export default function Accordion({
  id,
  title,
  subtitle,
  isOpen,
  onToggle,
  children,
}: AccordionProps) {
  return (
    <div className="border-b border-gray-300">
      <button
        onClick={() => onToggle(id)}
        className="w-full flex justify-between items-center py-4 text-left"
      >
        <div className="flex flex-col">
          <span className="font-semibold">{title}</span>
          {subtitle && (
            <span className="text-sm text-gray-300">{subtitle}</span>
          )}
        </div>
        <span>{isOpen ? "-" : "+"}</span>
      </button>
      {isOpen && <div className="py-2">{children}</div>}
    </div>
  );
}

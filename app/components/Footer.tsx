"use client";

import { BarChart3 } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-neutral-400 py-12">
      <div className="section-padding">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-neutral-500" />
            <span className="text-sm font-medium text-neutral-300">
              Portfolio
            </span>
          </div>
          <p className="text-xs">
            &copy; {new Date().getFullYear()} All rights reserved. Built with
            Next.js & Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}

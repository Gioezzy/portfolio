"use client";

import React from "react";
import Image from "next/image";
import { config } from "@/data/config";
import { FaEnvelope, FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";

const STACK = [
  "Node.js",
  "TypeScript",
  "Next.js",
  "React",
  "Docker",
  "Linux",
  "PostgreSQL",
  "MongoDB",
  "AWS",
  "Tailwind CSS",
];

function Page() {
  return (
    <section className="container mx-auto px-4 md:px-10 xl:px-24 pt-24 pb-20 text-zinc-200">
      <div className="grid gap-8 lg:grid-cols-3">
        <aside className="lg:col-span-1 rounded-2xl border border-zinc-700/70 bg-black/30 p-6 backdrop-blur-sm">
          <div className="flex flex-col items-center text-center gap-4">
            <Image
              src="/assets/me.jpg"
              alt={config.author}
              width={128}
              height={128}
              className="h-32 w-32 rounded-full object-cover"
            />
            <h1 className="text-2xl font-semibold">{config.author}</h1>
            <p className="text-sm text-zinc-400">Backend Developer & DevOps Enthusiast</p>
          </div>

          <div className="mt-6 space-y-3 text-sm">
            <a href={`mailto:${config.email}`} className="flex items-center gap-2 hover:text-white text-zinc-300">
              <FaEnvelope /> {config.email}
            </a>
            <a href={config.social.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-white text-zinc-300">
              <FaGithub /> GitHub
            </a>
            <a href={config.social.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-white text-zinc-300">
              <FaLinkedin /> LinkedIn
            </a>
            <a href={config.social.twitter} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-white text-zinc-300">
              <FaXTwitter /> X / Twitter
            </a>
          </div>
        </aside>

        <main className="lg:col-span-2 rounded-2xl border border-zinc-700/70 bg-black/30 p-6 md:p-8 backdrop-blur-sm">
          <h2 className="text-3xl font-semibold">About Me</h2>
          <p className="mt-4 text-zinc-300 leading-7">{config.description.long}</p>
          <p className="mt-4 text-zinc-400 leading-7">
            I enjoy building products that are reliable in production, easy to maintain,
            and pleasant to use. My focus is backend architecture, automation, and shipping
            fast without sacrificing quality.
          </p>

          <h3 className="mt-10 text-2xl font-semibold">Stack I Use</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {STACK.map((item) => (
              <span
                key={item}
                className="rounded-full border border-zinc-600 bg-zinc-800/70 px-3 py-1 text-sm text-zinc-200"
              >
                {item}
              </span>
            ))}
          </div>
        </main>
      </div>
    </section>
  );
}

export default Page;

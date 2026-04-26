import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ReactNode } from "react";
import {
  SiFastapi,
  SiFlutter,
  SiLaravel,
  SiLivewire,
  SiMysql,
  SiNextdotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiTypescript,
} from "react-icons/si";

export type Skill = {
  title: string;
  icon: ReactNode;
};

export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode;
  github?: string;
  live: string;
};

const skill = (title: string, icon: ReactNode): Skill => ({
  title,
  icon,
});

const SKILLS = {
  ts: skill("TypeScript", <SiTypescript />),
  react: skill("React", <SiReact />),
  next: skill("Next.js", <SiNextdotjs />),
  python: skill("Python", <SiPython />),
  flutter: skill("Flutter", <SiFlutter />),
  fastapi: skill("FastAPI", <SiFastapi />),
  laravel: skill("Laravel", <SiLaravel />),
  livewire: skill("Livewire", <SiLivewire />),
  filament: skill("Filament", <span className="text-base font-semibold">F</span>),
  mysql: skill("MySQL", <SiMysql />),
  postgres: skill("PostgreSQL", <SiPostgresql />),
};

const ProjectLinks = ({ live, github }: { live: string; github?: string }) => {
  const hasLive = !!live && live !== "#";

  return (
    <div className="mt-6 flex flex-wrap gap-3">
      {hasLive ? (
        <Link href={live} target="_blank" rel="noreferrer">
          <Button size="sm">Visit Website</Button>
        </Link>
      ) : null}
      {github ? (
        <Link href={github} target="_blank" rel="noreferrer">
          <Button size="sm" variant="outline">
            Source Code
          </Button>
        </Link>
      ) : null}
    </div>
  );
};

const projects: Project[] = [
  {
    id: "gan",
    category: "In Progress",
    title: "GAN",
    src: "/assets/projects-screenshots/gan/01.png",
    screenshots: ["01.png", "02.png", "03.png"],
    live: "#",
    skills: {
      frontend: [SKILLS.flutter],
      backend: [SKILLS.python, SKILLS.postgres],
    },
    content: (
      <div className="space-y-4">
        <p className="font-mono text-sm text-neutral-700 dark:text-neutral-300">
          Proyek riset yang sedang berjalan untuk eksplorasi model berbasis Python
          dengan rencana integrasi ke aplikasi mobile Flutter.
        </p>
        <ul className="list-disc pl-5 text-sm font-mono space-y-1 text-neutral-700 dark:text-neutral-300">
          <li>Masih tahap training dan validasi model</li>
          <li>Arsitektur data disiapkan di PostgreSQL</li>
          <li>Target deployment ke aplikasi mobile setelah model stabil</li>
        </ul>
        <ProjectLinks live="#" />
      </div>
    ),
  },
  {
    id: "songketid",
    category: "Web Platform",
    title: "SongketID",
    src: "/assets/projects-screenshots/songketid/01.png",
    screenshots: ["01.png", "02.png", "03.png"],
    live: "https://songket.id",
    skills: {
      frontend: [SKILLS.next, SKILLS.react, SKILLS.ts],
      backend: [SKILLS.fastapi, SKILLS.postgres],
    },
    content: (
      <div className="space-y-4">
        <p className="font-mono text-sm text-neutral-700 dark:text-neutral-300">
          Platform digital untuk memperluas akses produk songket melalui katalog,
          manajemen konten, dan alur pemesanan yang lebih modern.
        </p>
        <ul className="list-disc pl-5 text-sm font-mono space-y-1 text-neutral-700 dark:text-neutral-300">
          <li>Frontend interaktif dengan Next.js, React, dan TypeScript</li>
          <li>Layanan backend tambahan berbasis FastAPI</li>
          <li>Penyimpanan data terstruktur di PostgreSQL</li>
        </ul>
        <ProjectLinks live="https://songket.id" />
      </div>
    ),
  },
  {
    id: "nilambordir",
    category: "Business Website",
    title: "Nilam Bordir",
    src: "/assets/projects-screenshots/nilambordir/01.png",
    screenshots: ["01.png", "02.png", "03.png"],
    live: "https://nilam-bordir.vercel.app/",
    skills: {
      frontend: [SKILLS.next, SKILLS.react, SKILLS.ts],
      backend: [SKILLS.postgres],
    },
    content: (
      <div className="space-y-4">
        <p className="font-mono text-sm text-neutral-700 dark:text-neutral-300">
          Website profil dan katalog produk untuk Nilam Bordir agar pelanggan
          mudah menjelajahi layanan, portofolio, dan melakukan kontak pemesanan.
        </p>
        <ul className="list-disc pl-5 text-sm font-mono space-y-1 text-neutral-700 dark:text-neutral-300">
          <li>Arsitektur frontend modern dengan Next.js dan React</li>
          <li>Manajemen data produk berbasis PostgreSQL</li>
          <li>Fokus pada performa, SEO, dan pengalaman pengguna</li>
        </ul>
        <ProjectLinks live="https://nilam-bordir.vercel.app/" />
      </div>
    ),
  },
  {
    id: "sigap",
    category: "Operations Dashboard",
    title: "SIGAP",
    src: "/assets/projects-screenshots/sigap/01.jpg",
    screenshots: ["01.jpg"],
    live: "#",
    github: "https://github.com/Gioezzy/SIGAP",
    skills: {
      frontend: [SKILLS.laravel, SKILLS.filament],
      backend: [SKILLS.mysql],
    },
    content: (
      <div className="space-y-4">
        <p className="font-mono text-sm text-neutral-700 dark:text-neutral-300">
          Sistem internal berbasis Laravel untuk membantu monitoring data,
          operasional, dan pelaporan agar proses kerja tim lebih cepat.
        </p>
        <ul className="list-disc pl-5 text-sm font-mono space-y-1 text-neutral-700 dark:text-neutral-300">
          <li>Panel admin dibangun dengan Filament</li>
          <li>Alur CRUD dan validasi data terstruktur</li>
          <li>Integrasi database MySQL untuk kebutuhan operasional</li>
        </ul>
        <ProjectLinks
          live="#"
          github="https://github.com/Gioezzy/SIGAP"
        />
      </div>
    ),
  },
  {
    id: "ecommerce",
    category: "E-Commerce",
    title: "Ecommerce",
    src: "/assets/projects-screenshots/ecommerce/01.jpg",
    screenshots: ["01.jpg"],
    live: "#",
    github: "https://github.com/Gioezzy/ecommerce",
    skills: {
      frontend: [SKILLS.livewire, SKILLS.filament],
      backend: [SKILLS.laravel, SKILLS.mysql],
    },
    content: (
      <div className="space-y-4">
        <p className="font-mono text-sm text-neutral-700 dark:text-neutral-300">
          Aplikasi e-commerce untuk katalog produk, manajemen pesanan, dan
          administrasi toko dalam satu platform terpadu.
        </p>
        <ul className="list-disc pl-5 text-sm font-mono space-y-1 text-neutral-700 dark:text-neutral-300">
          <li>Pengelolaan produk dan order berbasis Laravel</li>
          <li>Pengalaman admin yang cepat dengan Filament</li>
          <li>Interaksi dinamis halaman menggunakan Livewire</li>
        </ul>
        <ProjectLinks
          live="#"
          github="https://github.com/Gioezzy/ecommerce"
        />
      </div>
    ),
  },
];

export default projects;

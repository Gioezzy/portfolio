export type CertificateCategory =
  | "AI"
  | "Data"
  | "Programming"
  | "Cloud/DevOps"
  | "System";

export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  issuedAt: string;
  category: CertificateCategory;
  fileUrl: string;
  verifyUrl?: string;
  featured?: boolean;
};

const certificates: Certificate[] = [
  {
    id: "cert-ai-ethics",
    title: "AI Ethics Fundamentals",
    issuer: "Learning Platform",
    issuedAt: "2026-04-25",
    category: "AI",
    fileUrl: "/assets/certificates/ALM-COURSE_4058927_aiethics.pdf",
    featured: true,
  },
  {
    id: "cert-intro-ai",
    title: "Introduction to AI",
    issuer: "Learning Platform",
    issuedAt: "2026-04-23",
    category: "AI",
    fileUrl: "/assets/certificates/ALM-COURSE_4058918_IntroductionAI.pdf",
    featured: true,
  },
  {
    id: "cert-intro-genai",
    title: "Introduction to Generative AI",
    issuer: "Learning Platform",
    issuedAt: "2026-04-23",
    category: "AI",
    fileUrl: "/assets/certificates/ALM-COURSE_4058859_IntroductionGenAI.pdf",
    featured: true,
  },
  {
    id: "cert-belajar-genai",
    title: "Belajar Penggunaan Generative AI",
    issuer: "Learning Platform",
    issuedAt: "2025-09-22",
    category: "AI",
    fileUrl: "/assets/certificates/Belajar Penggunaan Generative AI.pdf",
  },
  {
    id: "cert-prompt-engineering",
    title: "Prompt Engineering untuk Software Developer",
    issuer: "Learning Platform",
    issuedAt: "2025-09-20",
    category: "AI",
    fileUrl: "/assets/certificates/Prompt Engineering untuk Software Developer.pdf",
    featured: true,
  },
  {
    id: "cert-data-viz",
    title: "Belajar Dasar Visualisasi Data",
    issuer: "Learning Platform",
    issuedAt: "2025-09-20",
    category: "Data",
    fileUrl: "/assets/certificates/Belajar Dasar Visualisasi Data.pdf",
  },
  {
    id: "cert-python",
    title: "Memulai Pemrograman Dengan Python",
    issuer: "Learning Platform",
    issuedAt: "2025-09-20",
    category: "Programming",
    fileUrl: "/assets/certificates/Memulai Pemrograman Dengan Python.pdf",
    featured: true,
  },
  {
    id: "cert-belajar-ai",
    title: "Belajar Dasar AI",
    issuer: "Learning Platform",
    issuedAt: "2025-09-20",
    category: "AI",
    fileUrl: "/assets/certificates/Belajar Dasar AI.pdf",
  },
  {
    id: "cert-redhat-badge",
    title: "Red Hat Academy Program Learner Badge",
    issuer: "Red Hat Academy",
    issuedAt: "2024-12-24",
    category: "Cloud/DevOps",
    fileUrl:
      "/assets/certificates/2024_Red_Hat_Academy___Program_Learner_Badge20241223-26-1ysds1.pdf",
    featured: true,
  },
  {
    id: "cert-aws-academy",
    title: "AWS Academy Cloud Developing Badge",
    issuer: "AWS Academy",
    issuedAt: "2024-12-24",
    category: "Cloud/DevOps",
    fileUrl:
      "/assets/certificates/AWS_Academy_Graduate___AWS_Academy_Cloud_Developing_Badge20241223-27-nan5rf.pdf",
    featured: true,
  },
  {
    id: "cert-js",
    title: "Belajar Dasar JavaScript",
    issuer: "Learning Platform",
    issuedAt: "2024-09-30",
    category: "Programming",
    fileUrl: "/assets/certificates/Belajar Dasar JavaScript.pdf",
  },
  {
    id: "cert-rh124-attendance",
    title: "Certificate of Attendance (RH124-9.0)",
    issuer: "Red Hat Academy",
    issuedAt: "Date not listed",
    category: "System",
    fileUrl: "/assets/certificates/_Certificate of Attendance (RH124-9.0).pdf",
  },
  {
    id: "cert-introduce-java",
    title: "Introduce Java",
    issuer: "Learning Platform",
    issuedAt: "2024-07-01",
    category: "Programming",
    fileUrl: "/assets/certificates/Introduce Java.pdf",
  },
  {
    id: "cert-komdatjar-trpl1",
    title: "KOMDATJAR TRPL 1 Certificate",
    issuer: "Training Program",
    issuedAt: "2024-07-01",
    category: "Programming",
    fileUrl:
      "/assets/certificates/Giovanni YudaPrastika-KOMDATJAR TRPL 1-certificate.pdf",
  },
];

export default certificates;

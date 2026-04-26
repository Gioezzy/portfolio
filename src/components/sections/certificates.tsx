"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { FileText, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import certificates, { type CertificateCategory } from "@/data/certificates";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalTrigger,
} from "../ui/animated-modal";

const PREVIEW_COUNT = 6;

const categories: ("All" | CertificateCategory)[] = [
  "All",
  ...Array.from(new Set(certificates.map((certificate) => certificate.category))),
];

const toSafeUrl = (url: string) => encodeURI(url);

const CertificatesSection = () => {
  const [activeCategory, setActiveCategory] = useState<"All" | CertificateCategory>("All");
  const [showAll, setShowAll] = useState(false);

  const filtered = useMemo(() => {
    if (activeCategory === "All") return certificates;
    return certificates.filter((certificate) => certificate.category === activeCategory);
  }, [activeCategory]);

  const featured = filtered.filter((certificate) => certificate.featured);
  const preview = featured.length >= PREVIEW_COUNT ? featured : filtered;
  const visibleCertificates = showAll ? filtered : preview.slice(0, PREVIEW_COUNT);

  return (
    <section id="certificates" className="relative z-20 max-w-7xl mx-auto py-16 px-4">
      <Link href="#certificates">
        <h2
          className={cn(
            "bg-clip-text text-4xl text-center text-transparent md:text-7xl pt-8",
            "bg-gradient-to-b from-black/80 to-black/50",
            "dark:bg-gradient-to-b dark:from-white/80 dark:to-white/20 dark:bg-opacity-50"
          )}
        >
          Certificates
        </h2>
      </Link>

      <p className="mt-4 text-center text-sm text-zinc-500 dark:text-zinc-400">
        {certificates.length} certificates collected. Official verification links can be added later.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => {
              setActiveCategory(category);
              setShowAll(false);
            }}
            className={cn(
              "rounded-full border px-4 py-1.5 text-xs transition-colors",
              activeCategory === category
                ? "border-zinc-100 bg-zinc-100 text-zinc-900"
                : "border-zinc-700 text-zinc-300 hover:border-zinc-500"
            )}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibleCertificates.map((certificate) => (
          <Modal key={certificate.id}>
            <ModalTrigger className="w-full bg-transparent p-0">
              <article className="h-full rounded-xl border border-zinc-700/60 bg-zinc-900/40 p-5 text-left transition-transform hover:-translate-y-1">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-base font-semibold text-zinc-100 leading-snug">
                      {certificate.title}
                    </h3>
                    <p className="mt-1 text-xs text-zinc-400">{certificate.issuer}</p>
                  </div>
                  <FileText className="h-5 w-5 text-zinc-300" />
                </div>

                <div className="mt-4 flex items-center gap-2 text-[11px]">
                  <span className="rounded-full border border-zinc-600 px-2 py-0.5 text-zinc-300">
                    {certificate.category}
                  </span>
                  <span className="rounded-full border border-zinc-600 px-2 py-0.5 text-zinc-300">
                    {certificate.issuedAt}
                  </span>
                </div>

                <p className="mt-4 text-xs text-zinc-500">Tap to preview PDF</p>
              </article>
            </ModalTrigger>

            <ModalBody className="md:max-w-5xl md:max-h-[88%] overflow-auto">
              <ModalContent>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h4 className="text-lg md:text-2xl font-bold text-neutral-700 dark:text-neutral-100">
                      {certificate.title}
                    </h4>
                    <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                      {certificate.issuer} • {certificate.category} • {certificate.issuedAt}
                    </p>
                  </div>
                  {certificate.verifyUrl ? (
                    <Link
                      href={certificate.verifyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-md border border-zinc-700 px-3 py-2 text-xs"
                    >
                      Official Verify <ExternalLink className="h-3.5 w-3.5" />
                    </Link>
                  ) : (
                    <span className="rounded-md border border-zinc-700 px-3 py-2 text-xs text-zinc-400">
                      Official URL not added yet
                    </span>
                  )}
                </div>

                <div className="mt-6 h-[62vh] w-full overflow-hidden rounded-xl border border-zinc-700/50 bg-zinc-900/30">
                  <iframe
                    title={certificate.title}
                    src={toSafeUrl(certificate.fileUrl)}
                    className="h-full w-full"
                  />
                </div>
              </ModalContent>

              <ModalFooter className="gap-3 pointer-events-auto">
                <Link href={toSafeUrl(certificate.fileUrl)} target="_blank" rel="noreferrer">
                  <button className="pointer-events-auto rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-white">
                    Open PDF
                  </button>
                </Link>
                <Link href={toSafeUrl(certificate.fileUrl)} download>
                  <button className="pointer-events-auto rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-black">
                    Download
                  </button>
                </Link>
              </ModalFooter>
            </ModalBody>
          </Modal>
        ))}
      </div>

      {filtered.length > PREVIEW_COUNT ? (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="rounded-full border border-zinc-600 px-5 py-2 text-sm text-zinc-200 hover:border-zinc-400"
          >
            {showAll ? "Show Featured" : `View All (${filtered.length})`}
          </button>
        </div>
      ) : null}
    </section>
  );
};

export default CertificatesSection;

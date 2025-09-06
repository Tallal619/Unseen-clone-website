"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function ProjectCard({ title, tag, cover }) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      className="group cursor-pointer"
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl ring-1 ring-neutral-800/60">
        <Image
          src={cover}
          alt={title}
          fill
          sizes="(min-width: 1024px) 33vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          priority={false}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-60" />
      </div>
      <div className="mt-3 flex items-center gap-2 text-sm text-neutral-400">
        <span className="rounded-full border border-neutral-700 px-2 py-0.5">{tag}</span>
      </div>
      <h3 className="mt-2 text-lg">{title}</h3>
    </motion.article>
  );
}

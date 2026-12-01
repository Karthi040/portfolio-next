import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--border)]">
      <div className="container-shell grid gap-10 py-12 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="font-display text-lg font-bold tracking-[0.06em]">
            KARTHI SUBRAMANI
          </p>
          <p className="mt-3 max-w-md text-sm leading-7 text-muted">
            Web Developer / Frontend Developer — building responsive websites
            and practical digital experiences.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            {profile.email}
            <ArrowUpRight size={15} />
          </a>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted">
          <Link href="/about" className="hover:text-primary">About</Link>
          <Link href="/work" className="hover:text-primary">Work</Link>
          <Link href="/experience" className="hover:text-primary">Experience</Link>
          <Link href="/skills" className="hover:text-primary">Skills</Link>
          <Link href="/contact" className="hover:text-primary">Contact</Link>
        </div>
      </div>
      <div className="container-shell border-t border-[var(--border)] py-5 text-xs text-muted">
        © {new Date().getFullYear()} Karthi Subramani. All rights reserved.
      </div>
    </footer>
  );
}

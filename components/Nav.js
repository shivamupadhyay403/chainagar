"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  ["/menu/", "रेट लिस्ट"],
  ["/about/", "हमारी कहानी"],
  ["/contact/", "पता"],
];

export default function Nav({ hindi }) {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 10);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={`bar${scrolled ? " scrolled" : ""}`}>
      <div className="wrap">
        <Link className="logo" href="/" aria-label={`${hindi} home`}>
          <svg viewBox="0 0 40 40" aria-hidden="true">
            <path d="M8 14h24l-3 20a4 4 0 0 1-4 3H15a4 4 0 0 1-4-3z" fill="#c8652a" />
            <ellipse cx="20" cy="14" rx="12" ry="3.4" fill="#f6b73c" />
            <path className="mini-steam" d="M15 9c-3-3 3-4 0-7M21 9c-3-3 3-4 0-7M27 9c-3-3 3-4 0-7" fill="none" stroke="#fbf1de" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          {hindi}
        </Link>
        <nav className="nav" aria-label="Main">
          <ul>
            {links.map(([href, label]) => (
              <li key={href}>
                <Link href={href} aria-current={path === href ? "page" : undefined}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

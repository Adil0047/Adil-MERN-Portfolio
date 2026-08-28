"use client";

import { Menu, X } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { profile } from "../data/portfolio";

const links = ["home", "about", "skills", "projects", "experience", "education", "contact"];

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-35% 0px -55%", threshold: [0.01, 0.08] },
    );

    links.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const closeMenu = (event) => {
      if (event.key === "Escape" || window.innerWidth > 860) setOpen(false);
    };
    window.addEventListener("keydown", closeMenu);
    window.addEventListener("resize", closeMenu);
    return () => {
      window.removeEventListener("keydown", closeMenu);
      window.removeEventListener("resize", closeMenu);
    };
  }, [open]);

  const navigate = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    setOpen(false);
  };

  return (
    <motion.header
      className="nav-shell"
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
    >
      <button type="button" className="brand" onClick={() => navigate("home")} aria-label="Go to home">
        <span>{profile.initials}</span>
        <strong>{profile.name}</strong>
      </button>

      <nav className="desktop-nav" aria-label="Primary navigation">
        {links.map((link) => (
          <button
            type="button"
            key={link}
            className={active === link ? "is-active" : ""}
            aria-current={active === link ? "page" : undefined}
            onClick={() => navigate(link)}
          >
            {link}
          </button>
        ))}
      </nav>

      <button
        type="button"
        className="menu-toggle"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={open ? "Close navigation" : "Open navigation"}
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      {open && (
        <motion.nav
          id="mobile-navigation"
          className="mobile-nav"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          aria-label="Mobile navigation"
        >
          {links.map((link) => (
            <button
              type="button"
              key={link}
              aria-current={active === link ? "page" : undefined}
              onClick={() => navigate(link)}
            >
              {link}
            </button>
          ))}
        </motion.nav>
      )}
    </motion.header>
  );
}

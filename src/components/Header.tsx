"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { primaryNav } from "@/lib/content";
import { Logo } from "./Logo";

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [path]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Logo />
        <nav className="desktop-nav" aria-label="Primary">
          {primaryNav.map((item) =>
            item.children ? (
              <div className="nav-item" key={item.href}>
                <Link href={item.href} aria-current={path.startsWith(item.href) ? "page" : undefined}>
                  {item.label}
                </Link>
                <div className="nav-sub">
                  {item.children.map((child) => (
                    <Link key={child.href} href={child.href}>
                      {child.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link key={item.href} href={item.href} aria-current={path.startsWith(item.href) ? "page" : undefined}>
                {item.label}
              </Link>
            ),
          )}
        </nav>
        <Link className="btn btn-primary btn-small header-cta" href="/contact">
          Start a project
        </Link>
        <button
          className="menu-btn"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <div id="mobile-nav" className={open ? "mobile-panel is-open" : "mobile-panel"} hidden={!open}>
        {primaryNav.map((item) =>
          item.children ? (
            <details key={item.href}>
              <summary>{item.label}</summary>
              <Link href={item.href}>Overview</Link>
              {item.children.map((child) => (
                <Link key={child.href} href={child.href}>
                  {child.label}
                </Link>
              ))}
            </details>
          ) : (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ),
        )}
        <div className="mobile-block">
          <Link className="btn btn-primary" href="/contact">
            Start a project
          </Link>
        </div>
      </div>
    </header>
  );
}

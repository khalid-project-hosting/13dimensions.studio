"use client";

import { useEffect, useRef, useState } from "react";
import { portfolioNavigation, primaryNavigation } from "@/data/navigation";
import { websiteContent } from "@/data/website-content";
import { BrandIdentity } from "@/components/ui/brand-identity";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [portfolioOpen, setPortfolioOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const drawer = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    drawer.current?.querySelector<HTMLElement>("button, a")?.focus();
    const handleMenuKeys = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
        return;
      }
      if (event.key === "Tab" && drawer.current) {
        const focusable = Array.from(drawer.current.querySelectorAll<HTMLElement>("button, a[href]"));
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener("keydown", handleMenuKeys);
    return () => {
      document.removeEventListener("keydown", handleMenuKeys);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const closeMenu = () => {
    setOpen(false);
    setPortfolioOpen(false);
  };

  return (
    <>
      <header className="site-header">
        <div className="header-side header-left">
          <button
            ref={menuButton}
            className="menu-trigger"
            type="button"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="site-drawer"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="menu-glyph" aria-hidden="true"><i /><i /><i /></span>
            <span className="menu-word">Menu</span>
          </button>
        </div>
        <a className="brand-lockup" href="#home" aria-label={`${websiteContent.brand.name}, home`} onClick={closeMenu}>
          <BrandIdentity glowing />
        </a>
        <div className="header-side header-right">
          <a className="button button-primary header-cta" href="#contact">{websiteContent.home.secondaryAction} <span aria-hidden="true">↗</span></a>
        </div>
      </header>

      <button className={`drawer-backdrop${open ? " is-visible" : ""}`} type="button" onClick={closeMenu} aria-label="Close navigation menu" tabIndex={open ? 0 : -1} />
      <nav ref={drawer} id="site-drawer" className={`site-drawer${open ? " is-open" : ""}`} aria-label="Primary navigation" aria-hidden={!open}>
        <div className="drawer-topline">
          <span className="eyebrow">Navigation</span>
          <button className="drawer-close" type="button" onClick={closeMenu} aria-label="Close navigation">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
          </button>
        </div>
        <ul className="drawer-links">
          {primaryNavigation.map((item) => item.label === "Portfolio" ? (
            <li key={item.label}>
              <button className="drawer-link portfolio-toggle" type="button" aria-expanded={portfolioOpen} onClick={() => setPortfolioOpen((value) => !value)}>
                <span>{item.label}</span><span className="toggle-chevron" aria-hidden="true">{portfolioOpen ? "−" : "+"}</span>
              </button>
              {portfolioOpen && <ul className="drawer-submenu is-expanded">
                {portfolioNavigation.map((subItem) => <li key={subItem.href}><a href={subItem.href} onClick={closeMenu}>{subItem.label}</a></li>)}
              </ul>}
            </li>
          ) : (
            <li key={item.label}><a className="drawer-link" href={item.href} onClick={closeMenu}>{item.label}<span aria-hidden="true">↗</span></a></li>
          ))}
        </ul>
        <p className="drawer-note">{websiteContent.brand.name}</p>
      </nav>
    </>
  );
}

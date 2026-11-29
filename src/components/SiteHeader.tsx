import { useEffect, useState } from "react"
import { Link } from "@tanstack/react-router"

import ArrowIcon from "./ArrowIcon"
import { glassSurface } from "../styles/ui"

const links = [
  { href: "#work", label: "Work" },
  { href: "#stack", label: "Stack" },
  { href: "#experience", label: "Experience" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
]

const archiveLinks: Array<{
  key: string
  label: string
  hash?: string
  search?: { page: string }
}> = [
  { key: "portfolio", label: "Portfolio" },
  { key: "featured-work", label: "Featured work", hash: "work" },
  { key: "archive", label: "Archive", search: { page: "archive" } },
]

export default function SiteHeader({ archive = false }: { archive?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false)
      }
    }

    const handleResize = () => {
      if (window.innerWidth > 980) {
        setMenuOpen(false)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    window.addEventListener("resize", handleResize)
    return () => {
      window.removeEventListener("keydown", handleKeyDown)
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  const closeMenu = () => setMenuOpen(false)

  const navLabel = archive ? "Project archive navigation" : "Primary navigation"

  const brandClass =
    "min-w-0 truncate font-serif text-[1.2rem] font-bold text-wine max-mobile:text-[1.08rem]"
  const desktopNavLinkClass =
    "text-[0.86rem] font-medium text-muted transition-colors duration-180 ease-out hover:text-wine"
  const navCtaClass =
    "inline-flex items-center gap-[8px] rounded-full bg-wine px-[18px] py-[10px] text-[0.84rem] whitespace-nowrap text-white max-mobile:hidden"
  const mobileNavLinkClass =
    "flex items-center justify-between rounded-[14px] px-[12px] py-[10px] text-[0.92rem] font-medium text-ink transition-[background,color] duration-180 ease-out hover:bg-[rgba(122,38,56,0.07)] hover:text-wine [&_svg]:text-muted [&_svg]:opacity-70"
  const mobileNavCtaClass =
    "mt-[4px] hidden items-center justify-center gap-[8px] rounded-full bg-wine px-[18px] py-[12px] text-[0.88rem] font-semibold text-white max-mobile:inline-flex"
  const toggleBarBaseClass =
    "block h-[1.8px] w-full rounded-full bg-current transition-[transform,opacity] duration-200 ease-out"

  return (
    <header
      className={`${glassSurface} fixed top-[20px] right-0 left-0 z-50 mx-auto w-[calc(100%-40px)] max-w-[1160px] rounded-full py-[12px] pr-[14px] pl-[24px] transition-[border-radius,background,box-shadow] duration-[220ms] ease-out max-tablet:rounded-[28px] max-tablet:py-[10px] max-tablet:pr-[12px] max-tablet:pl-[20px] max-mobile:top-[10px] max-mobile:w-[calc(100%-20px)] max-mobile:rounded-[24px] max-mobile:py-[9px] max-mobile:pr-[10px] max-mobile:pl-[16px]`}
    >
      <div className="grid min-w-0 grid-cols-[1fr_auto_1fr] items-center gap-[16px] max-tablet:grid-cols-[1fr_auto]">
        {archive ? (
          <Link to="/" className={brandClass} onClick={closeMenu}>
            Adriaan’s Journal
          </Link>
        ) : (
          <a href="#top" className={brandClass} onClick={closeMenu}>
            Adriaan’s Journal
          </a>
        )}
        <nav
          aria-label={navLabel}
          className="flex gap-[30px] max-tablet:hidden"
        >
          {archive
            ? archiveLinks.map((link) => (
                <Link
                  key={link.key}
                  to="/"
                  hash={link.hash}
                  search={link.search}
                  className={desktopNavLinkClass}
                >
                  {link.label}
                </Link>
              ))
            : links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={desktopNavLinkClass}
                >
                  {link.label}
                </a>
              ))}
        </nav>
        <div className="flex items-center gap-[8px] justify-self-end">
          {archive ? (
            <Link
              to="/"
              hash="contact"
              className={navCtaClass}
              onClick={closeMenu}
            >
              Let’s talk <ArrowIcon />
            </Link>
          ) : (
            <a href="#contact" className={navCtaClass} onClick={closeMenu}>
              Let’s talk <ArrowIcon />
            </a>
          )}
          <button
            type="button"
            className="hidden h-[40px] w-[40px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-[rgba(122,38,56,0.16)] bg-[rgba(122,38,56,0.08)] p-0 text-wine transition-[background,border-color] duration-180 ease-out hover:bg-[rgba(122,38,56,0.14)] max-tablet:inline-flex"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span
              className="flex w-[16px] flex-col gap-[4px]"
              aria-hidden="true"
            >
              <span
                className={`${toggleBarBaseClass}${
                  menuOpen ? " translate-y-[5.8px] rotate-45" : ""
                }`}
              />
              <span
                className={`${toggleBarBaseClass}${
                  menuOpen ? " opacity-0" : ""
                }`}
              />
              <span
                className={`${toggleBarBaseClass}${
                  menuOpen ? " -translate-y-[5.8px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        aria-label={`${navLabel} mobile`}
        className={
          menuOpen
            ? "hidden max-tablet:mt-[10px] max-tablet:flex max-tablet:flex-col max-tablet:gap-[10px] max-tablet:border-t max-tablet:border-line max-tablet:px-[6px] max-tablet:pt-[12px] max-tablet:pb-[6px]"
            : "hidden"
        }
      >
        <div className="flex flex-col gap-[4px]">
          {archive
            ? archiveLinks.map((link) => (
                <Link
                  key={link.key}
                  to="/"
                  hash={link.hash}
                  search={link.search}
                  className={mobileNavLinkClass}
                  onClick={closeMenu}
                >
                  {link.label}
                  <ArrowIcon />
                </Link>
              ))
            : links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={mobileNavLinkClass}
                  onClick={closeMenu}
                >
                  {link.label}
                  <ArrowIcon />
                </a>
              ))}
        </div>
        {archive ? (
          <Link
            to="/"
            hash="contact"
            className={mobileNavCtaClass}
            onClick={closeMenu}
          >
            Let’s talk <ArrowIcon />
          </Link>
        ) : (
          <a href="#contact" className={mobileNavCtaClass} onClick={closeMenu}>
            Let’s talk <ArrowIcon />
          </a>
        )}
      </nav>
    </header>
  )
}

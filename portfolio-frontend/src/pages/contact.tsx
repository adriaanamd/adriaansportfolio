import ArrowIcon from "../components/ArrowIcon"
import ScrollFade from "../components/ScrollFade"
import {
  buttonCream,
  eyebrowTextSand,
  sectionHeadingTitleLight,
} from "../styles/ui"

export default function Contact() {
  return (
    <ScrollFade
      as="section"
      className="relative mt-[30px] overflow-hidden rounded-[55px_55px_0_0] bg-wine px-[max(28px,calc((100%-1144px)/2))] pt-[110px] pb-[28px] text-white after:absolute after:-top-[220px] after:-right-[200px] after:h-[600px] after:w-[600px] after:rounded-full after:border after:border-[rgba(255,255,255,0.08)] after:content-[''] max-mobile:rounded-[35px_35px_0_0] max-mobile:px-[20px]"
      id="contact"
    >
      <div className="relative z-[1] mx-auto max-w-[850px] text-center">
        <p className={eyebrowTextSand}>06 · Contact</p>
        <h2 className={sectionHeadingTitleLight}>
          Have a QA or SWE opportunity in mind?
          <br />
          <em className="font-semibold text-sand">Let’s make it fly.</em>
        </h2>
        <p className="mx-auto my-[28px] max-w-[640px] text-[rgba(255,255,255,0.7)]">
          I’m actively seeking Junior QA, SWE, and/or SDET opportunities—open to
          full-time junior roles, OJT placement, and testing challenges where
          precision, test automation, and product reliability matter.
        </p>
        <a href="mailto:amdimate43@gmail.com" className={buttonCream}>
          amdimate43@gmail.com <ArrowIcon />
        </a>
        <div className="mt-[38px] flex justify-center gap-[28px] max-mobile:flex-wrap">
          <a
            href="https://github.com/adriaanamd"
            target="_blank"
            rel="noreferrer"
            className="text-[0.78rem] text-[rgba(255,255,255,0.75)]"
          >
            GitHub ↗
          </a>
          <a
            href="https://gitlab.com/Thalanas110"
            target="_blank"
            rel="noreferrer"
            className="text-[0.78rem] text-[rgba(255,255,255,0.75)]"
          >
            GitLab ↗
          </a>
          <a
            href="https://www.linkedin.com/in/adriaan-dimate-390039260"
            target="_blank"
            rel="noreferrer"
            className="text-[0.78rem] text-[rgba(255,255,255,0.75)]"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>
      <footer className="relative z-[1] mt-[100px] flex items-center justify-between border-t border-[rgba(255,255,255,0.15)] pt-[25px] text-[0.68rem] max-mobile:flex-col max-mobile:items-start max-mobile:gap-[8px]">
        <a
          href="#top"
          className="min-w-0 truncate font-serif text-[1.2rem] font-bold text-white max-mobile:text-[1.08rem]"
        >
          Adriaan’s Journal
        </a>
        <span className="text-[rgba(255,255,255,0.55)]">
          Olongapo City, Philippines
        </span>
        <span className="text-[rgba(255,255,255,0.55)]">
          © 2026 Adriaan M. Dimate
        </span>
      </footer>
    </ScrollFade>
  )
}

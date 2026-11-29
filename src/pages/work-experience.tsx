import ScrollFade from "../components/ScrollFade"
import { experience } from "../data/experience/work-experience"
import {
  eyebrowText,
  sectionContainer,
  sectionHeadingTitle,
  splitHeading,
  splitHeadingLead,
  tagList,
  tagPill,
} from "../styles/ui"

export default function WorkExperience() {
  return (
    <ScrollFade
      as="section"
      className={`${sectionContainer} pt-[100px] pb-[120px] max-mobile:py-[84px]`}
      id="experience"
    >
      <div className={splitHeading}>
        <div>
          <p className={eyebrowText}>04 · Experience</p>
          <h2 className={sectionHeadingTitle}>
            Where I’ve
            <br />
            made an impact.
          </h2>
        </div>
        <p className={splitHeadingLead}>
          A mix of engineering, live production, quality assurance, and
          data-sensitive operations—each sharpening a different kind of care.
        </p>
      </div>
      <div className="mt-[70px]">
        {experience.map((item, index) => (
          <article
            className="grid grid-cols-[52px_minmax(0,1fr)] gap-[28px] border-t border-line py-[36px] max-mobile:grid-cols-[44px_minmax(0,1fr)] max-mobile:gap-[14px]"
            key={item.role}
          >
            <div>
              <span className="flex h-[44px] w-[44px] items-center justify-center rounded-full bg-sage-soft text-[0.72rem] font-bold text-sage-dark">
                0{index + 1}
              </span>
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-start justify-between gap-[14px]">
                <div>
                  <h3 className="m-0 text-[1.45rem] leading-[1.25] text-wine">
                    {item.role}
                  </h3>
                  <p className="mt-[6px] mb-0 text-[0.88rem] font-semibold text-sage-dark">
                    {item.company}
                  </p>
                </div>
                <span className="rounded-full bg-sage-soft px-[14px] py-[6px] text-[0.76rem] font-semibold tracking-[0.02em] whitespace-nowrap text-sage-dark max-mobile:whitespace-normal">
                  {item.dates}
                </span>
              </div>
              {item.bullets ? (
                <ul className="mt-[16px] mr-0 mb-[18px] ml-[20px] flex max-w-[760px] list-disc flex-col gap-[9px] p-0 text-[0.86rem] text-muted">
                  {item.bullets.map((bullet) => (
                    <li className="leading-[1.6]" key={bullet}>
                      {bullet}
                    </li>
                  ))}
                </ul>
              ) : (
                item.text && (
                  <p className="max-w-[640px] text-[0.87rem] text-muted">
                    {item.text}
                  </p>
                )
              )}
              <div className={tagList}>
                {item.tags.map((tag) => (
                  <span key={tag} className={tagPill}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </ScrollFade>
  )
}

import {
  AwardIcon,
  BookOpenIcon,
  BriefcaseIcon,
  FolderGit2Icon,
  GraduationCapIcon,
  LanguagesIcon,
  SparklesIcon,
  UsersIcon,
  type LucideIcon,
} from "lucide-react";

import {
  BulletList,
  MeterList,
  SkillPills,
  contactEntries,
  dateRange,
  joinNonEmpty,
} from "@/components/resume/shared";
import {
  SECTION_LABELS,
  type ResumeContent,
  type SectionId,
  type TemplateId,
} from "@/lib/resume/schema";
import {
  languageBarWidth,
  photoRadiusClass,
  resolveTheme,
  skillBarWidth,
} from "@/lib/resume/theme";
import { pageMinHeightClass, sectionGapClass } from "@/lib/resume/layout";
import { getVisibleSections } from "@/lib/resume/visibility";
import { cn } from "@/lib/utils";

const SECTION_ICONS: Record<SectionId, LucideIcon> = {
  summary: SparklesIcon,
  experience: BriefcaseIcon,
  education: GraduationCapIcon,
  skills: BookOpenIcon,
  projects: FolderGit2Icon,
  certifications: AwardIcon,
  languages: LanguagesIcon,
  awards: AwardIcon,
  references: UsersIcon,
};

function Heading({
  id,
  color,
  style = "plain",
  icons = true,
  className,
}: {
  id: SectionId;
  color: string;
  style?: "plain" | "bar" | "boxed";
  icons?: boolean;
  className?: string;
}) {
  const Icon = SECTION_ICONS[id];
  return (
    <h2
      className={cn(
        "mb-2 flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.16em] uppercase",
        style === "boxed" && "w-fit border px-2 py-0.5",
        className,
      )}
      style={{ color, borderColor: style === "boxed" ? color : undefined }}
    >
      {style === "bar" ? (
        <span className="inline-block h-3 w-1" style={{ backgroundColor: color }} />
      ) : icons ? (
        <Icon className="size-3.5 shrink-0" />
      ) : null}
      {SECTION_LABELS[id]}
    </h2>
  );
}

function ContactList({
  content,
  className,
  iconColor,
  compact = false,
}: {
  content: ResumeContent;
  className?: string;
  iconColor?: string;
  compact?: boolean;
}) {
  const contacts = contactEntries(content);
  if (!contacts.length) return null;

  return (
    <ul className={className}>
      {contacts.map((item) => {
        const Icon = item.icon;
        return (
          <li
            key={item.kind}
            className={cn(
              "flex min-w-0 items-start gap-1.5 break-words",
              compact ? "text-[10px]" : "text-[10.5px]",
            )}
          >
            <Icon
              className="mt-0.5 size-3 shrink-0"
              style={iconColor ? { color: iconColor } : undefined}
            />
            <span className="min-w-0 break-words">{item.value}</span>
          </li>
        );
      })}
    </ul>
  );
}

function ExperienceEntry({
  item,
  companyColor,
  asBlock = true,
}: {
  item: ResumeContent["experience"][number];
  companyColor: string;
  asBlock?: boolean;
}) {
  return (
    <div {...(asBlock ? { "data-resume-block": "" } : {})}>
      <div className="flex items-baseline justify-between gap-3">
        <p className="min-w-0 font-semibold text-zinc-900">{item.title}</p>
        <p className="shrink-0 text-[10px] text-zinc-500">
          {dateRange(item.startDate, item.endDate, item.current)}
        </p>
      </div>
      <p style={{ color: companyColor }}>
        {joinNonEmpty([item.company, item.location])}
      </p>
      <BulletList items={item.bullets} />
    </div>
  );
}

function ExperienceBlock({
  content,
  companyColor,
  fromIndex = 0,
}: {
  content: ResumeContent;
  companyColor: string;
  fromIndex?: number;
}) {
  const items = content.experience.slice(fromIndex);
  if (!items.length) return null;

  return (
    <div className={fromIndex > 0 ? "mt-3.5 space-y-3.5" : "space-y-3.5"}>
      {items.map((item) => (
        <ExperienceEntry key={item.id} item={item} companyColor={companyColor} />
      ))}
    </div>
  );
}

function EducationBlock({
  content,
  fromIndex = 0,
}: {
  content: ResumeContent;
  fromIndex?: number;
}) {
  const items = content.education.slice(fromIndex);
  if (!items.length) return null;

  return (
    <div className={fromIndex > 0 ? "mt-2.5 space-y-2.5" : "space-y-2.5"}>
      {items.map((item) => (
        <div key={item.id} data-resume-block="">
          <div className="flex items-baseline justify-between gap-3">
            <p className="min-w-0 font-semibold text-zinc-900">{item.school}</p>
            <p className="shrink-0 text-[10px] text-zinc-500">
              {dateRange(item.startDate, item.endDate)}
            </p>
          </div>
          <p>{joinNonEmpty([item.degree, item.field, item.location])}</p>
          {item.details ? <p>{item.details}</p> : null}
        </div>
      ))}
    </div>
  );
}

function ProjectBlock({
  content,
  companyColor,
  fromIndex = 0,
}: {
  content: ResumeContent;
  companyColor: string;
  fromIndex?: number;
}) {
  const items = content.projects.slice(fromIndex);
  if (!items.length) return null;

  return (
    <div className={fromIndex > 0 ? "mt-2.5 space-y-2.5" : "space-y-2.5"}>
      {items.map((item) => (
        <div key={item.id} data-resume-block="">
          <p className="font-semibold text-zinc-900">{item.name}</p>
          {item.url ? (
            <p className="text-[10.5px]" style={{ color: companyColor }}>
              {item.url}
            </p>
          ) : null}
          {item.description ? <p>{item.description}</p> : null}
          <BulletList items={item.bullets} />
        </div>
      ))}
    </div>
  );
}

function MainSectionLead({
  section,
  content,
  company,
}: {
  section: SectionId;
  content: ResumeContent;
  company: string;
}) {
  switch (section) {
    case "summary":
      return content.summary ? <p>{content.summary}</p> : null;
    case "experience":
      return content.experience[0] ? (
        <ExperienceEntry item={content.experience[0]} companyColor={company} asBlock={false} />
      ) : null;
    case "education":
      return content.education[0] ? (
        <div>
          <div className="flex items-baseline justify-between gap-3">
            <p className="min-w-0 font-semibold text-zinc-900">
              {content.education[0].school}
            </p>
            <p className="shrink-0 text-[10px] text-zinc-500">
              {dateRange(
                content.education[0].startDate,
                content.education[0].endDate,
              )}
            </p>
          </div>
          <p>
            {joinNonEmpty([
              content.education[0].degree,
              content.education[0].field,
              content.education[0].location,
            ])}
          </p>
          {content.education[0].details ? (
            <p>{content.education[0].details}</p>
          ) : null}
        </div>
      ) : null;
    case "projects": {
      const item = content.projects[0];
      if (!item) return null;
      return (
        <div>
          <p className="font-semibold text-zinc-900">{item.name}</p>
          {item.url ? (
            <p className="text-[10.5px]" style={{ color: company }}>
              {item.url}
            </p>
          ) : null}
          {item.description ? <p>{item.description}</p> : null}
          <BulletList items={item.bullets} />
        </div>
      );
    }
    case "awards": {
      const item = content.awards[0];
      if (!item) return null;
      return (
        <p>
          <span className="font-semibold">{item.title}</span>
          {item.issuer ? ` — ${item.issuer}` : ""}
          {item.date ? ` (${item.date})` : ""}
          {item.description ? `. ${item.description}` : ""}
        </p>
      );
    }
    case "references": {
      const item = content.references[0];
      if (!item) return null;
      return (
        <p>
          {joinNonEmpty([item.name, item.title, item.company, item.email, item.phone])}
        </p>
      );
    }
    case "skills":
    case "languages":
    case "certifications":
      return null;
    default: {
      const _exhaustive: never = section;
      return _exhaustive;
    }
  }
}

function MainSectionTail({
  section,
  content,
  company,
}: {
  section: SectionId;
  content: ResumeContent;
  company: string;
}) {
  switch (section) {
    case "experience":
      return <ExperienceBlock content={content} companyColor={company} fromIndex={1} />;
    case "education":
      return <EducationBlock content={content} fromIndex={1} />;
    case "projects":
      return (
        <ProjectBlock content={content} companyColor={company} fromIndex={1} />
      );
    case "awards":
      return (
        <>
          {content.awards.slice(1).map((item) => (
            <p key={item.id} data-resume-block="" className="mb-1.5">
              <span className="font-semibold">{item.title}</span>
              {item.issuer ? ` — ${item.issuer}` : ""}
              {item.date ? ` (${item.date})` : ""}
              {item.description ? `. ${item.description}` : ""}
            </p>
          ))}
        </>
      );
    case "references":
      return (
        <>
          {content.references.slice(1).map((item) => (
            <p key={item.id} data-resume-block="" className="mb-1.5">
              {joinNonEmpty([
                item.name,
                item.title,
                item.company,
                item.email,
                item.phone,
              ])}
            </p>
          ))}
        </>
      );
    case "summary":
    case "skills":
    case "languages":
    case "certifications":
      return null;
    default: {
      const _exhaustive: never = section;
      return _exhaustive;
    }
  }
}

function MainBody({
  content,
  sections,
  heading,
  company,
  headingStyle = "plain",
}: {
  content: ResumeContent;
  sections: SectionId[];
  heading: string;
  company: string;
  headingStyle?: "plain" | "bar" | "boxed";
}) {
  return (
    <>
      {sections.map((section, index) => (
        <section
          key={section}
          className={cn(sectionGapClass, index === 0 && "mt-0")}
        >
          <div data-resume-block="">
            <Heading id={section} color={heading} style={headingStyle} />
            <MainSectionLead section={section} content={content} company={company} />
          </div>
          <MainSectionTail section={section} content={content} company={company} />
        </section>
      ))}
    </>
  );
}

function Photo({
  url,
  name,
  shape,
  className,
}: {
  url: string;
  name: string;
  shape: ReturnType<typeof resolveTheme>["photo"];
  className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={url}
      alt={name || "Profile photo"}
      className={cn("object-cover", photoRadiusClass(shape), className)}
    />
  );
}

function SkillBlock({
  content,
  theme,
  color,
}: {
  content: ResumeContent;
  theme: ReturnType<typeof resolveTheme>;
  color: string;
}) {
  const skills = content.skills.map((skill) => skill.name);
  if (theme.skillStyle === "bars") {
    return (
      <MeterList
        items={content.skills
          .filter((skill) => skill.name.trim())
          .map((skill) => ({
            id: skill.id,
            label: skill.name,
            width: skillBarWidth(skill.name),
          }))}
        color={color}
      />
    );
  }
  if (theme.skillStyle === "pills") {
    return <SkillPills names={skills} color={color} />;
  }
  return (
    <ul className="space-y-1 text-[10.5px]">
      {skills.filter(Boolean).map((name) => (
        <li key={name}>{name}</li>
      ))}
    </ul>
  );
}

function LanguageBlock({
  content,
  bars,
  color,
}: {
  content: ResumeContent;
  bars?: boolean;
  color?: string;
}) {
  const items = content.languages.filter((item) => item.name.trim());
  if (bars && color) {
    return (
      <MeterList
        items={items.map((item) => ({
          id: item.id,
          label: item.proficiency ? `${item.name} · ${item.proficiency}` : item.name,
          width: languageBarWidth(item.proficiency),
        }))}
        color={color}
      />
    );
  }
  return (
    <ul className="space-y-1 text-[10.5px]">
      {items.map((item) => (
        <li key={item.id}>
          {item.name}
          {item.proficiency ? ` · ${item.proficiency}` : ""}
        </li>
      ))}
    </ul>
  );
}

function ProfileAside({
  content,
  sections,
  theme,
  photoUrl,
  showName,
}: {
  content: ResumeContent;
  sections: SectionId[];
  theme: ReturnType<typeof resolveTheme>;
  photoUrl?: string;
  showName: boolean;
}) {
  const light = theme.modernLayout === "light-sidebar";
  return (
    <aside
      data-resume-sidebar=""
      data-resume-sidebar-full=""
      className="min-w-0 px-5 py-8"
      style={{ backgroundColor: theme.sidebar, color: theme.sidebarText }}
    >
      {photoUrl ? (
        <Photo
          url={photoUrl}
          name={content.personal.fullName}
          shape={theme.photo}
          className={cn("mb-5 size-24", !light && "ring-2 ring-white/20")}
        />
      ) : null}
      {showName ? (
        <>
          <h1
            className={cn(
              "text-[22px] leading-tight font-semibold tracking-tight",
              light ? "text-zinc-950" : "text-white",
            )}
          >
            {content.personal.fullName || "Your Name"}
          </h1>
          {content.personal.headline ? (
            <p className="mt-2 text-[11px]" style={{ color: theme.accent }}>
              {content.personal.headline}
            </p>
          ) : null}
        </>
      ) : null}
      <div data-resume-block="" className={showName ? "mt-8" : "mt-2"}>
        <h2
          className="mb-2 text-[10px] font-semibold tracking-[0.18em] uppercase"
          style={{ color: theme.accent }}
        >
          Contact
        </h2>
        <ContactList
          content={content}
          className="space-y-1.5"
          iconColor={theme.accent}
        />
      </div>
      <SidebarMeta
        content={content}
        sections={sections}
        theme={theme}
        headingColor={theme.accent}
        dark={!light}
      />
    </aside>
  );
}

function SidebarMeta({
  content,
  sections,
  theme,
  headingColor,
  dark,
}: {
  content: ResumeContent;
  sections: SectionId[];
  theme: ReturnType<typeof resolveTheme>;
  headingColor: string;
  dark?: boolean;
}) {
  return (
    <>
      {sections.includes("skills") ? (
        <div data-resume-block="" className={sectionGapClass}>
          <h2
            className="mb-2 text-[10px] font-semibold tracking-[0.18em] uppercase"
            style={{ color: headingColor }}
          >
            Skills
          </h2>
          <SkillBlock content={content} theme={theme} color={headingColor} />
        </div>
      ) : null}
      {sections.includes("languages") ? (
        <div data-resume-block="" className={sectionGapClass}>
          <h2
            className="mb-2 text-[10px] font-semibold tracking-[0.18em] uppercase"
            style={{ color: headingColor }}
          >
            Languages
          </h2>
          <LanguageBlock
            content={content}
            bars={theme.skillStyle === "bars"}
            color={headingColor}
          />
        </div>
      ) : null}
      {sections.includes("certifications") ? (
        <div data-resume-block="" className={sectionGapClass}>
          <h2
            className="mb-2 text-[10px] font-semibold tracking-[0.18em] uppercase"
            style={{ color: headingColor }}
          >
            Certifications
          </h2>
          <ul className="space-y-2 text-[10.5px]">
            {content.certifications.map((item) => (
              <li key={item.id} data-resume-block="">
                <p className={cn("font-medium", dark && "text-white")}>{item.name}</p>
                <p className={dark ? "opacity-80" : "text-zinc-500"}>
                  {joinNonEmpty([item.issuer, item.date])}
                </p>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </>
  );
}

export function ModernTemplate({
  content,
  variant = "modern",
}: {
  content: ResumeContent;
  variant?: TemplateId;
}) {
  const theme = resolveTheme(variant, content.theme?.primary);
  const sections = getVisibleSections(content);
  const sidebarSections = sections.filter((section) =>
    ["skills", "languages", "certifications"].includes(section),
  );
  const mainSections = sections.filter(
    (section) => !sidebarSections.includes(section),
  );
  const photoUrl = content.personal.photoUrl?.trim();
  const headingLook =
    theme.headingStyle === "boxed" || theme.headingStyle === "bar"
      ? theme.headingStyle
      : "plain";

  if (theme.modernLayout === "banner") {
    return (
      <article
        className={cn(
          pageMinHeightClass,
          "font-sans text-[11px] leading-relaxed text-zinc-800",
        )}
      >
        <header
          data-resume-block=""
          className="flex items-center gap-5 px-8 py-7"
          style={{ backgroundColor: theme.sidebar, color: theme.sidebarText }}
        >
          {photoUrl ? (
            <Photo
              url={photoUrl}
              name={content.personal.fullName}
              shape={theme.photo}
              className="size-20 shrink-0 ring-2 ring-white/40"
            />
          ) : null}
          <div className="min-w-0 flex-1">
            <h1 className="text-[24px] leading-tight font-semibold tracking-tight text-white">
              {content.personal.fullName || "Your Name"}
            </h1>
            {content.personal.headline ? (
              <p className="mt-1 text-[12px]" style={{ color: theme.accent }}>
                {content.personal.headline}
              </p>
            ) : null}
            <ContactList
              content={content}
              className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1"
              iconColor={theme.accent}
              compact
            />
          </div>
        </header>
        <div className="grid grid-cols-[1fr_58mm] gap-7 px-8 py-7">
          <div>
            <MainBody
              content={content}
              sections={mainSections}
              heading={theme.heading}
              company={theme.company}
              headingStyle="bar"
            />
          </div>
          <aside className="min-w-0">
            <SidebarMeta
              content={content}
              sections={sidebarSections}
              theme={theme}
              headingColor={theme.heading}
            />
          </aside>
        </div>
      </article>
    );
  }

  if (theme.modernLayout === "rail") {
    return (
      <article
        className={cn(
          pageMinHeightClass,
          "flex font-sans text-[11px] leading-relaxed text-zinc-800",
        )}
      >
        <div className="w-2.5 shrink-0" style={{ backgroundColor: theme.sidebar }} />
        <div className="flex-1 px-8 py-8">
          <header data-resume-block="" className="mb-6 flex items-start gap-5">
            {photoUrl ? (
              <Photo
                url={photoUrl}
                name={content.personal.fullName}
                shape={theme.photo}
                className="size-20 shrink-0 ring-2"
                />
            ) : null}
            <div className="min-w-0 flex-1">
              <h1 className="text-[24px] leading-tight font-semibold tracking-tight text-zinc-950">
                {content.personal.fullName || "Your Name"}
              </h1>
              {content.personal.headline ? (
                <p className="mt-1 text-[12px]" style={{ color: theme.heading }}>
                  {content.personal.headline}
                </p>
              ) : null}
              <ContactList
                content={content}
                className="mt-3 space-y-1 text-zinc-600"
                iconColor={theme.heading}
              />
            </div>
          </header>
          <MainBody
            content={content}
            sections={mainSections}
            heading={theme.heading}
            company={theme.company}
            headingStyle={headingLook}
          />
          {sidebarSections.includes("skills") ? (
            <section className={sectionGapClass}>
              <div data-resume-block="">
                <Heading id="skills" color={theme.heading} style={headingLook} />
                <SkillBlock content={content} theme={theme} color={theme.heading} />
              </div>
            </section>
          ) : null}
          {sidebarSections.includes("languages") ? (
            <section className={sectionGapClass}>
              <div data-resume-block="">
                <Heading id="languages" color={theme.heading} style={headingLook} />
                <LanguageBlock content={content} />
              </div>
            </section>
          ) : null}
          {sidebarSections.includes("certifications") ? (
            <section className={sectionGapClass}>
              <div data-resume-block="">
                <Heading id="certifications" color={theme.heading} style={headingLook} />
                {content.certifications[0] ? (
                  <p className="mb-1">
                    {joinNonEmpty([
                      content.certifications[0].name,
                      content.certifications[0].issuer,
                      content.certifications[0].date,
                    ])}
                  </p>
                ) : null}
              </div>
              {content.certifications.slice(1).map((item) => (
                <p key={item.id} data-resume-block="" className="mb-1">
                  {joinNonEmpty([item.name, item.issuer, item.date])}
                </p>
              ))}
            </section>
          ) : null}
        </div>
      </article>
    );
  }

  if (theme.modernLayout === "infographic") {
    return (
      <article className="min-h-[297mm] font-sans text-[11px] leading-relaxed text-zinc-800">
        <header
          data-resume-block=""
          className="flex flex-col items-center px-8 py-8 text-center"
          style={{ backgroundColor: theme.sidebar, color: theme.sidebarText }}
        >
          {photoUrl ? (
            <Photo
              url={photoUrl}
              name={content.personal.fullName}
              shape={theme.photo}
              className="mb-4 size-24 ring-4 ring-white/20"
            />
          ) : null}
          <h1 className="text-[24px] leading-tight font-semibold tracking-tight text-white">
            {content.personal.fullName || "Your Name"}
          </h1>
          {content.personal.headline ? (
            <p className="mt-1 text-[12px]" style={{ color: theme.accent }}>
              {content.personal.headline}
            </p>
          ) : null}
          <ContactList
            content={content}
            className="mt-4 flex max-w-[160mm] flex-wrap justify-center gap-x-4 gap-y-1"
            iconColor={theme.accent}
            compact
          />
        </header>
        <div className="grid grid-cols-[1fr_62mm] gap-7 px-8 py-7">
          <div>
            <MainBody
              content={content}
              sections={mainSections}
              heading={theme.heading}
              company={theme.company}
            />
          </div>
          <aside>
            <SidebarMeta
              content={content}
              sections={sidebarSections}
              theme={theme}
              headingColor={theme.heading}
            />
          </aside>
        </div>
      </article>
    );
  }

  if (theme.modernLayout === "header-band") {
    return (
      <article
        data-resume-stretch-rows="auto auto 1fr"
        className="grid min-h-[297mm] grid-rows-[auto_auto_1fr] font-sans text-[11px] leading-relaxed text-zinc-800"
        style={{ backgroundColor: theme.pageBg }}
      >
        <div className="h-2.5" style={{ backgroundColor: theme.heading }} />
        <header data-resume-block="" className="flex items-start justify-between gap-6 px-8 pt-7 pb-5">
          <div>
            <h1 className="text-[26px] leading-tight font-semibold tracking-tight text-zinc-950">
              {content.personal.fullName || "Your Name"}
            </h1>
            {content.personal.headline ? (
              <p className="mt-1 text-[12px]" style={{ color: theme.heading }}>
                {content.personal.headline}
              </p>
            ) : null}
            <ContactList
              content={content}
              className="mt-3 space-y-1 text-zinc-600"
              iconColor={theme.heading}
            />
          </div>
          {photoUrl ? (
            <Photo
              url={photoUrl}
              name={content.personal.fullName}
              shape={theme.photo}
              className="size-24 shrink-0"
            />
          ) : null}
        </header>
        <div className="grid h-full min-h-0 grid-cols-[1fr_58mm] items-stretch gap-7 px-8 pb-8">
          <div>
            <MainBody
              content={content}
              sections={mainSections}
              heading={theme.heading}
              company={theme.company}
              headingStyle="bar"
            />
          </div>
          <aside
            data-resume-sidebar-full=""
            className="h-full min-h-full self-stretch rounded-xl px-4 py-4"
            style={{ backgroundColor: theme.sidebar }}
          >
            <SidebarMeta
              content={content}
              sections={sidebarSections}
              theme={theme}
              headingColor={theme.heading}
            />
          </aside>
        </div>
      </article>
    );
  }

  if (theme.modernLayout === "panel") {
    return (
      <article className="min-h-[297mm] font-sans text-[11px] leading-relaxed text-zinc-800">
        <header
          data-resume-block=""
          className="flex items-center gap-6 px-8 py-7"
          style={{ backgroundColor: theme.sidebar, color: theme.sidebarText }}
        >
          {photoUrl ? (
            <Photo
              url={photoUrl}
              name={content.personal.fullName}
              shape={theme.photo}
              className="size-20 shrink-0"
            />
          ) : null}
          <div className="min-w-0">
            <h1 className="text-[26px] leading-tight font-semibold tracking-tight text-zinc-950">
              {content.personal.fullName || "Your Name"}
            </h1>
            {content.personal.headline ? (
              <p className="mt-1 text-[12px]" style={{ color: theme.heading }}>
                {content.personal.headline}
              </p>
            ) : null}
            <ContactList
              content={content}
              className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-zinc-700"
              iconColor={theme.heading}
              compact
            />
          </div>
        </header>
        <div className="grid grid-cols-[1fr_64mm] gap-8 px-8 py-7">
          <div>
            <MainBody
              content={content}
              sections={mainSections}
              heading={theme.heading}
              company={theme.company}
            />
          </div>
          <aside
            className="h-fit rounded-2xl border px-4 py-4"
            style={{ borderColor: theme.rule, backgroundColor: theme.sidebar }}
          >
            <SidebarMeta
              content={content}
              sections={sidebarSections}
              theme={theme}
              headingColor={theme.heading}
            />
          </aside>
        </div>
      </article>
    );
  }

  const right = theme.modernLayout === "sidebar-right";
  const aside = (
    <ProfileAside
      content={content}
      sections={sidebarSections}
      theme={theme}
      photoUrl={photoUrl}
      showName={!right}
    />
  );

  return (
    <article
      data-resume-stretch-rows="1fr"
      className={cn(
        "grid min-h-[297mm] font-sans text-[11px] leading-relaxed text-zinc-800",
        right ? "grid-cols-[1fr_72mm]" : "grid-cols-[72mm_1fr]",
      )}
    >
      {right ? null : aside}
      <div className="min-w-0 bg-white px-7 py-8">
        {right ? (
          <header data-resume-block="" className="mb-5">
            <h1 className="text-[26px] leading-tight font-semibold tracking-tight text-zinc-950">
              {content.personal.fullName || "Your Name"}
            </h1>
            {content.personal.headline ? (
              <p className="mt-1 text-[12px]" style={{ color: theme.heading }}>
                {content.personal.headline}
              </p>
            ) : null}
          </header>
        ) : null}
        <MainBody
          content={content}
          sections={mainSections}
          heading={theme.heading}
          company={theme.company}
        />
      </div>
      {right ? aside : null}
    </article>
  );
}

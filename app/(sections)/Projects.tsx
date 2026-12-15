"use client";
import MaxWidthContainer from "@/components/MaxWidthContainer";
import SectionHeader from "@/components/SectionHeader";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "cn";

enum status {
  WORKING,
  FINISHED,
  PREP,
}

const statusStyles: Record<status, string> = {
  [status.WORKING]: "text-yellow-400 bg-yellow-400",
  [status.FINISHED]: "text-green-400 bg-green-400",
  [status.PREP]: "text-blue-400 bg-blue-400",
};

interface PROJECT_DATA {
  title: string;
  subtitle: string;
  tools: string[];
  href: string;
  currentStatus: status;
}

const DATA: PROJECT_DATA[] = [
  {
    title: "The-Voice-Of-pwr",
    subtitle: "Frontend Developer",
    tools: ["Next.js", "Tailwind CSS", "shadcn/ui"],
    href: "https://github.com/robuspospolitus/the-voice-of-pwr",
    currentStatus: status.FINISHED,
  },
  {
    title: "Boolean-solver",
    subtitle: "Frontend & Backend Developer",
    tools: ["Next.js", "Tailwind CSS", "JavaScript"],
    href: "https://github.com/Qnsay0/boolean-solver",
    currentStatus: status.FINISHED,
  },
  {
    title: "Portfolio",
    subtitle: "Frontend Developer",
    tools: ["Next.js", "Tailwind CSS", "Framer Motion", "shadcn/ui"],
    href: "/",
    currentStatus: status.WORKING,
  },
  {
    title: "Eventownik",
    subtitle: "Frontend Developer",
    tools: ["Next.js", "Tailwind CSS", "shadcn/ui"],
    href: "https://solvro.pwr.edu.pl/en/portfolio/eventownik/",
    currentStatus: status.WORKING,
  },
  {
    title: "Taskly",
    subtitle: "Frontend @ Backend Developer",
    tools: ["Next.js", "Tailwind CSS", "shadcn/ui", "Prisma", "PostgresSQL"],
    href: "https://github.com/Qnsay0/taskly-workspace",
    currentStatus: status.WORKING,
  },
];

const Projects = () => {
  return (
    <MaxWidthContainer className={"px-4 mt-30"}>
      <SectionHeader sectionName="My work" index="03" id="my-work" />
      {DATA.map((project, i) => (
        <Link
          key={project.title}
          href={project.href}
          target="_blank"
          rel="noreferrer"
          className="block"
        >
          <motion.div
            initial={{ y: "100%", opacity: 0 }}
            viewport={{ once: true, amount: "some" }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{
              duration: 0.6,
              delay: 0.1 * i,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <ProjectCard {...project} />
          </motion.div>
        </Link>
      ))}
    </MaxWidthContainer>
  );
};

const ProjectCard = ({
  title,
  subtitle,
  tools,
  currentStatus,
}: PROJECT_DATA) => {
  return (
    <div className="px-2 mt-10 flex flex-col gap-5 ">
      <div className="flex flex-col lg:flex-row lg:items-center gap-4">
        <div className="flex flex-row gap-2">
          <h1 className="hover:text-white/70 truncate text-white duration-100 ease-in-out uppercase font-display text-[clamp(4.5rem,10.5vw,7.5rem)] leading-none">
            {title}
          </h1>
          <div className="relative ">
            <div
              className={cn(
                statusStyles[currentStatus],
                "size-2 rounded-full animate-ping absolute top-50%",
              )}
            />
            <div
              className={cn(
                statusStyles[currentStatus],
                "size-2 rounded-full absolute",
              )}
            />
          </div>
        </div>
        <div className="text-white lg:ml-auto space-y-2 text-sm ">
          <p className="lg:text-right">{subtitle}</p>
          <ul className="flex flex-wrap gap-2 justify-start lg:justify-end  text-muted-foreground max-w-xs">
            {tools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </div>
      </div>

      <Separator className="bg-ink-3" />
    </div>
  );
};

export default Projects;

"use client";

export interface Project {
    id?: string;
    name: string;
    description: string;
    url: string;
    createdAt?: string;
}

interface ProjectListProps {
    projects?: Project[];
}

function ProjectCard({ project, showDivider }: { project: Project; showDivider: boolean }) {
    const hasUrl = Boolean(project.url && project.url !== "#");

    const cardClass = [
        "group -mx-3 rounded-md px-3 py-3 transition-colors",
        showDivider ? "mb-4 border-b border-border" : "",
        hasUrl
            ? "block hover:bg-accent/5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            : "cursor-default",
    ]
        .filter(Boolean)
        .join(" ");

    const content = (
        <>
            <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-foreground">
                    {project.name}
                    {hasUrl && (
                        <span className="ml-1 inline-block text-xs text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                            ↗
                        </span>
                    )}
                </span>
                {project.createdAt && (
                    <span className="ml-auto shrink-0 text-xs text-muted-foreground">
                        {project.createdAt}
                    </span>
                )}
            </div>
            {project.description && (
                <p className="mt-1.5 whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground transition-colors group-hover:text-foreground">
                    {project.description}
                </p>
            )}
        </>
    );

    if (hasUrl) {
        return (
            <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className={cardClass}
            >
                {content}
            </a>
        );
    }

    return <div className={cardClass}>{content}</div>;
}

export default function ProjectList({ projects = [] }: ProjectListProps) {
    const half = Math.ceil(projects.length / 2);
    const leftProjects = projects.slice(0, half);
    const rightProjects = projects.slice(half);

    return (
        <div>
            <header className="mb-8 flex items-baseline gap-3">
                <span className="text-xs tracking-[2px] text-muted-foreground">
                    PROJECTS
                </span>
                <span className="text-xs text-muted-foreground">—</span>
                <a
                    href="https://github.com/homura0x00"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-muted-foreground transition-colors hover:text-foreground"
                >
                    github ↗
                </a>
            </header>

            <main>
                {projects.length === 0 ? (
                    <p className="py-8 text-sm text-muted-foreground">
                        No projects yet.
                    </p>
                ) : (
                    <>
                        {/* Desktop: 2 columns (column-wise order) */}
                        <div className="hidden gap-14 lg:grid lg:grid-cols-2">
                            <div className="flex flex-col">
                                {leftProjects.map((project, i) => (
                                    <ProjectCard
                                        key={project.id ?? `${project.name}-${i}`}
                                        project={project}
                                        showDivider={i < leftProjects.length - 1}
                                    />
                                ))}
                            </div>
                            <div className="flex flex-col">
                                {rightProjects.map((project, i) => (
                                    <ProjectCard
                                        key={project.id ?? `${project.name}-${half + i}`}
                                        project={project}
                                        showDivider={i < rightProjects.length - 1}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Mobile: 1 column */}
                        <div className="flex flex-col lg:hidden">
                            {projects.map((project, i) => (
                                <ProjectCard
                                    key={project.id ?? `${project.name}-${i}`}
                                    project={project}
                                    showDivider={i < projects.length - 1}
                                />
                            ))}
                        </div>
                    </>
                )}
            </main>

            <footer className="mt-7 border-t border-border pt-3 text-right text-xs text-muted-foreground">
                {projects.length} {projects.length === 1 ? "project" : "projects"}
            </footer>
        </div>
    );
}
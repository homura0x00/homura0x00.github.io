import { ArrowUpRight } from "lucide-react";

type FooterLink = {
    title: string;
    href: string;
    external?: boolean;
};

type FooterColumn = {
    title: string;
    items: FooterLink[];
};

const helpLists: FooterColumn[] = [
    {
        title: "About",
        items: [
            { title: "About us", href: "/about" },
            {
                title: "About the project",
                href: "https://github.com/homura0x00/homura0x00.github.io",
                external: true,
            },
        ],
    },
    {
        title: "Connect",
        items: [
            {
                title: "Bilibili",
                href: "https://space.bilibili.com/37937494",
                external: true,
            },
            {
                title: "Github",
                href: "https://github.com/homura0x00",
                external: true,
            },
        ],
    },
];

export default function HelpLists() {
    return (
        <nav
            aria-label="Footer"
            className="flex w-full flex-wrap justify-between gap-x-6 gap-y-8 sm:w-fit sm:flex-nowrap sm:justify-start sm:gap-x-16 md:gap-x-24"
        >
            {helpLists.map((column) => (
                <div key={column.title}>
                    <h3 className="text-xs font-normal uppercase tracking-[2px] text-muted-foreground/70">
                        {column.title}
                    </h3>
                    <ul className="mt-4 flex flex-col items-start gap-2.5">
                        {column.items.map((item) => (
                            <li key={item.title}>
                                <a
                                    href={item.href}
                                    {...(item.external
                                        ? { target: "_blank", rel: "noopener noreferrer" }
                                        : {})}
                                    className="group inline-flex items-start gap-1 rounded-sm text-sm leading-5 text-muted-foreground transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                >
                                    {item.title}
                                    {item.external && (
                                        <ArrowUpRight
                                            aria-hidden="true"
                                            className="mt-0.5 size-3.5 shrink-0 text-muted-foreground/40 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                                        />
                                    )}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </nav>
    );
}

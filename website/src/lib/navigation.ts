const base = import.meta.env.BASE_URL;

export interface NavLink {
    label: string;
    href: string;
}

/** The main sections, in one order everywhere: header, mobile menu and footer. */
export const sectionLinks: NavLink[] = [
    { label: "Explore", href: `${base}explore/` },
    { label: "Artificial Intelligence", href: `${base}artificial-intelligence/` },
    { label: "Engineering", href: `${base}engineering/` },
    { label: "Perspectives", href: `${base}perspectives/` },
    { label: "Living Lab", href: `${base}lab/` },
];

export const aboutLink: NavLink = { label: "About", href: `${base}about/` };

/** True when `pathname` is the link's page or one of its children. */
export function isCurrent(link: NavLink, pathname: string): boolean {
    const path = pathname.endsWith("/") ? pathname : `${pathname}/`;
    return path === link.href || path.startsWith(link.href);
}

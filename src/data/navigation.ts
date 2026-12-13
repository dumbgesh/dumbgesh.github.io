export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: "me", label: "me", href: "#me" },
  { id: "experience", label: "experience", href: "#experience" },
  { id: "projects", label: "projects", href: "#projects" },
  { id: "skills", label: "skills", href: "#skills" },
  { id: "blogs", label: "blogs", href: "#blogs" },
  { id: "certifications", label: "certifications", href: "#certifications" },
  { id: "connect", label: "connect", href: "#connect" },
];

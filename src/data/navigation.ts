export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: "me", label: "Me", href: "#me" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "blogs", label: "Blogs", href: "#blogs" },
  { id: "certifications", label: "Certifications", href: "#certifications" },
  { id: "connect", label: "Connect", href: "#connect" },
];

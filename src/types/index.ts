export interface Project {
  slug: string;
  title: string;
  description: string;
  impact?: string;
  longDescription: string;
  tech: string[];
  image: string;
  featured: boolean;
  github?: string;
  demo?: string;
  /** Label for the `demo` link. Defaults: "Demo" on cards, "Live demo" on the project page. */
  demoLabel?: string;
  video?: string;
  status?: string;
  category: string;
  /**
   * Shipment stage. Omitted = shipped (existing behavior). Set to "upcoming"
   * for projects that exist but aren't released yet — their cards render
   * visually distinct (dimmed, "In Progress" pill, no external links).
   */
  stage?: "shipped" | "upcoming";

  // Case-study fields for /projects/[slug]. All optional: a section whose
  // field is empty is not rendered.
  /** One-line result, shown under the title and used as the meta description. */
  outcome?: string;
  role?: string;
  timeline?: string;
  team?: string;
  problem?: string;
  built?: string[];
  howItWorks?: string;
  /** Path under /public to a diagram shown with "How it works". */
  diagram?: string;
  challenge?: { title: string; body: string };
  results?: string[];
  next?: string[];
  gallery?: { src: string; alt: string; caption: string }[];
  order?: number;
}

export interface Skill {
  name: string;
  category: string;
}

export interface Social {
  label: string;
  href: string;
  icon: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  publishedDate?: string;
  tags?: string[];
  status?: "draft" | "published";
}

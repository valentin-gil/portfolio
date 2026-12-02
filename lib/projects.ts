export type ProjectLanguage = "fr" | "en";

export type ProjectMedia =
  | {
      src: string;
      type: "image";
      alt: Record<ProjectLanguage, string>;
    }
  | {
      src: string;
      type: "video";
      alt: Record<ProjectLanguage, string>;
      poster?: string;
    }
  | {
      type: "youtube";
      videoId: string;
      alt: Record<ProjectLanguage, string>;
      poster?: string;
    };

export interface Project {
  slug: string;
  title: Record<ProjectLanguage, string>;
  description: Record<ProjectLanguage, string>;
  date: Record<ProjectLanguage, string>;
  category: Record<ProjectLanguage, string>;
  tags: string[];
  media: ProjectMedia[];
  links: {
    label: Record<ProjectLanguage, string>;
    url: string;
  }[];
}

export const projects: Project[] = [
  {
    slug: "mmi-planning",
    title: { fr: "MMI Planning", en: "MMI Planning" },
    description: {
      fr: "Application web pour consulter son emploi du temps et ceux des autres groupes d'élèves, actualisé en temps réel avec possibilité de partager les cours entre utilisateurs.",
      en: "Web application to view one's schedule and those of other student groups, updated in real-time with the ability to share classes between users.",
    },
    date: { fr: "08/09/2025", en: "2025-09-08" },
    category: { fr: "Application web", en: "Web application" },
    tags: ["React", "TypeScript", "Vite"],
    media: [
      {
        src: "/mmi-planning-1.png",
        type: "image",
        alt: {
          fr: "Vue de MMI Planning",
          en: "MMI Planning overview",
        },
      },
      {
        src: "/mmi-planning-2.png",
        type: "image",
        alt: {
          fr: "Interface de MMI Planning",
          en: "MMI Planning interface",
        },
      },
      {
        src: "/mmi-planning-3.png",
        type: "image",
        alt: {
          fr: "Emploi du temps dans MMI Planning",
          en: "Schedule in MMI Planning",
        },
      },
    ],
    links: [
      {
        label: { fr: "Visiter le site", en: "Visit website" },
        url: "https://mmi-planning.vgil.fr/",
      },
    ],
  },
  {
    slug: "cineroule",
    title: { fr: "Cineroule", en: "Cineroule" },
    description: {
      fr: "Site web interactif permettant aux utilisateurs de voter pour leurs designs d'affiches de films préférés. Interface intuitive avec système de vote en temps réel et options d'accessibilité.",
      en: "Interactive website allowing users to vote for their favorite movie poster designs. Intuitive interface with real-time voting system and accessibility options.",
    },
    date: { fr: "14/06/2025", en: "2025-06-14" },
    category: { fr: "Site web participatif", en: "Interactive website" },
    tags: ["PHP", "CSS", "JavaScript"],
    media: [
      {
        src: "/cineroule-1.png",
        type: "image",
        alt: {
          fr: "Vue de Cineroule",
          en: "Cineroule overview",
        },
      },
      {
        src: "/cineroule-2.png",
        type: "image",
        alt: {
          fr: "Interface de Cineroule",
          en: "Cineroule interface",
        },
      },
      {
        src: "/cineroule-3.png",
        type: "image",
        alt: {
          fr: "Affiche de film dans Cineroule",
          en: "Movie poster in Cineroule",
        },
      },
    ],
    links: [
      {
        label: { fr: "Visiter le site", en: "Visit website" },
        url: "https://vgil.alwaysdata.net/s2-cine-itinerant",
      },
    ],
  },
];

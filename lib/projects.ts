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
  cardDescription?: Record<ProjectLanguage, string>;
  date: Record<ProjectLanguage, string>;
  tags: string[];
  media: ProjectMedia[];
  links: {
    label: Record<ProjectLanguage, string>;
    url: string;
  }[];
}

export const projects: Project[] = [
  {
    slug: "le-petit-bonhomme-rouge",
    title: { fr: "Le Petit Bonhomme Rouge", en: "The Little Red Man" },
    description: {
      fr: "Court-métrage réalisé pour la 9ᵉ édition du Concours Grand Angle de la Fondation MAIF, dont le thème est l'usage des « nudges » (incitations douces) pour agir sur nos biais cognitifs et nos comportements. Un jeune homme jette son sandwich dans une poubelle devenue un jeu grâce à une animation, puis traverse la route en répondant à ses messages. Le piéton rouge du feu s'anime pour l'alerter, mais trop tard. Il se réveille, et le feu passe au vert. Le film montre qu'un message ludique et bien placé peut changer un geste du quotidien.\n\nMon rôle : acteur, participation au scénario, au découpage technique, au repérage des lieux, à la prise de vue et aux bruitages, au sein d'une équipe de cinq étudiants.",
      en: "Short film for the Concours Grand Angle of the Fondation MAIF on the theme of nudges. Actor, contribution to the script, technical breakdown, location scouting, and sound.",
    },
    cardDescription: {
      fr: "Court-métrage pour le Concours Grand Angle de la Fondation MAIF sur le thème des nudges. Acteur, contribution au scénario, au découpage technique, au repérage et au son.",
      en: "Short film for the Concours Grand Angle of the Fondation MAIF on the theme of nudges. Actor, contribution to the script, technical breakdown, location scouting, and sound.",
    },
    date: { fr: "13/05/2025", en: "2025-05-13" },
    tags: ["Vidéo", "Court-métrage"],
    media: [
      {
        type: "youtube",
        videoId: "p9qn_o0ZTe8",
        poster: "/le-petit-bonhomme-rouge.jpg",
        alt: {
          fr: "Miniature de Le Petit Bonhomme Rouge",
          en: "Thumbnail of The Little Red Man",
        },
      }
    ],
    links: [
      {
        label: { fr: "Voir la page du concours", en: "View the contest page" },
        url: "https://concoursgrandangle.fondation-maif.fr/video/le-petit-bonhomme-rouge/",
      }
    ]
  },
  {
    slug: "mmi-planning",
    title: { fr: "MMI Planning", en: "MMI Planning" },
    description: {
      fr: "Application web pour consulter son emploi du temps et ceux des autres groupes d'élèves, actualisé en temps réel avec possibilité de partager les cours entre utilisateurs.",
      en: "Web application to view one's schedule and those of other student groups, updated in real-time with the ability to share classes between users.",
    },
    cardDescription: {
      fr: "Consultez et partagez les emplois du temps des groupes MMI, actualisés en temps réel.",
      en: "View and share MMI group schedules, updated in real time.",
    },
    date: { fr: "08/09/2025", en: "2025-09-08" },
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
    cardDescription: {
      fr: "Un site participatif pour voter pour ses affiches de films préférées.",
      en: "A community site for voting on favorite movie posters.",
    },
    date: { fr: "14/06/2025", en: "2025-06-14" },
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

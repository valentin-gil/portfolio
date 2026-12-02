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
  tags: Record<ProjectLanguage, string>[];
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
    tags: [
      { fr: "Vidéo", en: "Video" },
      { fr: "Court-métrage", en: "Short film" },
    ],
    media: [
      {
        type: "youtube",
        videoId: "p9qn_o0ZTe8",
        poster: "/le-petit-bonhomme-rouge/thumbnail.jpg",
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
    slug: "programme-apf",
    title: { fr: "Programme APF France Handicap", en: "APF France Handicap Planning" },
    description: {
      fr: "Modèle de carrousel Instagram créé pour APF France handicap, délégation Charente, afin d'annoncer chaque fin de mois le programme des activités du mois suivant.\n\nLe besoin : l'équipe charentaise publie ce post tous les mois, et il lui fallait un support rapide à mettre à jour, cohérent d'un mois à l'autre et fidèle à l'identité de l'association.\n\nCe que j'ai fait : un carrousel de quatre slides (couverture, deux slides de calendrier, slide de contact avec le logo de l'association. Je me suis appuyé sur la charte graphique de l'association et sur la communication du compte national, pour que la délégation s'inscrive dans la même famille visuelle. Chaque activité suit la même structure, avec jour, titre, horaires, tarif si besoin et une icône, pour qu'on la repère d'un coup d'œil. La mise en page est lisible sur mobile et accessible : textes larges, forts contrastes, une information par ligne.\n\nLe résultat : un modèle réutilisable. Pour publier un nouveau programme, l'équipe n'a qu'à changer le mois, les dates et les activités, sans reprendre la mise en page.\n\nMon rôle : conception graphique, adaptation de la charte, création du modèle Canva",
      en: "Instagram carousel template for APF France handicap Charente to announce the monthly activity program.\n\nThe need: the Charente team publishes this post every month, and they needed a support that is quick to update, consistent from month to month, and faithful to the association's identity.\n\nWhat I did: a four-slide carousel (cover, two calendar slides, contact slide with the association's logo). I relied on the association's graphic charter and the national account's communication so that the delegation fits into the same visual family. Each activity follows the same structure, with day, title, time, price if needed, and an icon for quick recognition. The layout is readable on mobile and accessible: large texts, high contrast, one piece of information per line.\n\nThe result: a reusable template. To publish a new program, the team only needs to change the month, dates, and activities without redoing the layout.\n\nMy role: graphic design, adaptation of the charter, creation of the Canva template.",
    },
    cardDescription: {
      fr: "Modèle de carrousel Instagram pour APF France handicap Charente : le programme mensuel des activités, dans la charte de l'association, simple à réutiliser par l'équipe chaque mois.",
      en: "Instagram carousel template for APF France handicap Charente: the monthly activity program, in the association's branding, easy for the team to reuse each month.",
    },
    date: { fr: "27/11/2026", en: "2026-11-27" },
    tags: [{ fr: "Graphisme", en: "Graphic design" }],
    media: [
      {
        src: "/programme-apf/1.png",
        type: "image",
        alt: {
          fr: "Première image du post Instagram du Programme de décembre de l'APF France Handicap délégation Charente",
          en: "First image of the Instagram post for the December program of APF France Handicap Charente delegation",
        },
      },
      {
        src: "/programme-apf/2.png",
        type: "image",
        alt: {
          fr: "Deuxième image du post Instagram du Programme de décembre de l'APF France Handicap délégation Charente",
          en: "Second image of the Instagram post for the December program of APF France Handicap Charente delegation",
        },
      },
      {
        src: "/programme-apf/3.png",
        type: "image",
        alt: {
          fr: "Troisième image du post Instagram du Programme de décembre de l'APF France Handicap délégation Charente",
          en: "Third image of the Instagram post for the December program of APF France Handicap Charente delegation",
        },
      },
      {
        src: "/programme-apf/4.png",
        type: "image",
        alt: {
          fr: "Quatrième image du post Instagram du Programme de décembre de l'APF France Handicap délégation Charente",
          en: "Fourth image of the Instagram post for the December program of APF France Handicap Charente delegation",
        },
      }
    ],
    links: []
  }
];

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
    slug: "interview-inside-therapeutics",
    title: {
      fr: "Interview de Thomas Guerinier - Inside Therapeutics",
      en: "Interview with Thomas Guerinier - Inside Therapeutics",
    },
    description: {
      fr: "Vidéo de vulgarisation réalisée en équipe, dans le cadre de ma formation, avec Inside Therapeutics, entreprise de biotechnologie spécialisée en nanomédecine et en production de thérapies à base d'ARN. Le projet répondait à une problématique : comment mettre en valeur les Objectifs de Développement Durable 3 (bonne santé et bien-être) et 9 (industrie, innovation et infrastructures) auprès du grand public grâce aux supports digitaux ?\n\nLe projet : Une vidéo de 2 min 10 à 2 min 40 en 16/9, construite autour de l'interview du CEO, Thomas Guerinier, qui dicte le fil de l'histoire : la naissance de l'entreprise, ses technologies (comme TAMARA, système de microfluidique pour fabriquer des nanoparticules), les difficultés rencontrées et l'impact attendu. L'interview est complétée par des plans de coupe du laboratoire et des témoignages de collaborateurs. L'enjeu : rendre accessible un sujet scientifique complexe, avec un ton humain et un rythme dynamique, intégrés à la direction artistique.\n\nLa préparation : Avant le tournage, nous avons rédigé une note d'intention, un séquencier plan par plan, une liste de questions pour l'interview et la liste du matériel, et nous avons demandé les autorisations de tournage à l'entreprise.\n\nMon rôle : le son. J'ai pris en charge toute la captation sonore le jour du tournage : maniement de la perche, installation et réglage des micros HF, vérification du son pendant les prises. J'ai ensuite réalisé le montage du son de la vidéo.\n\nRésultat : Une vidéo dynamique et accessible, présentée lors de notre soutenance de projet.",
      en: "Educational video created in a team, as part of my training, with Inside Therapeutics, a biotechnology company specializing in nanomedicine and RNA-based therapies. The project addressed a problem: how to highlight Sustainable Development Goals 3 (good health and well-being) and 9 (industry, innovation, and infrastructure) to the general public through digital media?\n\nThe project: A 2 min 10 to 2 min 40 video in 16/9 format, built around an interview with the CEO, Thomas Guerinier, who guides the story: the company's inception, its technologies (like TAMARA, a microfluidic system for producing nanoparticles), challenges faced, and expected impact. The interview is complemented by B-roll footage of the laboratory and employee testimonials. The challenge: making a complex scientific topic accessible, with a human tone and dynamic pacing, integrated into the artistic direction.\n\nPreparation: Before filming, we wrote a statement of intent, a shot-by-shot storyboard, a list of interview questions, and an equipment checklist, and we obtained filming permissions from the company.\n\nMy role: sound. I was responsible for all sound recording on the day of filming: handling the boom pole, setting up and adjusting wireless microphones, and monitoring audio during takes. I then edited the video's sound.\n\nResult: A dynamic and accessible video presented during our project defense.",
    },
    cardDescription: {
      fr: "Vidéo de vulgarisation autour de l'interview du CEO d'Inside Therapeutics, entreprise de biotechnologie spécialisée dans les thérapies à base d'ARN. Captation sonore sur le tournage (perche, micros HF) et montage du son.",
      en: "Educational video around the interview of the CEO of Inside Therapeutics, a biotechnology company specialized in RNA-based therapies. Sound recording on the shoot (boom, HF microphones) and sound editing.",
    },
    date: { fr: "07/01/2026", en: "2026-01-07" },
    tags: [
      { fr: "Vidéo", en: "Video" },
      { fr: "Interview", en: "Interview" },
    ],
    media: [
      {
        type: "youtube",
        videoId: "9rts5V1GUdM",
        alt: {
          fr: "Miniature de l'interview de Thomas Guerinier - Inside Therapeutics",
          en: "Thumbnail of the interview of Thomas Guerinier - Inside Therapeutics",
        },
      },
    ],
    links: [
      {
        label: { fr: "Voir la vidéo", en: "View the video" },
        url: "https://youtu.be/9rts5V1GUdM",
      },
    ],
  },
  {
    slug: "apf-france-handicap-16",
    title: {
      fr: "APF France Handicap Charente",
      en: "APF France Handicap Charente",
    },
    description: {
      fr: "Projet de communication mené pour APF France handicap, délégation Charente, en équipe de 4 personnes. L'objectif : donner à la délégation une communication plus cohérente, plus visible et alignée avec l'identité de l'association au niveau national.\n\nLa démarche :\n1. Analyse de l'existant : état des lieux des supports et des réseaux de la délégation (contenus, fréquence, ton, forces et faiblesses).\n2. Benchmark : comparaison avec la communication du compte national et d'autres délégations, ainsi que d'associations proches, pour repérer les bonnes pratiques et ce qui fonctionne auprès du public.\n3. Objectifs de communication : définition de ce que la délégation veut obtenir et des publics à toucher.\n4. Plan média : choix des plateformes, des formats et du rythme de publication, selon les objectifs et les ressources de l'équipe.\n5. Création de visuels : conception de supports dans la charte graphique de l'association, dont un modèle de publication mensuelle réutilisable.\n\nUn livrable concret : le modèle du programme mensuel. Carrousel Instagram annonçant chaque mois les activités de la délégation. Il suit la charte de l'association, reste proche de la communication du compte national et peut être repris par l'équipe charentaise sans passer par moi : il suffit de changer le mois, les dates et les activités.\n\nMon rôle : analyse de l'existant, participation à l'élaboration du plan média, conception des visuels (pictogrammes, affiches), conception du modèle de programme mensuel.",
      en: "Communication project for APF France handicap, Charente delegation, in a team of 4. The goal: give the delegation a more coherent, visible communication aligned with the national association's identity.\n\nThe approach:\n1. Analysis of the existing situation: assessment of the delegation's materials and networks (content, frequency, tone, strengths and weaknesses).\n2. Benchmark: comparison with the national account and other delegations, as well as similar associations, to identify best practices and what works with the audience.\n3. Communication objectives: definition of what the delegation wants to achieve and the target audiences.\n4. Media plan: selection of platforms, formats, and publication rhythm based on objectives and team resources.\n5. Creation of visuals: design of materials following the association's graphic charter, including a reusable monthly publication template.\n\nA tangible deliverable: the monthly program template. An Instagram carousel announcing each month's activities for the delegation. It follows the association's charter, aligns with the national account's communication, and can be reused by the Charente team without my involvement: just change the month, dates, and activities.\n\nMy role: analysis of the existing situation, contribution to media plan development, design of visuals (pictograms, posters), design of the monthly program template.",
    },
    cardDescription: {
      fr: "Stratégie de communication pour APF France handicap Charente : analyse de l'existant, benchmark, objectifs, plan média et création de visuels, dont un modèle de programme mensuel réutilisable.",
      en: "Communication strategy for APF France handicap Charente: analysis of the existing situation, benchmark, objectives, media plan, and creation of visuals, including a reusable monthly program template.",
    },
    date: { fr: "27/11/2026", en: "2026-11-27" },
    tags: [
      { fr: "Stratégie de communication", en: "Communication strategy" },
      { fr: "Graphisme", en: "Graphic design" },
    ],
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
      },
    ],
    links: [],
  },
  {
    slug: "le-petit-bonhomme-rouge",
    title: { fr: "Le Petit Bonhomme Rouge", en: "The Little Red Man" },
    description: {
      fr: "Court-métrage réalisé pour la 9ᵉ édition du Concours Grand Angle de la Fondation MAIF, dont le thème est l'usage des « nudges » (incitations douces) pour agir sur nos biais cognitifs et nos comportements. Un jeune homme jette son sandwich dans une poubelle devenue un jeu grâce à une animation, puis traverse la route en répondant à ses messages. Le piéton rouge du feu s'anime pour l'alerter, mais trop tard. Il se réveille, et le feu passe au vert. Le film montre qu'un message ludique et bien placé peut changer un geste du quotidien.\n\nMon rôle : acteur, participation au scénario, au découpage technique, au repérage des lieux, à la prise de vue et aux bruitages, au sein d'une équipe de cinq étudiants.",
      en: "Short film created for the 9th edition of the Concours Grand Angle of the Fondation MAIF, whose theme is the use of \"nudges\" to influence our cognitive biases and behaviors. A young man throws his sandwich into a trash can that has become a game thanks to an animation, then crosses the street while responding to his messages. The red pedestrian light animates to alert him, but it's too late. He wakes up, and the light turns green. The film shows that a playful and well-placed message can change a daily action.\n\nMy role: actor, contribution to the script, technical breakdown, location scouting, filming, and sound effects, as part of a team of five students.",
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
      },
    ],
    links: [
      {
        label: { fr: "Voir la page du concours", en: "View the contest page" },
        url: "https://concoursgrandangle.fondation-maif.fr/video/le-petit-bonhomme-rouge/",
      },
    ],
  },
  {
    slug: "trailer-mrm",
    title: {
      fr: "Trailer MSF Ranked Masters",
      en: "MSF Ranked Masters Trailer",
    },
    description: {
      fr: "Trailer d'annonce de la saison 12 des MSF Ranked Masters, tournoi de speedrun Minecraft organisé par Minecraft Speedrun France et diffusé sur Twitch et YouTube.\n\nLe besoin : Annoncer le retour du tournoi (30-31 janvier et 6-7 février) et donner envie de le suivre, avec seulement cinq jours pour tout produire. Il a fallu choisir vite ce que nous voulions montrer et ce qui était réalisable dans ce délai.\n\nL'idée : Montrer une « run » Minecraft typique de bout en bout, en changeant de joueur à chaque plan, voire au milieu d'un plan. Les joueurs sont ceux de l'édition précédente, et des moments du cast officiel font ressentir l'ambiance du direct. Le tout est monté sur une musique entraînante et se termine par les dates du tournoi.\n\nMon rôle : J'ai été chef de projet. J'ai conçu le découpage technique et proposé la majorité des idées. J'ai refait les scènes dans Minecraft avec Replay Mod (outil qui permet de rejouer une séquence en caméra libre), placé les caméras et réalisé les mouvements de caméra de tous les plans. Au montage, j'ai défini la structure de la vidéo et apporté les ajustements, en collaboration avec les deux autres monteurs, et j'ai guidé le monteur principal. J'ai également créé la miniature.",
      en: "Trailer for the announcement of season 12 of the MSF Ranked Masters, a Minecraft speedrun tournament organized by Minecraft Speedrun France and streamed on Twitch and YouTube.\n\nThe need: Announce the return of the tournament (January 30-31 and February 6-7) and make people want to follow it, with only five days to produce everything. We had to quickly choose what we wanted to show and what was achievable within this timeframe.\n\nThe idea: Show a typical Minecraft run from start to finish, changing players at each shot, or even in the middle of a shot. The players are those from the previous edition, and moments from the official cast convey the live atmosphere. All of this is edited to upbeat music and ends with the tournament dates.\n\nMy role: I was the project manager. I designed the technical breakdown and proposed most of the ideas. I recreated the scenes in Minecraft using Replay Mod (a tool that allows you to replay a sequence in free camera), placed the cameras, and executed all camera movements for every shot. During editing, I defined the video structure and made adjustments in collaboration with two other editors, guiding the lead editor. I also created the thumbnail.",
    },
    cardDescription: {
      fr: "Trailer d'annonce des MSF Ranked Masters, saison 12, réalisé en 5 jours : plans recréés avec Replay Mod, découpage technique, structure du montage et miniature.",
      en: "Trailer for the announcement of MSF Ranked Masters, season 12, created in 5 days: recreated shots with Replay Mod, technical editing, montage structure and thumbnail.",
    },
    date: { fr: "01/11/2026", en: "2026-11-01" },
    tags: [
      { fr: "Vidéo", en: "Video" },
      { fr: "Trailer", en: "Trailer" },
      { fr: "Esport", en: "Esport" },
    ],
    media: [
      {
        type: "youtube",
        videoId: "Vfa2UsKUlP8",
        alt: {
          fr: "Miniature du trailer des MSF Ranked Masters saison 12",
          en: "Thumbnail of the MSF Ranked Masters season 12 trailer",
        },
      },
    ],
    links: [
      {
        label: { fr: "Voir la vidéo", en: "View the video" },
        url: "https://youtu.be/Vfa2UsKUlP8",
      },
    ],
  },
];

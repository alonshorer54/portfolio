/**
 * Portfolio project data.
 *
 * Single source of truth for everything rendered on the site. Adding a project
 * means appending one entry here — no CMS, no database, no fetching.
 *
 * Media files live under `public/media/<slug>/` and are referenced by an
 * absolute path from the site root.
 */

export type MediaKind = "screenshot" | "video" | "icon" | "chart";

export interface ProjectMedia {
  /** Path from the site root, e.g. "/media/teams-fc/icon-512.png". */
  src: string;
  /** Alt text. Required — every image on the site must be described. */
  alt: string;
  kind: MediaKind;
  /** Intrinsic size, so next/image can reserve space and avoid layout shift. */
  width: number;
  height: number;
}

export interface ProjectLink {
  live?: string;
  repo?: string;
  /** A downloadable build, when the project ships one (e.g. an APK). */
  download?: string;
  /** Button text for the download. Say what the file is, not just "download". */
  downloadLabel?: string;
}

export interface Project {
  /** URL-safe id, also the folder name under `public/media/`. */
  slug: string;
  title: string;
  /** One line, shown on the card. */
  tagline: string;
  /** A short paragraph, shown on the project page. */
  description: string;
  /** Concrete, verifiable points — prefer numbers over adjectives. */
  highlights: string[];
  /** Technologies, ordered from most to least defining. */
  stack: string[];
  /** Where the work came from — helps a reader calibrate scope. */
  context: "personal" | "academic";
  year: number;
  links: ProjectLink;
  media: ProjectMedia[];
  /** Exactly one project is the flagship; it gets the hero slot. */
  isFeatured: boolean;
  /** Local source path this entry was extracted from. Not rendered. */
  sourcePath: string;
}

export const projects: Project[] = [
  {
    slug: "teams-fc",
    title: "Teams FC",
    tagline:
      "Builds balanced teams for a weekly football game out of whoever turned up, ready to paste into the group chat.",
    description:
      "An installable PWA for a weekly football game. It splits whoever turned up into two or three balanced teams, lays each team out on a pitch in its formation, and sends the result to the WhatsApp group as text or an image. Attendance, history and payments are tracked alongside.",
    highlights: [
      "The draw is a heuristic search — a greedy start, then hill-climbing over every pair swap, restarted 60 times in under a second. Near-equal results are pooled and the one that breaks up recent pairings wins, so \"draw again\" really draws again.",
      "It balances rating, friendships, learned chemistry and player preferences in an order the organiser sets, with level spread and positions as fixed rules.",
      "Positions are scored against a formation per team (a keeper plus 3-2-1 for seven): a min-cut matching inside the search loop, and the Hungarian algorithm to place players on the pitch.",
      "Ratings correct themselves from results: a win/loss gauge moves a rating by at most 0.1 every third round.",
      "Pairs that win together more often than expected are learned from the history and spread across the teams.",
      "Google sign-in, with helpers invited by Gmail; what a helper may change is enforced in Postgres by row-level security and a trigger, not by the UI.",
      "No backend of its own: static files talking straight to Supabase, with realtime sync across devices.",
      "A demo mode with 21 invented players can be tried without signing up.",
    ],
    stack: [
      "TypeScript",
      "React 19",
      "Tailwind CSS 4",
      "Vite",
      "Supabase (Postgres, RLS, Realtime)",
      "PWA / Service Worker",
      "Netlify",
    ],
    context: "personal",
    year: 2026,
    links: {
      live: "https://teams-fc.netlify.app",
      repo: "https://github.com/alonshorer54/teams-fc",
    },
    media: [
      {
        src: "/media/teams-fc/draw.png",
        alt: "Three balanced teams after a draw — rated 24.6, 24.5 and 24.5, a 0.1 gap — each laid out on a pitch in a 3-2-1 formation, with the one player moved out of position ringed in orange and the team without a keeper rotating in goal",
        kind: "screenshot",
        width: 2880,
        height: 1900,
      },
      {
        src: "/media/teams-fc/share.png",
        alt: "WhatsApp mode: the same three teams drawn as formations with names only, and the message preview listing each team line by line from keeper to attack",
        kind: "screenshot",
        width: 2880,
        height: 1900,
      },
      {
        src: "/media/teams-fc/squad.png",
        alt: "The squad screen: 21 players with ratings, positions, friendships and prefers-with/without notes, and a count of how many play in each position",
        kind: "screenshot",
        width: 2880,
        height: 1900,
      },
      {
        src: "/media/teams-fc/trends.png",
        alt: "Attendance over eight weeks, players drifting away, and the pairs that beat their expected win rate together",
        kind: "screenshot",
        width: 2880,
        height: 1900,
      },
      {
        src: "/media/teams-fc/icon-512.png",
        alt: "The Teams FC app icon",
        kind: "icon",
        width: 512,
        height: 512,
      },
    ],
    isFeatured: true,
    sourcePath: "D:/Projects/teams-fc",
  },
  {
    slug: "football-position-classifier",
    title: "Football Position Classifier",
    tagline:
      "A machine-learning pipeline that predicts a player's position group from their attribute ratings, at 89.0% test accuracy.",
    description:
      "A supervised learning project that classifies footballers into four position groups — attack, midfield, defence and goalkeeper — from their in-game attribute ratings, using multinomial logistic regression trained on the EA Sports FC 26 dataset. Built for the Introduction to Artificial Intelligence course at Afeka Tel Aviv Academic College of Engineering.",
    highlights: [
      "89.0% accuracy on a held-out test set, with goalkeepers separated almost perfectly and the residual error concentrated on the genuinely ambiguous attack/midfield boundary.",
      "A stratified 80/20 split preserves class proportions, because the four groups are heavily imbalanced.",
      "Scaling is fitted inside a scikit-learn Pipeline on the training fold only, which prevents test-set information leaking into training.",
      "Macro-averaged precision and recall are reported alongside accuracy, since raw accuracy alone would flatter the model on the majority classes.",
      "Split into four scripts run in order — exploration, training, evaluation, single-player prediction — with a fixed random_state making the whole run reproducible end to end.",
    ],
    stack: ["Python", "scikit-learn", "pandas", "NumPy", "Matplotlib", "joblib"],
    context: "academic",
    year: 2026,
    links: {
      repo: "https://github.com/alonshorer54/football-position-classifier",
    },
    media: [
      {
        src: "/media/football-position-classifier/evaluation.png",
        alt: "Terminal output from evaluate_model.py: 89.0% accuracy, 0.905 macro precision, and a per-class report where goalkeepers score a perfect 1.000",
        kind: "screenshot",
        width: 2560,
        height: 1932,
      },
      {
        src: "/media/football-position-classifier/prediction.png",
        alt: "Predicting one player from the command line — Erling Haaland comes out ATT at 99.6%, matching the dataset",
        kind: "screenshot",
        width: 2560,
        height: 764,
      },
      {
        src: "/media/football-position-classifier/confusion-matrix.png",
        alt: "Confusion matrix of the classifier on the held-out test set",
        kind: "chart",
        width: 720,
        height: 600,
      },
      {
        src: "/media/football-position-classifier/class-distribution.png",
        alt: "Bar chart of how many players fall into each of the four position groups",
        kind: "chart",
        width: 768,
        height: 576,
      },
    ],
    isFeatured: false,
    sourcePath: "D:/Projects/github-ready/football-position-classifier",
  },
  {
    slug: "college-management-system",
    title: "College Management System",
    tagline:
      "A Java domain model of a college's academic structure, refactored across three iterations around classic design patterns.",
    description:
      "A console application that models the organisational and academic structure of a college — lecturers, departments and committees — while enforcing real domain rules such as degree-based eligibility for committee chairmanship. Built as the capstone assignment for the Object-Oriented Design course at Afeka Tel Aviv Academic College of Engineering, and developed in three iterations, each refactoring the previous design.",
    highlights: [
      "Facade (CollegeFacade) collapses multi-step flows the UI used to orchestrate itself into one entry point per use case.",
      "Factory Method (LecturerFactory) removes the switch statement that coupled the UI to the whole Lecturer hierarchy, so a new degree type touches only the factory.",
      "Singleton (DataManager) makes persistence a single point of control, instead of several instances reading and writing the same file.",
      "An abstract Lecturer base specialised by RegularLecturer, Doctor and Professor, with the Publishable interface decoupling the right to publish from the class hierarchy.",
      "Refactored from List to HashSet with matching equals/hashCode on every entity, making duplicate entries structurally impossible.",
      "Swappable Comparator implementations let the caller choose the sort criterion at runtime rather than hard-coding it into the model.",
      "State is serialised to disk and saved from a shutdown hook, so data survives an unexpected exit.",
    ],
    stack: ["Java 17", "OOP design patterns", "Java Serialization", "Collections API"],
    context: "academic",
    year: 2026,
    links: {
      repo: "https://github.com/alonshorer54/college-management-system",
    },
    media: [
      {
        src: "/media/college-management-system/session.png",
        alt: "A session in the console app: the menu, adding a professor with an article, the college salary average, lecturers sorted by salary, and the doctor-versus-professor comparison",
        kind: "screenshot",
        width: 2560,
        height: 2496,
      },
    ],
    isFeatured: false,
    sourcePath: "D:/Projects/github-ready/college-management-system",
  },
];

/** The flagship project, for the hero section. */
export const featuredProject: Project | undefined = projects.find(
  (project) => project.isFeatured,
);

/** Everything else, newest first, for the project grid. */
export const otherProjects: Project[] = projects
  .filter((project) => !project.isFeatured)
  .sort((a, b) => b.year - a.year);

/** The project after this one, in the order the home page shows them, wrapping round. */
export function getNextProject(slug: string): Project | undefined {
  const ordered = featuredProject ? [featuredProject, ...otherProjects] : otherProjects;
  const index = ordered.findIndex((project) => project.slug === slug);
  if (index === -1 || ordered.length < 2) return undefined;
  return ordered[(index + 1) % ordered.length];
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/**
 * The one piece of media that best represents a project, in the order a
 * recruiter would want to see it: a moving demo first, then a real screenshot,
 * then a result chart, and only as a last resort the app icon.
 */
const MEDIA_PRIORITY: MediaKind[] = ["video", "screenshot", "chart", "icon"];

export function getShowcaseMedia(project: Project): ProjectMedia | undefined {
  for (const kind of MEDIA_PRIORITY) {
    const match = project.media.find((item) => item.kind === kind);
    if (match) return match;
  }
  return project.media[0];
}

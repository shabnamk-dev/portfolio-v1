export interface ProjectScreenshot {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  isMain?: boolean;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface FeaturedProject {
  slug: string;
  title: string;
  tagline?: string;
  description: string;
  details?: string;
  builtWith: string;
  status?: "completed" | "wip";
  links: ProjectLink[];
  screenshots?: ProjectScreenshot[];
  stickers?: string[];
}

export interface SmallerProject {
  slug: string;
  title: string;
  description: string;
  links: {
    prefix?: string;
    label: string;
    href: string;
    suffix?: string;
  }[];
}

export const votingSystemProject: FeaturedProject = {
  slug: "2fa-voting-system",
  title: "2FA Voting System",
  description:
    "A voting site where you have to prove who you are twice. After logging in, voters and admins pick how they want to verify: a code from an authenticator app, a QR code challenge, a tap to approve on a device they already trust, or a passkey that uses the biometrics on their phone or laptop.",
  details:
    "I led the team of three (me, Ethan and Swarnal) and planned the architecture. Along the way I found a login bypass that lived entirely in the browser and fixed it by switching to proper session cookies. I also built the admin dashboard: managing candidates, opening and closing the election, and a log of failed logins, failed 2FA attempts and locked accounts. Every vote, abstentions included, gets its own receipt code.",
  builtWith: "Python, Flask, React and SQLite.",
  status: "completed",
  links: [
    {
      label: "Read the code on GitHub",
      href: "https://github.com/shabnamk-dev/2fa-voting-system",
    },
  ],
  screenshots: [
    {
      src: "/images/voting-2fa-methods.jpg",
      width: 880,
      height: 791,
      alt: "Manage 2FA Authentication Methods screen listing four methods: authenticator app, QR code login, trusted device approval and platform biometrics, each with a Set up button",
      caption: "you choose how to verify",
      isMain: true,
    },
    {
      src: "/images/voting-dashboard.jpg",
      width: 880,
      height: 787,
      alt: "Voter dashboard showing an election with a Cast ballot button and a Your Security panel with a Manage 2FA methods button",
      caption: "the voter dashboard",
    },
    {
      src: "/images/voting-confirm.jpg",
      width: 880,
      height: 728,
      alt: "Vote confirmation screen asking the voter to review their selection and tick a box before submitting the final vote",
      caption: "one last check before voting",
    },
    {
      src: "/images/voting-receipt.jpg",
      width: 880,
      height: 816,
      alt: "Ballot submitted screen showing the selection, a timestamp and a receipt code",
      caption: "and a receipt code after",
    },
  ],
};

export const lastSeenLiveProject: FeaturedProject = {
  slug: "last-seen-live",
  title: "Last Seen Live",
  description:
    "A psychological mystery you play in the browser. A streamer called Jinxed went offline 21 days ago and nobody has heard from them since, apart from a few viewers who got anonymous emails. The archives are where you start looking. It isn't a traditional horror game, and every clue tells you a bit more about Jinxed.",
  builtWith: "HTML.",
  status: "completed",
  links: [
    {
      label: "Play it in your browser",
      href: "https://shabnamk-dev.github.io/last-seen-live",
    },
    {
      label: "Read the code",
      href: "https://github.com/shabnamk-dev/last-seen-live",
    },
  ],
};

export const echoCareProject: FeaturedProject = {
  slug: "echocare",
  title: "EchoCare",
  tagline: "every voice has a story",
  description:
    "An AI project that listens to a voice recording and works out how the speaker feels. Two machine learning models, an SVM and a CNN, sort speech into six emotions: happy, sad, angry, fear, disgust and neutral.",
  details:
    "I'm still building this one. Model training, evaluation and the backend are done. Now I'm pulling everything together into a platform where you can analyse your own voice, explore the results and keep an emotion journal.",
  builtWith: "Python, FastAPI, PyTorch, Librosa, SVM, CNN and MongoDB.",
  status: "wip",
  stickers: ["Happy", "Sad", "Angry", "Fear", "Disgust", "Neutral"],
  links: [
    {
      label: "See my repositories",
      href: "https://github.com/shabnamk-dev?tab=repositories",
    },
  ],
};

export const aliConstructionsProject: FeaturedProject = {
  slug: "ali-constructions",
  title: "Ali Constructions website",
  tagline: "a site for my dad's business",
  description:
    "A website for our family's interior design and custom furniture business, built for my father. It puts everything in one place: what the business does (interior design, space planning, custom furniture and renovation work), a gallery of photos from the team's projects, and contact details with a WhatsApp chat link so people can get in touch.",
  details:
    "It's still a work in progress, and I'm building it with plain HTML, CSS and JavaScript.",
  builtWith: "HTML, CSS and JavaScript.",
  status: "wip",
  links: [
    {
      label: "Visit the site",
      href: "https://shabnamk-dev.github.io/Ali-Constructions/",
    },
  ],
};

export const featuredProjects: FeaturedProject[] = [
  votingSystemProject,
  lastSeenLiveProject,
  echoCareProject,
  aliConstructionsProject,
];

export const smallerProjects: SmallerProject[] = [
  {
    slug: "foodmap-v2",
    title: "FoodMap v2.",
    description:
      "I joined an existing project, a real-time app that connects customers with local home chefs, to fix navigation bugs and add QR code and TOTP login. Vue 3, Node, Express, MongoDB and Socket.IO.",
    links: [
      {
        label: "Code",
        href: "https://github.com/shabnamk-dev/foodMap-v2",
      },
    ],
  },
  {
    slug: "tarang-group",
    title: "Tarang Group.",
    description:
      "A live, responsive website for Tarang Group Hazaribagh, an NGO that supports orphaned and underprivileged children through education and cultural activities. Built with a team in HTML, CSS and JavaScript, and I worked on how the site collects data.",
    links: [
      {
        label: "Visit the site",
        href: "https://taranggrouphazaribagh.in/",
      },
    ],
  },
  {
    slug: "pulse-ring",
    title: "Pulse Ring.",
    description:
      "An experimental timing game for the browser, written in JavaScript. A white ring keeps moving and you have to stop it inside the yellow zone. You get three lives and a running score, so go for the best score you can.",
    links: [
      {
        label: "Play it",
        href: "https://pulse-ring-black.vercel.app/",
      },
      {
        prefix: " or read the ",
        label: "code",
        href: "https://github.com/shabnamk-dev/Pulse_Ring",
        suffix: ".",
      },
    ],
  },
];

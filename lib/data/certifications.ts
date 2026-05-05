export interface Certification {
  id: number;
  name: string;
  issuer: string;
  date: string;
  credentialId?: string;
  credentialUrl?: string;
  icon: string;
  color: string;
  category: "certification" | "education";
}

export const certifications: Certification[] = [
  {
    id: 1,
    name: "ISTQB Certified Tester — Advanced Level Test Automation Engineer",
    issuer: "ISTQB",
    date: "March 2023",
    credentialId: "ISTQB-CTAL-TAE-2023-0847",
    credentialUrl: "https://www.istqb.org/verify",
    icon: "🏆",
    color: "from-indigo-500 to-purple-600",
    category: "certification",
  },
  {
    id: 2,
    name: "ISTQB Certified Tester — Foundation Level",
    issuer: "ISTQB",
    date: "August 2019",
    credentialId: "ISTQB-CTFL-2019-3421",
    credentialUrl: "https://www.istqb.org/verify",
    icon: "🎓",
    color: "from-purple-500 to-pink-600",
    category: "certification",
  },
  {
    id: 3,
    name: "AWS Certified Developer — Associate",
    issuer: "Amazon Web Services",
    date: "November 2022",
    credentialId: "AWS-CDA-2022-XK9P",
    credentialUrl: "https://aws.amazon.com/verification",
    icon: "☁️",
    color: "from-orange-400 to-amber-500",
    category: "certification",
  },
  {
    id: 4,
    name: "Certified Agile Tester (CAT)",
    issuer: "iSQI",
    date: "May 2021",
    credentialId: "iSQI-CAT-2021-7734",
    credentialUrl: "https://isqi.org/verify",
    icon: "⚡",
    color: "from-sky-400 to-cyan-500",
    category: "certification",
  },
  {
    id: 5,
    name: "Playwright Test Automation Professional",
    issuer: "Test Automation University",
    date: "January 2023",
    credentialId: "TAU-PW-2023-1192",
    credentialUrl: "https://testautomationu.applitools.com",
    icon: "🎭",
    color: "from-green-500 to-emerald-600",
    category: "certification",
  },
  {
    id: 6,
    name: "Docker Certified Associate",
    issuer: "Docker Inc.",
    date: "September 2022",
    credentialId: "DCA-2022-8821",
    credentialUrl: "https://docker.com/verify",
    icon: "🐳",
    color: "from-blue-500 to-sky-600",
    category: "certification",
  },
];

export interface Education {
  id: number;
  degree: string;
  institution: string;
  period: string;
  location: string;
  gpa?: string;
  highlights: string[];
  icon: string;
}

export const education: Education[] = [
  {
    id: 1,
    degree: "B.Sc. in Computer Science",
    institution: "University of California, Berkeley",
    period: "2014 – 2018",
    location: "Berkeley, CA",
    gpa: "3.7 / 4.0",
    highlights: [
      "Specialization in Software Engineering",
      "Senior thesis: 'Automated Test Generation using ML'",
      "Dean's List — 4 consecutive semesters",
      "ACM Student Chapter — Vice President",
    ],
    icon: "🎓",
  },
];

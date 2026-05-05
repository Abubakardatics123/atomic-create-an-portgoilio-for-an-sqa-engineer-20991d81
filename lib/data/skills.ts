export interface SkillCategory {
  id: number;
  category: string;
  icon: string;
  color: string;
  skills: Skill[];
}

export interface Skill {
  name: string;
  level: number; // 0-100
  icon?: string;
}

export const skillCategories: SkillCategory[] = [
  {
    id: 1,
    category: "Test Automation",
    icon: "🤖",
    color: "from-indigo-500 to-purple-600",
    skills: [
      { name: "Playwright", level: 95 },
      { name: "Selenium WebDriver", level: 92 },
      { name: "Cypress", level: 90 },
      { name: "Appium", level: 80 },
      { name: "WebdriverIO", level: 75 },
    ],
  },
  {
    id: 2,
    category: "Programming Languages",
    icon: "💻",
    color: "from-sky-400 to-blue-600",
    skills: [
      { name: "TypeScript", level: 90 },
      { name: "JavaScript", level: 88 },
      { name: "Python", level: 85 },
      { name: "Java", level: 82 },
      { name: "Bash / Shell", level: 70 },
    ],
  },
  {
    id: 3,
    category: "API & Performance Testing",
    icon: "🔌",
    color: "from-green-500 to-emerald-600",
    skills: [
      { name: "Postman / Newman", level: 95 },
      { name: "REST Assured", level: 88 },
      { name: "JMeter", level: 85 },
      { name: "k6", level: 78 },
      { name: "Pact (Contract Testing)", level: 80 },
    ],
  },
  {
    id: 4,
    category: "CI/CD & DevOps",
    icon: "⚙️",
    color: "from-orange-400 to-red-500",
    skills: [
      { name: "GitHub Actions", level: 90 },
      { name: "Jenkins", level: 85 },
      { name: "Docker", level: 82 },
      { name: "CircleCI", level: 75 },
      { name: "AWS (EC2, S3, Lambda)", level: 72 },
    ],
  },
  {
    id: 5,
    category: "Test Frameworks",
    icon: "🧪",
    color: "from-purple-500 to-pink-600",
    skills: [
      { name: "TestNG", level: 90 },
      { name: "JUnit 5", level: 85 },
      { name: "PyTest", level: 88 },
      { name: "Cucumber / BDD", level: 87 },
      { name: "Mocha / Chai", level: 80 },
    ],
  },
  {
    id: 6,
    category: "Tools & Methodologies",
    icon: "🛠️",
    color: "from-cyan-400 to-teal-600",
    skills: [
      { name: "JIRA / Confluence", level: 95 },
      { name: "TestRail", level: 88 },
      { name: "Agile / Scrum", level: 92 },
      { name: "BDD / TDD", level: 88 },
      { name: "Git / GitHub", level: 90 },
    ],
  },
];

export const toolBadges = [
  "Playwright", "Selenium", "Cypress", "Appium", "WebdriverIO",
  "TypeScript", "Python", "Java", "JavaScript",
  "Postman", "REST Assured", "JMeter", "k6",
  "GitHub Actions", "Jenkins", "Docker", "CircleCI",
  "TestNG", "JUnit", "PyTest", "Cucumber",
  "JIRA", "TestRail", "BrowserStack", "Allure",
  "Pact", "Grafana", "InfluxDB", "AWS",
];

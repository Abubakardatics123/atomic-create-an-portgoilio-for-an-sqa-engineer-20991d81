export interface Experience {
  id: number;
  company: string;
  role: string;
  period: string;
  location: string;
  type: string;
  description: string[];
  technologies: string[];
  logo: string;
}

export const experiences: Experience[] = [
  {
    id: 1,
    company: "TechNova Solutions",
    role: "Senior SQA Engineer",
    period: "Jan 2022 – Present",
    location: "San Francisco, CA (Remote)",
    type: "Full-time",
    description: [
      "Led the design and implementation of an end-to-end test automation framework using Playwright and TypeScript, reducing regression testing time by 70%.",
      "Architected a CI/CD quality gate pipeline in GitHub Actions that blocked deployments with critical defects, improving production stability by 45%.",
      "Mentored a team of 4 junior QA engineers, conducting code reviews and establishing best practices for test design and maintenance.",
      "Collaborated with product and engineering teams in Agile ceremonies to define acceptance criteria and shift-left testing strategies.",
      "Implemented API contract testing using Pact, ensuring microservices compatibility across 12 independent services.",
    ],
    technologies: ["Playwright", "TypeScript", "GitHub Actions", "Pact", "JIRA", "Postman", "Docker"],
    logo: "TN",
  },
  {
    id: 2,
    company: "DataStream Inc.",
    role: "QA Automation Engineer",
    period: "Mar 2020 – Dec 2021",
    location: "Austin, TX",
    type: "Full-time",
    description: [
      "Built a Selenium WebDriver + TestNG automation suite covering 800+ test cases for a SaaS analytics platform.",
      "Developed a data-driven testing framework using Apache POI and Excel, enabling non-technical stakeholders to author test scenarios.",
      "Performed load and performance testing using JMeter, identifying bottlenecks that improved API response times by 35%.",
      "Integrated automated tests into Jenkins pipelines, enabling nightly regression runs with Slack notifications.",
      "Conducted exploratory, regression, and UAT testing for bi-weekly sprint releases.",
    ],
    technologies: ["Selenium", "TestNG", "Java", "JMeter", "Jenkins", "MySQL", "REST Assured"],
    logo: "DS",
  },
  {
    id: 3,
    company: "Agile QA Labs",
    role: "Junior QA Engineer",
    period: "Jun 2018 – Feb 2020",
    location: "New York, NY",
    type: "Full-time",
    description: [
      "Executed manual functional, regression, and smoke testing for web and mobile applications across multiple client projects.",
      "Wrote detailed test plans, test cases, and bug reports in JIRA, maintaining a defect tracking accuracy of 98%.",
      "Participated in BDD workshops, authoring Gherkin feature files and collaborating with developers on Cucumber step definitions.",
      "Performed cross-browser and cross-device compatibility testing using BrowserStack.",
      "Assisted in the migration from manual to automated testing, reducing QA cycle time by 40%.",
    ],
    technologies: ["Cypress", "Cucumber", "BrowserStack", "JIRA", "Postman", "Git", "Gherkin"],
    logo: "AQ",
  },
];

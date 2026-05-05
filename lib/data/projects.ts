export interface Project {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  technologies: string[];
  category: string;
  githubUrl: string;
  liveUrl?: string;
  highlights: string[];
}

export const projects: Project[] = [
  {
    id: 1,
    title: "E2E Automation Framework — Playwright",
    description:
      "A scalable, page-object-model based end-to-end test automation framework built with Playwright and TypeScript for a multi-tenant SaaS platform.",
    longDescription:
      "Comprehensive test automation solution covering UI, API, and visual regression testing with parallel execution support.",
    image: "/images/playwright-automation-framework.jpg",
    technologies: ["Playwright", "TypeScript", "GitHub Actions", "Allure", "Docker"],
    category: "Test Automation",
    githubUrl: "https://github.com/alexmorgan/playwright-e2e-framework",
    highlights: [
      "800+ automated test cases with 95% pass rate",
      "Parallel execution across 4 browsers",
      "Integrated visual regression with Percy",
      "CI/CD pipeline with GitHub Actions",
    ],
  },
  {
    id: 2,
    title: "API Testing Suite — REST Assured",
    description:
      "A comprehensive REST API testing framework using REST Assured and Java, covering authentication, CRUD operations, and contract validation for a microservices architecture.",
    longDescription:
      "Full-stack API testing solution with schema validation, contract testing, and performance benchmarking.",
    image: "/images/api-testing-rest-assured.jpg",
    technologies: ["Java", "REST Assured", "TestNG", "Pact", "Maven", "Jenkins"],
    category: "API Testing",
    githubUrl: "https://github.com/alexmorgan/api-testing-suite",
    highlights: [
      "300+ API test cases across 15 microservices",
      "Contract testing with Pact broker",
      "JSON Schema validation for all responses",
      "Automated nightly runs via Jenkins",
    ],
  },
  {
    id: 3,
    title: "Performance Testing Dashboard",
    description:
      "A JMeter-based performance testing setup with a Grafana + InfluxDB dashboard for real-time load test monitoring and historical trend analysis.",
    longDescription:
      "End-to-end performance testing infrastructure with real-time metrics visualization and automated threshold alerting.",
    image: "/images/performance-testing-dashboard.jpg",
    technologies: ["JMeter", "Grafana", "InfluxDB", "Docker", "Python", "Bash"],
    category: "Performance Testing",
    githubUrl: "https://github.com/alexmorgan/perf-testing-dashboard",
    liveUrl: "https://demo.alexmorgan.dev/perf-dashboard",
    highlights: [
      "Simulated 10,000 concurrent users",
      "Real-time Grafana dashboards",
      "Automated SLA breach alerting",
      "Historical trend analysis over 6 months",
    ],
  },
  {
    id: 4,
    title: "BDD Test Framework — Cucumber + Cypress",
    description:
      "A behavior-driven development test framework using Cypress and Cucumber, enabling product owners and business analysts to author executable specifications.",
    longDescription:
      "Collaborative BDD framework bridging the gap between business requirements and automated test execution.",
    image: "/images/bdd-cucumber-cypress-framework.jpg",
    technologies: ["Cypress", "Cucumber", "JavaScript", "Gherkin", "CircleCI"],
    category: "BDD / Acceptance Testing",
    githubUrl: "https://github.com/alexmorgan/bdd-cypress-cucumber",
    highlights: [
      "200+ Gherkin feature files",
      "Non-technical stakeholder authoring",
      "Living documentation with Cucumber Reports",
      "Integrated with CircleCI for PR checks",
    ],
  },
  {
    id: 5,
    title: "Mobile Test Automation — Appium",
    description:
      "Cross-platform mobile test automation framework using Appium and Python for iOS and Android applications, integrated with BrowserStack for device coverage.",
    longDescription:
      "Comprehensive mobile testing solution covering native, hybrid, and web views across real devices and emulators.",
    image: "/images/mobile-appium-automation.jpg",
    technologies: ["Appium", "Python", "PyTest", "BrowserStack", "Allure"],
    category: "Mobile Testing",
    githubUrl: "https://github.com/alexmorgan/appium-mobile-framework",
    highlights: [
      "iOS & Android coverage from single codebase",
      "50+ real devices via BrowserStack",
      "Page Object Model architecture",
      "Parallel execution reducing run time by 60%",
    ],
  },
  {
    id: 6,
    title: "QA Metrics & Reporting Tool",
    description:
      "A Python-based CLI tool that aggregates test results from multiple sources (JIRA, TestRail, Jenkins) and generates executive-level quality dashboards.",
    longDescription:
      "Automated quality metrics aggregation and reporting tool providing actionable insights for engineering leadership.",
    image: "/images/qa-metrics-reporting-tool.jpg",
    technologies: ["Python", "FastAPI", "React", "JIRA API", "TestRail API", "Chart.js"],
    category: "QA Tooling",
    githubUrl: "https://github.com/alexmorgan/qa-metrics-tool",
    liveUrl: "https://qa-metrics.alexmorgan.dev",
    highlights: [
      "Aggregates data from 5+ QA tools",
      "Automated weekly executive reports",
      "Defect density and escape rate tracking",
      "Custom KPI threshold alerting",
    ],
  },
];

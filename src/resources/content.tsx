import { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Oluwaseun",
  lastName: "Adeleye",
  name: "Oluwaseun Adeleye",
  role: "Python Engineer focused on AI data pipelines, annotation systems, model evaluation tooling, and backend infrastructure",
  avatar: "/images/Oluwaseun Adeleye Profile.jpeg",
  email: "adeleyeseun22@gmail.com",
  location: "Europe/London",
  languages: ["English"],
};

const newsletter: Newsletter = {
  display: false,
  title: <>Subscribe to {person.firstName}'s updates</>,
  description: <>Notes on Python, AI data systems, and model evaluation infrastructure.</>,
};

const social: Social = [
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/adeleyeseun22",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name} – Python AI Engineering Portfolio`,
  description:
    "Python AI engineering portfolio covering AI data quality, annotation review systems, model evaluation tooling, ETL pipelines, workflow orchestration, and metrics dashboards.",
  headline: <>Python systems for AI data, evaluation, and automation workflows</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">Python AI Portfolio</strong>
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Six production-style projects
        </Text>
      </Row>
    ),
    href: "/work/ai-data-quality-validator",
  },
  subline: (
    <>
      I build practical Python tools for annotation quality control, backend review workflows,
      LLM/code evaluation, training-data pipelines, job orchestration, and model metrics dashboards.
    </>
  ),
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description:
    "About Oluwaseun Adeleye, a Python engineer and data specialist focused on AI data systems and evaluation infrastructure.",
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: false,
    link: "",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        Oluwaseun Adeleye is a Python-focused data and AI systems builder with a portfolio
        centered on production-style tools for AI data workflows. The portfolio demonstrates
        practical engineering across data validation, API development, evaluation harnesses,
        ETL pipelines, workflow orchestration, and stakeholder-facing dashboards.
      </>
    ),
  },
  work: {
    display: true,
    title: "Portfolio Focus",
    experiences: [
      {
        company: "Python AI Engineering Portfolio",
        timeframe: "2026",
        role: "Independent Python Engineering Build",
        achievements: [
          <>
            Built six connected Python projects covering annotation data quality, backend review
            APIs, LLM code evaluation, AI training-data ETL, workflow orchestration, and model
            evaluation dashboards.
          </>,
          <>
            Structured each project with clean documentation, automated tests, GitHub Actions CI,
            and versioned release tags to show production discipline.
          </>,
        ],
        images: [],
      },
      
    ],
  },
  studies: {
    display: true,
    title: "Education and Certifications",
    institutions: [
      {
        name: "University of the West of England (UWE Bristol)",
        description: <>B.Sc. Computer Science.</>,
      },
      {
        name: "Professional Development",
        description: <>Project management, QGIS, Data analysis, Data Annotation, and AI automation.</>,
      },
    ],
  },
  technical: {
    display: true,
    title: "Technical Skills",
    skills: [
      {
        title: "Python Engineering",
        description: (
          <>
            Production-style Python development using typed models, CLI workflows, package
            structure, testing, reporting, and automation.
          </>
        ),
        tags: [
          { name: "Python" },
          { name: "Pydantic" },
          { name: "Typer" },
          { name: "Pytest" },
        ],
        images: [],
      },
      {
        title: "AI Data and Evaluation Infrastructure",
        description: (
          <>
            Tools for annotation quality control, training-data preparation, benchmark evaluation,
            failure classification, and model performance monitoring.
          </>
        ),
        tags: [
          { name: "AI Data" },
          { name: "Evaluation" },
          { name: "ETL" },
          { name: "Dashboards" },
        ],
        images: [],
      },
      {
        title: "Backend and Workflow Systems",
        description: (
          <>
            FastAPI services, SQLModel/SQLite persistence, job orchestration, retry handling,
            API testing, and GitHub-based delivery workflows.
          </>
        ),
        tags: [
          { name: "FastAPI" },
          { name: "SQLModel" },
          { name: "SQLite" },
          { name: "GitHub Actions", icon: "github" },
        ],
        images: [],
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Technical notes",
  description: `Technical writing by ${person.name}`,
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: `Python AI Engineering Projects – ${person.name}`,
  description:
    "Production-style Python projects for AI data pipelines, annotation systems, model evaluation tooling, workflow orchestration, and metrics dashboards.",
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Gallery – ${person.name}`,
  description: `Project visuals by ${person.name}`,
  images: [],
};

export { person, social, newsletter, home, about, blog, work, gallery };

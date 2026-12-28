// All site copy lives here. Edit this file to update the portfolio.
import globallogic from './assets/logos/globallogic.svg'
import sbs from './assets/logos/sbs.png'
import hcltech from './assets/logos/hcltech.svg'
import solveda from './assets/logos/solveda.png'
import capgemini from './assets/logos/capgemini.svg'
import mimecast from './assets/logos/mimecast.svg'
import ing from './assets/logos/ing.svg'
import metlife from './assets/logos/metlife.svg'
import bajaj from './assets/logos/bajaj.jpg'
import gla from './assets/logos/gla.webp'
import oracle from './assets/logos/oracle.svg'
import google from './assets/logos/google.svg'
import anthropic from './assets/logos/anthropic.svg'
import aws from './assets/logos/aws.svg'

export const profile = {
  firstName: 'Himanshu',
  lastName: 'Srivastava',
  role: 'Java full stack developer',
  intro:
    'Senior software engineer with 8+ years of experience building scalable Java and Spring Boot microservices for banking, financial services and cloud platforms. I deliver secure KYC, payment and third-party API integrations, cloud-native services on AWS, and the React front ends that use them.',
  location: 'Noida, India',
  email: 'himanshusrivastava2210@gmail.com',
  linkedin: 'https://www.linkedin.com/in/himanshusrivastava2210/',
  toptal: 'https://www.toptal.com/developers/resume/himanshu-srivastava#lEjJ90',
  resume: '/Himanshu-Srivastava-Resume.pdf',
  // Optional: fill this in and the matching button appears.
  github: '',
}

export const impact = [
  { value: '40%', label: 'faster API responses', source: 'MongoDB and service tuning, Digital Core banking' },
  { value: '500K+', label: 'users served', source: 'by a microservices platform I led into production' },
  { value: '99.9%', label: 'system uptime', source: 'across production banking applications' },
]

export type Project = { name: string; logo?: string; points: string[]; tech: string[] }

export type Job = {
  company: string
  logo: string
  /** Tile colour, for logos drawn in white. */
  logoBg?: string
  title: string
  dates: string
  place: string
  projects: Project[]
}

// Project points follow the resume. Long lists show the first six until expanded.
export const jobs: Job[] = [
  {
    company: 'GlobalLogic',
    logo: globallogic,
    logoBg: '#f37037',
    title: 'Associate Consultant',
    dates: 'Dec 2025 – Present',
    place: 'Noida, Uttar Pradesh',
    projects: [
      {
        name: 'Mimecast',
        logo: mimecast,
        points: [
          'Developed and maintained Spring Boot microservices for email processing, analytics, tracking, reporting, and metadata management in a cloud-native distributed architecture.',
          'Implemented lightweight concurrency using Java asynchronous programming (CompletableFuture, thread pools, and non-blocking processing) to improve throughput and reduce latency for I/O-intensive operations.',
          'Designed, developed, and maintained RESTful APIs following OpenAPI/Swagger specifications, enabling seamless integration with internal and external systems.',
          'Integrated backend services with AWS S3, messaging queues, and monitoring platforms to support scalable, event-driven processing workflows.',
          'Built reusable shared client libraries and common configuration modules to standardize service-to-service communication and reduce code duplication across microservices.',
          'Implemented centralized exception handling, request validation, retry mechanisms, and custom error frameworks, significantly improving application reliability and maintainability.',
          'Investigated and resolved complex production issues related to external content processing by implementing robust validation, error handling, and logging strategies.',
          'Optimized inter-service communication by tuning HTTP client configurations, connection pooling, and timeout settings to consistently meet application SLA requirements.',
          'Developed configurable and reusable application components using externalized configuration and environment-specific property management.',
          'Wrote comprehensive unit and integration tests using JUnit 5 and Mockito, maintaining high code quality through SonarQube analysis and CI/CD pipelines.',
          'Collaborated with frontend developers to support React-based UI integration by designing efficient APIs and resolving integration issues.',
          'Participated in code reviews and actively leveraged Claude Code and AI-assisted development tools to accelerate implementation while validating generated code for correctness, performance, security, and maintainability.',
          'Worked in an Agile environment, collaborating closely with product owners, QA engineers, and DevOps teams to deliver high-quality releases.',
          'Utilized Claude Code for rapid development of boilerplate code, API implementations, and test cases, taking full ownership of reviewing, refactoring, debugging, and ensuring production-quality code.',
        ],
        tech: ['Spring Boot', 'AWS S3', 'Messaging queues', 'OpenAPI', 'JUnit 5', 'Mockito', 'SonarQube'],
      },
    ],
  },
  {
    company: 'SBS Software',
    logo: sbs,
    title: 'Senior Software Development Engineer 2',
    dates: 'Jan 2025 – Dec 2025',
    place: 'Noida, Uttar Pradesh',
    projects: [
      {
        name: 'Digital Core – CAM',
        points: [
          'Architected and developed highly scalable Java 17 and Spring Boot microservices for an Apache Fineract-based core banking platform, delivering secure and high-performance financial services.',
          'Designed and implemented RESTful APIs for API-heavy integrations, including KYC, customer onboarding, bureau verification, payment processing, and third-party banking services.',
          'Optimized MongoDB queries and service-to-service communication, reducing API response times by 40% while consistently meeting application SLA targets.',
          'Developed cloud-native solutions leveraging AWS (EC2, Lambda, S3, RDS) and Azure, deploying containerized microservices using Docker and Kubernetes.',
          'Built reactive services using Spring WebFlux and asynchronous processing to efficiently handle high-volume banking transactions and concurrent workloads.',
          'Led technical design discussions, conducted code reviews, and mentored junior engineers on microservices architecture, API design, and engineering best practices.',
          'Collaborated with frontend teams to integrate backend services with React and Angular applications, delivering secure and responsive banking workflows.',
          'Developed reusable client libraries and shared configuration modules to standardize cross-service communication and simplify integration across microservices.',
          'Implemented robust exception handling, validation frameworks, retry mechanisms, and resilient error management to improve service reliability and production stability.',
          'Developed comprehensive unit, integration, and performance tests using JUnit 5, Mockito, and K6, maintaining high code quality through SonarQube and CI/CD pipelines.',
          'Leveraged AI-assisted development using Claude Code to accelerate implementation of Spring Boot microservices and REST APIs, while taking ownership of reviewing, validating, refactoring, and optimizing AI-generated code to ensure production quality, security, maintainability, and adherence to architectural standards.',
          'Ensured regulatory compliance, security standards, and banking best practices while delivering scalable, cloud-native financial applications.',
        ],
        tech: ['Java 17', 'Spring Boot', 'Spring WebFlux', 'Apache Fineract', 'MongoDB', 'AWS', 'Azure', 'Docker', 'Kubernetes', 'K6'],
      },
    ],
  },
  {
    company: 'HCL Technologies',
    logo: hcltech,
    title: 'Consultant',
    dates: 'Feb 2022 – Jan 2025',
    place: 'Noida, Uttar Pradesh',
    projects: [
      {
        name: 'ING Bank',
        logo: ing,
        points: [
          'Designed and developed secure, high-performance banking applications using Java, Spring Boot, and JPA, ensuring scalability and reliability for critical financial operations.',
          'Enhanced the Know Your Customer (KYC) module by designing and integrating secure RESTful APIs, ensuring data integrity, regulatory compliance, and seamless integration with downstream banking systems.',
          'Implemented a microservices-based architecture using Spring Boot, leveraging Docker for containerization and Azure DevOps for automated CI/CD pipelines.',
          'Leveraged AI-assisted development to accelerate implementation of backend features and REST APIs, while reviewing, validating, refactoring, and optimizing AI-generated code to ensure production quality, security, and adherence to engineering standards.',
          'Performed production issue analysis, bug fixing, and performance optimization, maintaining 99.8% system uptime and improving overall application stability.',
          'Optimized MySQL queries, indexing strategies, and API performance, achieving 30–35% faster response times for critical banking services.',
          'Monitored and analyzed application logs using Splunk to proactively identify production issues, perform root cause analysis, and improve system reliability.',
          'Collaborated with cross-functional teams following Agile methodologies, participating in technical design discussions, code reviews, and release planning.',
        ],
        tech: ['Java', 'Spring Boot', 'JPA', 'MySQL', 'Docker', 'Azure DevOps', 'Splunk'],
      },
      {
        name: 'ITE Portal',
        points: [
          'Developed student and admin portal features using Java, Spring MVC, Spring Boot, and frontend technologies.',
          'Implemented security enhancements including CAPTCHA, Single Active Session, and authentication improvements to strengthen application security.',
          'Leveraged AI-assisted development tools to accelerate feature development and unit test creation while validating generated code for correctness, maintainability, and compliance with project coding standards.',
          'Built responsive user interfaces, improving user experience by 25% through performance and usability enhancements.',
        ],
        tech: ['Java', 'Spring MVC', 'Spring Boot'],
      },
    ],
  },
  {
    company: 'Solveda Software India',
    logo: solveda,
    title: 'Java Developer',
    dates: 'Jan 2021 – Sep 2021',
    place: 'Noida, Uttar Pradesh',
    projects: [
      {
        name: 'Office Brand',
        points: [
          'Designed and developed scalable e-commerce features using Java, Spring MVC, JPA, and React, delivering responsive and high-performance user experiences.',
          'Developed and integrated RESTful APIs to enable seamless communication between the React frontend and backend services.',
          'Optimized application performance, reducing page load times by 30% through backend query optimization and frontend performance improvements.',
          'Coordinated with clients for requirement gathering, technical discussions, and production support.',
        ],
        tech: ['Java', 'Spring MVC', 'JPA', 'React'],
      },
      {
        name: 'Farmacia',
        points: [
          'Developed a robust payment processing system using Java, Spring Boot, React, and JavaScript, delivering secure and scalable payment workflows.',
          'Integrated secure payment gateways, ensuring PCI-DSS compliance and reliable transaction processing.',
          'Designed and implemented RESTful APIs to support frontend payment flows and third-party payment integrations.',
          'Resolved critical production issues tracked in JIRA, performing root cause analysis and implementing long-term fixes.',
        ],
        tech: ['Java', 'Spring Boot', 'React', 'JavaScript', 'Payment gateways'],
      },
      {
        name: 'Bajaj Electricals',
        logo: bajaj,
        points: [
          'Developed RESTful APIs for Wigzo integration, enabling automated marketing campaigns and customer engagement workflows.',
          'Built secure communication channels between distributed application components and integrated backend services with React-based user interfaces.',
          'Maintained and enhanced existing modules by implementing new business features, performance improvements, and bug fixes.',
          'Collaborated with cross-functional teams to deliver high-quality software solutions following Agile development practices.',
        ],
        tech: ['REST APIs', 'Wigzo', 'React'],
      },
    ],
  },
  {
    company: 'Capgemini',
    logo: capgemini,
    title: 'Senior Software Engineer',
    dates: 'Sep 2018 – Jan 2021',
    place: 'Pune, Maharashtra',
    projects: [
      {
        name: 'MetLife Insurance',
        logo: metlife,
        points: [
          'Developed enterprise-grade financial applications using Java, Spring Boot, Hibernate, and Angular, delivering secure and scalable business solutions.',
          'Designed and implemented RESTful web services to enable seamless integration between Angular-based frontend applications and backend systems.',
          'Developed responsive and user-friendly Angular components, collaborating closely with UI/UX teams to enhance application usability.',
          'Resolved critical security vulnerabilities using Veracode and Prime-on security tools, ensuring secure coding practices and compliance with enterprise security standards.',
          'Collaborated with security and cross-functional teams to implement industry-standard security controls and regulatory compliance requirements.',
          'Facilitated application deployments, release management, and Go-Live activities, ensuring smooth production rollouts.',
          'Acted as the primary client liaison for requirement gathering, technical discussions, solution design, and production support.',
        ],
        tech: ['Java', 'Spring Boot', 'Hibernate', 'Angular', 'Veracode'],
      },
    ],
  },
]

export const aiProject = {
  name: 'AI Log Analyser',
  summary:
    'A personal project that applies AI to a job I know well from production support: reading through application logs to find what actually went wrong.',
  // Optional: fill these in and the matching buttons appear.
  repo: '',
  demo: '',
}

// Front end at the top, foundations at the bottom.
export const stack = [
  { layer: 'Interface', items: ['React', 'Angular', 'TypeScript', 'JavaScript'] },
  { layer: 'Services', items: ['Java 8/11/17', 'Spring Boot', 'Spring WebFlux', 'Spring Security', 'Spring Cloud', 'Hibernate', 'JPA', 'Apache Camel'] },
  { layer: 'Integration', items: ['REST', 'OpenAPI', 'OAuth2', 'JWT', 'Kafka', 'RabbitMQ', 'AWS SQS'] },
  { layer: 'Data', items: ['Oracle', 'MySQL', 'MongoDB'] },
  { layer: 'Cloud', items: ['AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes', 'Jenkins', 'GitLab'] },
  { layer: 'Quality', items: ['JUnit 5', 'Mockito', 'K6', 'SonarQube', 'Veracode'] },
]

export const alsoUses = 'Also: Kotlin, Groovy, Go and Scala, and AI-assisted development with Claude Code and GitHub Copilot.'

export const certifications: { name: string; logo?: string }[] = [
  { name: 'Oracle Certified Associate, Java SE 8 Programmer', logo: oracle },
  { name: 'Claude Certified Developer, Professional', logo: anthropic },
  { name: 'Cloud Digital Leader', logo: google },
  { name: 'GL Certified AI Professional, Generative AI' },
  { name: 'Agile Software Development' },
  { name: 'AWS Cloud Practitioner (in progress)', logo: aws },
]

export const awards = [
  { name: 'Spot Award, twice', where: 'Mimecast' },
  { name: 'Dhyanchand Award', where: 'Digital Core, CAM' },
  { name: 'Best Performer Award', where: 'ING Bank' },
  { name: 'Star Performer Award', where: 'MetLife Insurance' },
]

export const education = {
  degree: 'B.Tech, Electronics and Communication Engineering',
  school: 'GLA University, Mathura',
  logo: gla,
  year: '2018',
}

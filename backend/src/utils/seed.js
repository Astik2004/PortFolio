import bcrypt from 'bcryptjs';
import Admin from '../models/Admin.js';
import Profile from '../models/Profile.js';
import Experience from '../models/Experience.js';
import Project from '../models/Project.js';
import SkillGroup from '../models/SkillGroup.js';

export async function seedInitialData() {
  const adminEmail = (process.env.ADMIN_EMAIL || 'astikyadav4@gmail.com').toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || 'Astik@123!';

  const existingAdmin = await Admin.findOne({ email: adminEmail });
  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash(adminPassword, 12);
    await Admin.create({ email: adminEmail, passwordHash });
    console.log(`Seeded admin user: ${adminEmail}`);
  }

  const profileCount = await Profile.countDocuments();
  if (profileCount === 0) {
    await Profile.create({
      name: 'Astik Yadav',
      role: 'Java Backend Developer',
      headline:
        'Designing, modernizing, and scaling Core Banking Systems, Loan Origination workflows, and AWS cloud backends.',
      bio: 'Java Backend Developer with 1.5+ years of industry experience across Core Banking Systems (CBS), Loan Origination Systems (LOS), and enterprise smart metering platforms. Currently migrating legacy J2EE architectures to Spring Boot at Ethereal Informatics, optimizing complex SQL reporting queries, and deploying containerized workloads on AWS. Outside of work, I build document-grounded AI assistants with Spring AI and RAG.',
      location: 'Noida, India',
      email: 'astikyadav4@gmail.com',
      statusText: 'Open to Backend & FinTech Roles',
      isAvailable: true,
      experienceYears: '1.5+',
      currentFocus: [
        'Core Banking (CBS & BankBizz) J2EE to Spring Boot migration',
        'High-volume SQL reporting optimization & regulatory compliance (NPA, DICGC, ALM)',
        'Containerized AWS deployments (EC2, RDS, S3, Docker)',
        'Personal R&D: Spring AI & RAG pipelines',
      ],
      githubUrl: 'https://github.com/Astik2004',
      linkedinUrl: 'https://linkedin.com/in/astikyadav',
      resumeUrl: '',
      education: {
        degree: 'B.Tech in Computer Science & Engineering',
        institution: 'United College of Engineering and Research',
        location: 'Prayagraj, India',
        period: '2020 – 2024',
        cgpa: '8.19',
      },
    });
    console.log('Seeded initial Profile');
  }

  const expCount = await Experience.countDocuments();
  if (expCount === 0) {
    await Experience.insertMany([
      {
        company: 'Ethereal Informatics Pvt. Ltd.',
        role: 'Java Backend Developer',
        location: 'Noida, India',
        period: 'Dec 2025 – Present',
        projectTitle: 'Core Banking System (CBS & BankBizz)',
        summary:
          'Modernizing legacy banking infrastructure and building scalable loan origination and regulatory compliance modules.',
        highlights: [
          'Architected and migrated legacy J2EE (JSF, EJB, Servlets) core banking modules to BankBizz using Spring Boot, Spring Data JPA, MySQL, and Angular.',
          'Engineered the Loan Origination System (LOS) module within CBS covering loan application workflows, multi-stage approvals, and automated reporting.',
          'Conducted root cause analysis and optimized complex SQL queries powering the reporting module, significantly improving execution performance.',
          'Built regulatory compliance features (NPA movement, DICGC, ALM reports), standardized nominee handling, and implemented UCIC synchronization across CBS and BankBizz.',
          'Containerized and deployed CBS/LOS services on AWS EC2 with Docker, integrating AWS RDS, AWS S3, and end-to-end AES encryption for third-party APIs.',
        ],
        techStack: ['Java', 'Spring Boot', 'Spring Data JPA', 'J2EE', 'MySQL', 'AWS (EC2, RDS, S3)', 'Docker', 'Angular'],
        order: 1,
      },
      {
        company: 'Landis+Gyr',
        role: 'Software Developer',
        location: 'Noida, India',
        period: 'Mar 2025 – Oct 2025',
        projectTitle: 'Emerge 2.4 Smart Metering Platform',
        summary:
          'Developed enterprise smart metering REST APIs, protocol conversion logic, and automated database schema migrations.',
        highlights: [
          'Developed meter command REST APIs in Java and Spring Boot and resolved device communication issues.',
          'Designed and implemented conversion logic mapping 13-part OBIS codes into the 18-part format required by next-generation smart meters.',
          'Automated database schema migrations using Liquibase, preventing environment drift and reducing average bug-fix turnaround time by ~25%.',
        ],
        techStack: ['Java', 'Spring Boot', 'REST APIs', 'Liquibase', 'SQL'],
        order: 2,
      },
    ]);
    console.log('Seeded initial Experience');
  }

  const projectCount = await Project.countDocuments();
  if (projectCount === 0) {
    await Project.insertMany([
      {
        title: 'BankWise — AI Banking Document Assistant',
        category: 'Personal Project · Spring AI & RAG',
        tagline: 'Document-grounded conversational assistant for financial PDFs stored on AWS S3.',
        description:
          'Built a full-stack banking chat assistant using a Retrieval-Augmented Generation (RAG) pipeline in Spring AI, integrating OpenAI and Groq LLMs to answer queries from documents stored in AWS S3 with an interactive React frontend.',
        impact: 'Tuned retrieval layer to keep responses strictly grounded in source documents rather than model assumptions.',
        techStack: ['Spring AI', 'Java', 'Spring Boot', 'RAG', 'OpenAI', 'Groq', 'AWS S3', 'React'],
        githubUrl: 'https://github.com/Astik2004',
        liveUrl: '',
        featured: true,
        order: 1,
      },
      {
        title: 'Foodies — Food Ordering Platform',
        category: 'Personal Project · Microservices & K8s',
        tagline: 'Containerized food ordering backend with stateless JWT, Redis sessions, and Kubernetes.',
        description:
          'Engineered backend REST APIs for product listings, cart management, and checkout workflows using Java, Spring Boot, and MySQL, paired with a React frontend.',
        impact: 'Independently deployed on Kubernetes with stateless JWT auth, Redis session handling, autoscaling, and TLS-secured ingress.',
        techStack: ['Java', 'Spring Boot', 'JWT', 'Redis', 'MySQL', 'Docker', 'Kubernetes', 'React'],
        githubUrl: 'https://github.com/Astik2004',
        liveUrl: '',
        featured: true,
        order: 2,
      },
    ]);
    console.log('Seeded initial Projects');
  }

  const skillCount = await SkillGroup.countDocuments();
  if (skillCount === 0) {
    await SkillGroup.insertMany([
      {
        category: 'Backend & Frameworks',
        skills: ['Java', 'Spring Boot', 'Spring Data JPA', 'Hibernate', 'J2EE (JSF, EJB, Servlets)', 'REST APIs', 'JWT', 'AES Encryption'],
        order: 1,
      },
      {
        category: 'Databases & Caching',
        skills: ['SQL', 'MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'Liquibase'],
        order: 2,
      },
      {
        category: 'Cloud & DevOps',
        skills: ['AWS (EC2, RDS, S3)', 'Docker', 'Kubernetes', 'Jenkins', 'Git', 'GitHub'],
        order: 3,
      },
      {
        category: 'Frontend & AI Tooling',
        skills: ['React', 'Angular', 'TypeScript', 'JavaScript', 'Python', 'Spring AI', 'RAG', 'OpenAI', 'Groq'],
        order: 4,
      },
    ]);
    console.log('Seeded initial SkillGroups');
  }
}

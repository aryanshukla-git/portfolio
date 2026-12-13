export interface EducationItem {
  degree: string
  institution: string
  specialization?: string
  period: string
  score: string
}

export interface SkillGroup {
  category: string
  items: string[]
}

export interface InternshipItem {
  role: string
  organization: string
  mode: string
  period: string
  technologies: string[]
  certificateUrl?: string
  highlights: string[]
}

export interface ResearchItem {
  status: string
  conference: string
  details: string
}

export interface CertificateItem {
  id: string
  name: string
  company: string
  year: '2026' | '2025' | '2020'
  imageUrl?: string
}

export interface ProjectItem {
  id: string
  title: string
  role?: string
  year: string
  imageUrl?: string
  githubUrl?: string
  liveUrl?: string
  tech: string[]
  impact: string
  futureScope: string
}

export const siteConfig = {
  profile: {
    name: 'Aryan Shukla',
    titles: [
      'Software Developer',
      'Full Stack Developer',
      'AI Systems Engineer',
      'AI/ML Engineer',
    ],
    domain: 'Software Developer | Full-Stack Development | AI Systems',
    email: 'aryanshukla455@gmail.com',
    location: 'Bhopal, India',
    githubUrl: 'https://github.com/aryanshukla-git',
    linkedinUrl:
      'https://www.linkedin.com/in/aryan-shukla-950538203?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    summary:
      'B.Tech CSE (AI & Data Science) student and aspiring Software Developer with hands-on full-stack experience in React, Django, Python, JavaScript, and SQL. Team Lead and copyright owner of CodeForge, an AI code review system.',
    images: {
      primary: `${import.meta.env.BASE_URL}profile/image1.png`,
      alternate: `${import.meta.env.BASE_URL}profile/image2.png`,
    },
  },
  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Education', href: '#education' },
    { label: 'Skills', href: '#skills' },
    { label: 'Internship', href: '#internship' },
    { label: 'Achievements', href: '#achievements' },
    { label: 'Certificates', href: '#certificates' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ],
  education: [
    {
      degree: 'B.Tech in Computer Science & Engineering',
      specialization: 'Artificial Intelligence & Data Science',
      institution: 'Sagar Institute of Science & Technology (SISTec), Bhopal — RGPV',
      period: '2024 – 2028',
      score: 'CGPA: 7.95',
    },
    {
      degree: 'Senior Secondary (Class XII)',
      specialization: 'Science (MPBSE)',
      institution: 'Anupama Higher Secondary School',
      period: '2023',
      score: '88.00%',
    },
    {
      degree: 'Secondary (Class X)',
      specialization: 'MPBSE',
      institution: 'Anupama Higher Secondary School',
      period: '2021',
      score: '97.00%',
    },
  ] satisfies EducationItem[],
  skills: [
    {
      category: 'Programming Languages',
      items: ['Python', 'JavaScript', 'C', 'C++', 'SQL'],
    },
    {
      category: 'Frontend Development',
      items: ['React', 'HTML5', 'CSS3', 'JavaScript', 'Responsive Web Design'],
    },
    {
      category: 'Backend Development',
      items: ['Python', 'Django', 'REST APIs', 'Incremental Architecture'],
    },
    {
      category: 'Database Management',
      items: ['SQLite3', 'SQL Queries', 'Schema Design'],
    },
    {
      category: 'AI & Machine Learning',
      items: [
        'Machine Learning Fundamentals',
        'ML-powered Application Development',
        'AI Tool Evaluation',
      ],
    },
    {
      category: 'Data Science',
      items: [
        'Data Cleaning',
        'Data Analysis',
        'Data Visualization',
        'Microsoft Excel',
        'Power BI',
      ],
    },
    {
      category: 'Development Tools & Technologies',
      items: [
        'Git',
        'GitHub',
        'Version Control',
        'Debugging',
        'Code Reviews',
        'Website Deployment',
        'Control Logic',
        'Remote Monitoring',
      ],
    },
  ] satisfies SkillGroup[],
  internships: [
    {
      role: 'Python with AI Intern',
      organization: 'EWB Courses (via National Internship Portal, AICTE)',
      mode: 'Virtual',
      period: 'October 2026',
      technologies: ['Python', 'AI Fundamentals', 'AI Tool Evaluation', 'Debugging'],
      certificateUrl:
        'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiDp3O-i_953jIoeEr37T0s22gBSvVyGLaPTvI2gdpp-bfkoLvJ2dJlNMWoKxBmTuaDzS-Hya2sfM_lbwVzdxk6HXa4tY4DBljF4bBfVAcuzsSdsC7Ezt8YJycEmHtvypAbz8CgjXw8WhR_aaQRy5ClFLuH2fsoGKC-XqLXAbr-OYqn1EbGdtKy3ZlX_y2X/s1600/Python%20with%20AI%20Internship%20Certificate.jpeg',
      highlights: [
        'Developed Python programs applying core programming and AI fundamentals to practical, data-driven problem statements.',
        'Evaluated AI tools against real-world use cases and documented findings in clear written reports.',
        'Strengthened debugging, problem decomposition, and structured solution design through hands-on assignments.',
      ],
    },
  ] satisfies InternshipItem[],
  research: {
    status: 'Research Paper Presented',
    conference:
      'International Conference on Innovations in Data Science, AI & Computing Technologies',
    details:
      'Presented academic research in Data Science, Artificial Intelligence, and Computing Technologies.',
  } satisfies ResearchItem,
  achievements: [
    {
      title: 'Copyright Owner — CodeForge',
      detail: 'Registered copyright holder for the AI Code Review System: CodeForge.',
    },
    {
      title: 'Lead Secretary, Coding Club',
      detail: 'Sagar Institute of Science & Technology (SISTec), Bhopal.',
    },
    {
      title: 'Team Lead, CodeForge',
      detail: 'Led task allocation, code integration, and technical code reviews.',
    },
    {
      title: 'College Literature Club',
      detail: 'Collaborated on literary events, contributing teamwork and communication.',
    },
  ],
  certificates: [
    {
      id: 'cert-1',
      name: 'Career Edge - Knockdown the Lockdown',
      company: 'TCS iON',
      year: '2020',
      imageUrl:
        'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEina0yW2ELSihNv6_Ng22QIDosZAFnCVyxilAGPiyiGQMPaWtQkqLSX1qTJFw9Vv4Bwh58JqDd7TSAs4SSa-g0vhaOWaw1e7pUJ1rxcQ9x95lQ7NmGWXaaeJADA6Rx9WTsvTXxn4MIVFRyLLc1IoKFuR84NWjNGFTrJgR7FkDoW5xGoUhMc9sn9AhSFt4E5/s2523/cert_1.jpeg',
    },
    {
      id: 'cert-2',
      name: 'Critical Thinking in the AI Era',
      company: 'HP',
      year: '2026',
      imageUrl:
        'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjIljRxVt7ast_L0GbQd_JAH0XhmMyDVzBCbp1ESFivBd_oJuceejcdBCdtDDIsppqyfpcbrxTKkS-hcQsz8kfArHxGLcuRTOg7icQgFqY3Wczk1RAd_YHIwdqB59R9KgZeYPCYG6jJ74tUKJI0DPj-t9oAWCuvUqVVUQGmHB2Cq6h2H0dFVqUCRRv4t898/s1600/cert_2.jpeg',
    },
    {
      id: 'cert-3',
      name: 'Python 101 for Data Science',
      company: 'Cognitive Class',
      year: '2020',
      imageUrl:
        'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjl6UM0PP_Eovv71jl37MXwpWhvA5Iaxug1O0OCJlz85rViMr8GcmMuYskafv7VrzPP3ETWaHHqITgJKskbHobFg3-eTuiqDLkmPZcjq9yX-wfmFiJGu9q9225ytnIz4Id0IZx2OzQme0SiziAe5imVbDfjAri5PmfCpNfgtMxpwEZnvBpAzbCVZax9hTAs/s1100/cert_5.jpg',
    },
    {
      id: 'cert-4',
      name: 'Certified Ethical Hacking',
      company: 'Udemy',
      year: '2020',
      imageUrl:
        'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhuWWuAg1ZgTgWIMM_iQCg_wSOC75Nqf6BQalDOCne-IIy5YFi77cZm3rfMZXO1CaGUU-HA_RwM69vR1D-iCAi_FogHP_2DyCnZya9VUS_EnU1mYlARU4h92ee8AHoGJPmK8CKn417HbBGHEWEmKpA1A8_qXNK1lGle9OfCA99RhHuO7x0QIPyMNJ856X94/s1280/cert_3.jpg',
    },
    {
      id: 'cert-5',
      name: 'Professional Networking for Career Growth',
      company: 'HP',
      year: '2026',
      imageUrl:
        'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgbfsKLo2O9VSAR5JjjpPGfU8h9Oaemri4dfWhP3RwkEY7M8n2-qdimORV8-r2REi-7lhp6pxDq7KnCqeFjkruTSl3BBPgmXfXZBvUvQycjx8LWw1DK33wbhUFNdGjZTPzUvk6LJM2vV0IgVK2Sssu3i7kdVF53v4-xREtnjykTJ3Uj_HbOanj4b8e8WL45/s1600/cert_4.jpeg',
    },
    {
      id: 'cert-6',
      name: 'Introduction to Data Science',
      company: 'Cisco',
      year: '2026',
      imageUrl:
        'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjftH1OJ8aVav37wC0lFXILHLSgtKHovUoO0qc82o1lD54MU16L4CzQrSP0pEDUjBl-ZD8xJPcTlrMsrteqjDa6L6fGOra1WVYYV3VbL2mBLyCZQRa5qGCz-QApLMlJvdCCA568TDUWnMNlEZZsfzapyqXzFZE5mAKaCvmozzl0Z7r5W2x9wv4PTlU9wyyj/s1600/Introduction_to_Data_Science_certificate_aryanshukla455-gmail-com_21abfb69-0889-4035-81be-9aece06e05c3_page-0001.jpg',
    },
    {
      id: 'cert-7',
      name: 'Introduction to Modern AI',
      company: 'Cisco',
      year: '2026',
      imageUrl:
        'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhir2oy3iMTseuHF8HGp79deb4S4APId99DMRuoFK0Kna3PQBUybnN4XdCCnKwzBZWj1ux8ufUl06QbujyIItLyhbatVscFJRhn-I_dEGXhyphenhyphenq8m_WN_WcouhOfHDerok1fnHyh48m7vAfSBpMIL08HF_AzwaxGiYNqgwf7K2ZU9Q3rCJr760SS9CuJgiwdJ/s1600/Introduction_to_Modern_AI_certificate_aryanshukla455-gmail-com_9245a517-5766-455d-8cdf-509855dbb816_page-0001.jpg',
    },
    {
      id: 'cert-8',
      name: 'Python Essentials 2',
      company: 'Cisco',
      year: '2026',
      imageUrl:
        'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgwb1cYcx6d8s0Af-2QZYyxa-ISW7BqbysiGopT2aANrrsZBbTx5qxUECzxfz1KLPt004vDuEiuX2cW8Cs3Cp9UbGCwZaDA-lXPp464lMe7KCsU5EMW0Abo9JCNf7xnRoiUkHxyxb7Cm_Np3v3ZMI1GIBDEp6gTpHAY7fTLBwv-82OkXLMx2npaReNKtxiI/s1600/Python_Essentials_2_certificate_aryanshukla455-gmail-com_d96b7659-42eb-4cde-9dad-49e233533607_page-0001.jpg',
    },
    {
      id: 'cert-9',
      name: 'Python with AI Internship',
      company: 'EWB Courses (AICTE)',
      year: '2026',
      imageUrl:
        'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiDp3O-i_953jIoeEr37T0s22gBSvVyGLaPTvI2gdpp-bfkoLvJ2dJlNMWoKxBmTuaDzS-Hya2sfM_lbwVzdxk6HXa4tY4DBljF4bBfVAcuzsSdsC7Ezt8YJycEmHtvypAbz8CgjXw8WhR_aaQRy5ClFLuH2fsoGKC-XqLXAbr-OYqn1EbGdtKy3ZlX_y2X/s1600/Python%20with%20AI%20Internship%20Certificate.jpeg',
    },
    // {
    //   id: 'cert-10',
    //   name: 'C Essentials',
    //   company: 'Cisco',
    //   year: '2025',
    // },
  ] satisfies CertificateItem[],
  projects: [
    {
      id: 'codeforge',
      title: 'CodeForge — AI Code Review System',
      role: 'Team Lead',
      year: '2026',
      imageUrl:
        'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhExvy7JlQfCxPhizBID4JQlh7HU8BPP9ZFUeVFGMQ4enidPr-3NXzpy_ZR2geRcsljRpIoiJic_J1LT3kTauPf9JcL0FNFZehyphenhyphen92OFzCYUY_yswZ_iA8s4fJWYKCCAp_xsAZDE0sMF5yEffoH2Qg6H-wHAsu8aFL1KqMGl8zFwIKEvmbxq7O_2HGqG5aID/s1600/CODEFORGE.png',
      githubUrl: '',
      liveUrl: '',
      tech: ['Python', 'Machine Learning', 'Django', 'React', 'SQLite3', 'Git', 'GitHub'],
      impact:
        'Built on the incremental model; ML-based review reduces the token usage of coding agents by sending only relevant issues and context.',
      futureScope:
        'Support more programming languages and integrate directly with coding agents and IDEs.',
    },
    {
      id: 'robo-military',
      title: 'Robo Military — Surveillance & Inspection Robot',
      year: '2025',
      imageUrl:
        'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgP9RdiG0hGZYwBJ5vUOsx3RiOM6UmnqpbuU33Q2m2fPNdnU2sXB6z_hCLlmuU4IDMD9Zi0irbKsgTbIdUUfoJuqpdXFlxKPEEPuZL5OJKsRT3b-Sy0qH_Rau4Qkh1_Tme72A1Atzzi6CzMCFHGsj1idG0_zjoJ85duoID3jbrNTKO_nrWafAXrIdgv2tgR/s1600/ROBO%20MILITARY.jpeg',
      githubUrl: '',
      liveUrl: '',
      tech: ['Embedded hardware', 'Control software', 'Remote monitoring'],
      impact:
        'Lets an operator inspect and surveil remote locations from a safe distance, without risking personnel.',
      futureScope:
        'Add live video streaming, obstacle avoidance and autonomous patrolling.',
    },
    {
      id: 'personal-portfolio',
      title: 'Personal Portfolio Website',
      year: '2026',
      imageUrl:
        'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEikUiq81Fq5M4kiTubiwB5Xn_j2c5EYYT1Mg_mL8sz9KaVwRnJW3MDe-Irkp_yu0z56jqDLRGxr2XowPzPreUJBGU5PoItGaewBtE120xgBM1jW3rDRMMtZwtOMxXqpphk5G7LM1fvETpYwZa1FNmqb4GcPpr43lM3zliepuMZIzqCBECXn9XBOra2V_o1y/s1600/PORTFOLIO.png',
      githubUrl: 'https://github.com/thearyanshukla/portfolio.git',
      liveUrl: '',
      tech: ['HTML', 'CSS', 'JavaScript', 'React'],
      impact:
        'Responsive, interactive site (3D card tilt, animated counters, scroll progress bar) with clean, reusable JavaScript.',
      futureScope: 'Add a blog section and a project-filtering feature.',
    },
  ] satisfies ProjectItem[],
}

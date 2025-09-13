import Hero from "@/components/Hero"
import ExperienceTimeline from "@/components/ExperienceTimeline"
import ProjectShowcase from "@/components/ProjectShowcase"
import SkillsVisualization from "@/components/SkillsVisualization"
import Education from "@/components/Education"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import { TrendingUp, Users, Zap, Target, Database, Brain, Cloud, Code } from "lucide-react"
import stargateImage from '@assets/generated_images/Stargate_platform_dashboard_mockup_5d367e9e.png'
import nlpPatientViewImage from '@assets/image_1757784459818.png'
import sanofiLogo from '@assets/63ff83dfe641582b41f46f82_logo-sanofi_1757784187778.png'
import expaceoLogo from '@assets/image_1757784521159.png'
import epfLogo from '@assets/image_1757784531580.png'
import aivancityLogo from '@assets/image_1757784561411.png'

export default function Portfolio() {
  // Contact info for multiple components
  const contactInfo = {
    name: "Christian Said",
    title: "Data Scientist",
    subtitle: "AI Engineer & Business Intelligence Specialist",
    email: "christian.said@aivancity.ai", 
    phone: "+33 6 95 31 12 18",
    location: "Paris, France",
    linkedinUrl: "https://www.linkedin.com/in/christian-said-a762b4198/",
    githubUrl: "https://github.com/Starporte",
    summary: "Passionate Data Scientist and AI Engineer with expertise in NLP, automation, and business intelligence. Currently pursuing advanced AI education while delivering impactful solutions in pharmaceutical and healthcare domains."
  }

  const handleContact = () => {
    console.log('Contact triggered')
    window.location.href = `mailto:${contactInfo.email}`
  }

  const handleDownloadCV = () => {
    console.log('Download CV triggered')
    // TODO: Implement CV download functionality
    alert('CV download feature coming soon! Contact Christian directly for now.')
  }

  // Experience data
  const experiences = [
    {
      id: "sanofi-data-scientist",
      title: "Data Scientist - Apprenticeship",
      company: "SANOFI",
      companyLogo: sanofiLogo,
      location: "Paris, France",
      period: "Sep 2024 - Current",
      duration: "1 year",
      current: true,
      achievements: [
        {
          title: "Stargate Platform Development",
          description: "Engineered an end-to-end data pipeline integrating Brandwatch API into AWS S3 Bucket, enabling daily monitoring across 8 therapeutic areas.",
          impact: "Extended from 1 (Twitter) to 8 media sources (Instagram, Reddit, YouTube...)",
          metrics: "8 therapeutic areas monitored daily"
        },
        {
          title: "Advanced NLP & Topic Modeling",
          description: "Leveraged BERT Topic NLP models to extract actionable insights from social media discussions on acne treatments, directly influencing marketing strategy decisions.",
          impact: "In-house algorithm outperforming generic platforms for Sanofi medical context"
        },
        {
          title: "Automated BI Reporting",
          description: "Developed automated PowerPoint reporting system for Medical Science Liaison teams, identifying key opinion leaders and trending topics from 10 scientific congresses.",
          impact: "Replaced externalized services costing €40-50K annually",
          metrics: "22 medical congresses analyzed"
        },
        {
          title: "Knowledge Management & Documentation",
          description: "Authored Confluence documentation and standardized collection processes, ensuring knowledge transfer and operational continuity."
        }
      ],
      technologies: ["Python", "BERT", "NLP", "AWS S3", "Brandwatch API", "PowerBI", "Scikit-learn", "Confluence", "GitHub"]
    },
    {
      id: "sanofi-project-manager",
      title: "Projects Manager - Apprenticeship",
      company: "SANOFI",
      companyLogo: sanofiLogo,
      location: "Paris, France", 
      period: "Sep 2023 - Sep 2024",
      duration: "1 year",
      achievements: [
        {
          title: "Digital Innovation Coordination",
          description: "Coordination between Sanofi and startup partners for digital innovation initiatives, driving collaborative projects in emerging technologies."
        },
        {
          title: "AR/VR Development",
          description: "Assisted in the development of Web AR experiences for therapeutic education, creating immersive learning solutions for healthcare professionals."
        },
        {
          title: "Metaverse Implementation",
          description: "Contributed to metaverse platform implementation for virtual corporate events, enabling remote collaboration and engagement."
        },
        {
          title: "Technology Training",
          description: "Participated in training sessions on emerging technologies for internal teams, facilitating knowledge transfer and adoption."
        }
      ],
      technologies: ["Project Management", "AR/VR", "Web AR", "Metaverse", "Digital Innovation", "Agile"]
    },
    {
      id: "expaceo-developer",
      title: "Developer - Internship",
      company: "EXPACEO",
      companyLogo: expaceoLogo,
      location: "France",
      period: "June 2021 - August 2021",
      duration: "2 months",
      achievements: [
        {
          title: "Mixed Reality Application Development",
          description: "Development of an artificial intelligence application on a mixed reality device using C# and Microsoft HoloLens, creating innovative user experiences."
        }
      ],
      technologies: ["C#", "Microsoft HoloLens", "Mixed Reality", "AI Applications"]
    }
  ]

  // Projects data
  const projects = [
    {
      id: "stargate-platform",
      title: "Stargate Social Media Analytics Platform",
      subtitle: "End-to-end data pipeline for pharmaceutical social intelligence",
      description: "Engineered a comprehensive data pipeline integrating Brandwatch API into AWS S3, enabling daily monitoring across 8 therapeutic areas. Extended monitoring capabilities from a single source (Twitter) to 8 diverse social media platforms including Instagram, Reddit, and YouTube.",
      image: nlpPatientViewImage,
      technologies: ["Python", "BERT", "NLP", "AWS S3", "Brandwatch API", "Topic Modeling", "Sentiment Analysis"],
      metrics: [
        { label: "Cost Savings", value: "€50K", icon: TrendingUp, color: "bg-chart-2" },
        { label: "Media Sources", value: "8", icon: Database, color: "bg-primary" },
        { label: "Therapeutic Areas", value: "8", icon: Target, color: "bg-chart-3" },
        { label: "Daily Processing", value: "Real-time", icon: Zap, color: "bg-chart-1" }
      ],
      achievements: [
        "Replaced externalized services costing €40-50K annually",
        "In-house algorithm outperforming generic platforms for Sanofi medical context",
        "Extended from 1 to 8 social media sources for comprehensive coverage",
        "Real-time monitoring and automated reporting capabilities"
      ],
      status: 'completed' as const,
      featured: true
    },
    {
      id: "nlp-bert-models",
      title: "Advanced NLP & BERT Topic Modeling",
      subtitle: "AI-powered insights for pharmaceutical marketing strategy",
      description: "Developed sophisticated BERT-based topic modeling algorithms to extract actionable insights from social media discussions about acne treatments. The solution directly influences marketing strategy decisions through automated content analysis.",
      image: stargateImage,
      technologies: ["BERT", "Python", "Scikit-learn", "Topic Modeling", "Sentiment Analysis", "Medical Intelligence"],
      metrics: [
        { label: "Accuracy Improvement", value: "25%", icon: Brain, color: "bg-primary" },
        { label: "Processing Speed", value: "80% faster", icon: Zap, color: "bg-chart-1" },
        { label: "Coverage Areas", value: "All therapeutic", icon: Target, color: "bg-chart-3" },
        { label: "Automation", value: "Fully automated", icon: TrendingUp, color: "bg-chart-2" }
      ],
      achievements: [
        "Outperformed existing generic platforms for medical context understanding",
        "Enabled automated identification of treatment discussion trends",
        "Provided actionable insights for marketing strategy decisions",
        "Clusterization of population on socials to track treatment habits"
      ],
      status: 'completed' as const
    },
    {
      id: "automated-reporting",
      title: "MSL Automated Reporting System",
      subtitle: "PowerPoint automation for Medical Science Liaison teams",
      description: "Created an intelligent automated PowerPoint reporting system for Medical Science Liaison teams, identifying key opinion leaders and trending topics from scientific congresses. The system processes data from multiple medical conferences to generate actionable insights.",
      image: stargateImage,
      technologies: ["Python", "PowerPoint Automation", "KPI Dashboards", "Data Visualization", "Medical Analytics"],
      metrics: [
        { label: "Congresses Analyzed", value: "22", icon: Users, color: "bg-chart-2" },
        { label: "KOL Identified", value: "100+", icon: Target, color: "bg-primary" },
        { label: "Report Generation", value: "Automated", icon: Zap, color: "bg-chart-1" },
        { label: "Time Savings", value: "90%", icon: TrendingUp, color: "bg-chart-3" }
      ],
      achievements: [
        "Automated analysis of 22 medical congresses",
        "Identification of key opinion leaders and trending topics",
        "Significant reduction in manual reporting time",
        "Enhanced decision-making for MSL teams"
      ],
      status: 'completed' as const
    },
    {
      id: "pv-algorithm",
      title: "Pharmacovigilance AI Detection System",
      subtitle: "Adverse event detection on social media platforms",
      description: "Currently developing an advanced pharmacovigilance algorithm to automatically detect adverse events mentioned on Twitter and Instagram. The system aims to reduce manual post review workload by 80% while maintaining high accuracy for safety monitoring.",
      image: stargateImage,
      technologies: ["Python", "NLP", "Adverse Event Detection", "Social Media Monitoring", "Safety Analytics", "Machine Learning"],
      metrics: [
        { label: "Workload Reduction", value: "80%", icon: TrendingUp, color: "bg-chart-2" },
        { label: "Platforms", value: "2", icon: Database, color: "bg-primary" },
        { label: "Detection Accuracy", value: "Target 95%", icon: Target, color: "bg-chart-1" },
        { label: "Processing", value: "Real-time", icon: Zap, color: "bg-chart-3" }
      ],
      achievements: [
        "Expected 80% reduction in manual review workload",
        "Real-time adverse event detection capabilities",
        "Integration with existing pharmacovigilance workflows",
        "Compliance with pharmaceutical safety regulations"
      ],
      status: 'in-progress' as const
    }
  ]

  // Skills data
  const skillCategories = [
    {
      id: "data-science",
      title: "Data Science & Analytics",
      icon: Brain,
      color: "bg-primary",
      skills: [
        { name: "Python", level: 90, category: "Programming" },
        { name: "Scikit-learn", level: 85, category: "Machine Learning" },
        { name: "TensorFlow", level: 80, category: "Deep Learning" },
        { name: "SQL", level: 85, category: "Database" },
        { name: "BERT/NLP", level: 90, category: "NLP" },
        { name: "Topic Modeling", level: 85, category: "NLP" },
        { name: "Sentiment Analysis", level: 85, category: "NLP" }
      ]
    },
    {
      id: "cloud-devops",
      title: "Cloud & DevOps",
      icon: Cloud,
      color: "bg-chart-1",
      skills: [
        { name: "AWS S3", level: 85, category: "Cloud" },
        { name: "AWS Lambda", level: 80, category: "Cloud" },
        { name: "AWS EC2", level: 75, category: "Cloud" },
        { name: "Git/GitHub", level: 90, category: "Version Control" },
        { name: "JIRA", level: 80, category: "Project Management" }
      ]
    },
    {
      id: "visualization",
      title: "Data Visualization",
      icon: TrendingUp,
      color: "bg-chart-2",
      skills: [
        { name: "Power BI", level: 85, category: "BI Tools" },
        { name: "Matplotlib", level: 80, category: "Python Viz" },
        { name: "Interactive Dashboards", level: 85, category: "BI Tools" },
        { name: "KPI Dashboards", level: 90, category: "Analytics" }
      ]
    },
    {
      id: "emerging-tech",
      title: "Emerging Technologies",
      icon: Code,
      color: "bg-chart-3",
      skills: [
        { name: "LLMs & APIs", level: 75, category: "GenAI" },
        { name: "AR/VR Applications", level: 70, category: "Extended Reality" },
        { name: "Metaverse Platforms", level: 65, category: "Virtual Worlds" },
        { name: "C# (HoloLens)", level: 70, category: "Mixed Reality" }
      ]
    },
    {
      id: "healthcare-compliance",
      title: "Healthcare & Compliance",
      icon: Database,
      color: "bg-chart-4",
      skills: [
        { name: "EU AI Act", level: 85, category: "Regulation" },
        { name: "MDR 2017", level: 80, category: "Medical Device" },
        { name: "ISO 13485", level: 80, category: "Quality Management" },
        { name: "GDPR", level: 85, category: "Data Protection" },
        { name: "AI Ethics", level: 80, category: "Governance" },
        { name: "Bias Mitigation", level: 75, category: "Fairness" }
      ]
    },
    {
      id: "soft-skills",
      title: "Project Management",
      icon: Users,
      color: "bg-chart-5",
      skills: [
        { name: "Agile Methodologies", level: 85, category: "PM" },
        { name: "Cross-functional Collaboration", level: 90, category: "Leadership" },
        { name: "Stakeholder Communication", level: 85, category: "Communication" },
        { name: "Project Coordination", level: 85, category: "PM" }
      ]
    }
  ]

  const certifications = [
    {
      name: "AWS Certified",
      issuer: "Amazon Web Services",
      date: "Current",
      score: "Certified"
    },
    {
      name: "Professional Scrum Product Owner (PSPO)",
      issuer: "Scrum.org", 
      date: "Current",
      score: "Certified"
    },
    {
      name: "TOEIC English Proficiency",
      issuer: "ETS Global",
      date: "2023",
      score: "950/990"
    }
  ]

  const languages = [
    {
      name: "French",
      level: "Native",
      score: ""
    },
    {
      name: "English",
      level: "C1 Advanced",
      score: "TOEIC 950"
    }
  ]

  // Education data
  const education = [
    {
      id: "aivancity-msc",
      degree: "MSc AI for Business",
      institution: "Aivancity",
      institutionLogo: aivancityLogo,
      location: "Paris, France",
      period: "2024-2025",
      status: 'current' as const,
      specialization: "Business Intelligence & Data-Driven Decision Making, AI Ethics & Responsible Innovation",
      highlights: [
        "Specialized in applying AI technologies to solve real business challenges",
        "Focus on ethical AI implementation and responsible innovation practices",
        "Business Intelligence and data-driven decision making methodologies",
        "Comprehensive training in AI governance and regulatory compliance"
      ],
      type: 'master' as const
    },
    {
      id: "epf-engineering",
      degree: "E.Health Engineer",
      institution: "EPF Engineering School",
      institutionLogo: epfLogo,
      location: "France",
      period: "2019-2024",
      status: 'completed' as const,
      specialization: "Generalist Engineer with major in E-Health",
      highlights: [
        "Graduated in November 2024 with engineering degree",
        "Specialized in digital health technologies and solutions",
        "6 months international experience in Czech Republic",
        "Active participation in Junior Enterprise 'EPF Projets' as Marketing Team member",
        "Comprehensive engineering foundation with healthcare technology focus"
      ],
      type: 'engineering' as const
    }
  ]

  return (
    <div className="min-h-screen bg-background" data-testid="portfolio-main">
      <Header 
        onContactClick={handleContact}
        onDownloadCV={handleDownloadCV}
      />
      
      <main>
        {/* Hero Section */}
        <section id="hero">
          <Hero
            name="Christian Said"
            title="Data Scientist & E-Health Engineer"
            subtitle="AI for Business | 2+ Years at Sanofi"
            email={contactInfo.email}
            phone={contactInfo.phone}
            location={contactInfo.location}
            linkedinUrl={contactInfo.linkedinUrl}
            githubUrl={contactInfo.githubUrl}
            summary="Data Scientist with 2 years of experience at Sanofi and an MSc in AI for Business from Aivancity. Specialized in leveraging data analytics within pharmaceutical regulatory frameworks. Successfully reduced operational costs and improved decision-making through automated BI solutions."
          />
        </section>

        {/* Experience Section */}
        <section id="experience">
          <ExperienceTimeline experiences={experiences} />
        </section>

        {/* Projects Section */}
        <section id="projects">
          <ProjectShowcase projects={projects} />
        </section>

        {/* Skills Section */}
        <section id="skills">
          <SkillsVisualization 
            skillCategories={skillCategories}
            certifications={certifications}
            languages={languages}
          />
        </section>

        {/* Education Section */}
        <section id="education">
          <Education education={education} />
        </section>
      </main>

      <Footer contactInfo={contactInfo} />
    </div>
  )
}
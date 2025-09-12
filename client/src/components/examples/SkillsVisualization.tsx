import SkillsVisualization from '../SkillsVisualization'
import { Brain, Cloud, Code, Database, TrendingUp, Users } from "lucide-react"

export default function SkillsVisualizationExample() {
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

  return (
    <SkillsVisualization 
      skillCategories={skillCategories}
      certifications={certifications}
      languages={languages}
    />
  )
}
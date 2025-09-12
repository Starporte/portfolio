import ProjectShowcase from '../ProjectShowcase'
import { TrendingUp, Users, Zap, Target, Database, Brain } from "lucide-react"
import stargateImage from '@assets/generated_images/Stargate_platform_dashboard_mockup_5d367e9e.png'

export default function ProjectShowcaseExample() {
  const projects = [
    {
      id: "stargate-platform",
      title: "Stargate Social Media Analytics Platform",
      subtitle: "End-to-end data pipeline for pharmaceutical social intelligence",
      description: "Engineered a comprehensive data pipeline integrating Brandwatch API into AWS S3, enabling daily monitoring across 8 therapeutic areas. Extended monitoring capabilities from a single source (Twitter) to 8 diverse social media platforms including Instagram, Reddit, and YouTube.",
      image: stargateImage,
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

  return <ProjectShowcase projects={projects} />
}
import ExperienceTimeline from '../ExperienceTimeline'

export default function ExperienceTimelineExample() {
  const experiences = [
    {
      id: "sanofi-data-scientist",
      title: "Data Scientist - Apprenticeship",
      company: "SANOFI",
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

  return <ExperienceTimeline experiences={experiences} />
}
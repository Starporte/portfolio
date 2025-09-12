import Education from '../Education'

export default function EducationExample() {
  const education = [
    {
      id: "aivancity-msc",
      degree: "MSc AI for Business",
      institution: "Aivancity",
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

  return <Education education={education} />
}
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, TrendingUp, Users, Target } from "lucide-react"
import { motion } from "framer-motion"

interface Achievement {
  title: string
  description: string
  impact?: string
  metrics?: string
}

interface Experience {
  id: string
  title: string
  company: string
  companyLogo?: string
  location: string
  period: string
  duration: string
  current?: boolean
  achievements: Achievement[]
  technologies: string[]
}

interface ExperienceTimelineProps {
  experiences: Experience[]
}

export default function ExperienceTimeline({ experiences }: ExperienceTimelineProps) {
  return (
    <section className="py-24 bg-muted/20" data-testid="section-experience">
      <div className="container mx-auto px-4">
        <motion.div 
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4" data-testid="text-experience-title">
              Professional Experience
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Building innovative data science solutions in the pharmaceutical industry
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border hidden md:block" />
            
            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <motion.div
                  key={exp.id}
                  className="relative"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-6 w-4 h-4 bg-primary rounded-full border-4 border-background hidden md:block z-10" />
                  
                  <Card className="md:ml-16 p-8 hover-elevate" data-testid={`card-experience-${exp.id}`}>
                    <div className="space-y-6">
                      {/* Header */}
                      <div className="space-y-3">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                          <h3 className="text-2xl font-semibold text-foreground" data-testid={`text-title-${exp.id}`}>
                            {exp.title}
                          </h3>
                          {exp.current && (
                            <Badge variant="default" data-testid="badge-current">
                              Current Position
                            </Badge>
                          )}
                        </div>
                        
                        <div className="flex flex-col sm:flex-row gap-4 text-muted-foreground">
                          <div className="flex items-center gap-3" data-testid={`text-company-${exp.id}`}>
                            {exp.companyLogo ? (
                              <img 
                                src={exp.companyLogo}
                                alt={`${exp.company} logo`}
                                className="w-10 h-10 object-contain"
                                data-testid={`logo-company-${exp.id}`}
                              />
                            ) : (
                              <Target className="w-4 h-4" />
                            )}
                            <span className="font-medium">{exp.company}</span>
                          </div>
                          <div className="flex items-center gap-2" data-testid={`text-location-${exp.id}`}>
                            <MapPin className="w-4 h-4" />
                            <span>{exp.location}</span>
                          </div>
                          <div className="flex items-center gap-2" data-testid={`text-period-${exp.id}`}>
                            <Calendar className="w-4 h-4" />
                            <span>{exp.period} • {exp.duration}</span>
                          </div>
                        </div>
                      </div>

                      {/* Technologies */}
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech, techIndex) => (
                          <Badge 
                            key={techIndex} 
                            variant="secondary" 
                            className="text-xs"
                            data-testid={`badge-tech-${exp.id}-${techIndex}`}
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>

                      {/* Achievements */}
                      <div className="space-y-4">
                        {exp.achievements.map((achievement, achIndex) => (
                          <div 
                            key={achIndex} 
                            className="border-l-4 border-primary pl-4 space-y-2"
                            data-testid={`achievement-${exp.id}-${achIndex}`}
                          >
                            <h4 className="font-semibold text-foreground">
                              {achievement.title}
                            </h4>
                            <p className="text-muted-foreground leading-relaxed">
                              {achievement.description}
                            </p>
                            {achievement.impact && (
                              <div className="flex items-center gap-2 text-sm text-primary font-medium">
                                <TrendingUp className="w-4 h-4" />
                                <span>{achievement.impact}</span>
                              </div>
                            )}
                            {achievement.metrics && (
                              <div className="flex items-center gap-2 text-sm text-chart-2 font-medium">
                                <Users className="w-4 h-4" />
                                <span>{achievement.metrics}</span>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, GraduationCap, Award } from "lucide-react"
import { motion } from "framer-motion"

interface EducationItem {
  id: string
  degree: string
  institution: string
  institutionLogo?: string
  location: string
  period: string
  status: 'completed' | 'current'
  specialization?: string
  highlights: string[]
  type: 'master' | 'engineering' | 'certification'
}

interface EducationProps {
  education: EducationItem[]
}

export default function Education({ education }: EducationProps) {
  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'master':
        return GraduationCap
      case 'engineering':
        return Award
      default:
        return GraduationCap
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'master':
        return 'bg-primary'
      case 'engineering':
        return 'bg-chart-2'
      default:
        return 'bg-chart-1'
    }
  }

  return (
    <section className="py-24" data-testid="section-education">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-foreground mb-4" data-testid="text-education-title">
            Education & Academic Background
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Strong foundation in engineering and AI with specialized focus on business applications
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-8">
          {education.map((item, index) => {
            const IconComponent = getTypeIcon(item.type)
            const colorClass = getTypeColor(item.type)
            
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card className="hover-elevate" data-testid={`card-education-${item.id}`}>
                  <CardHeader className="space-y-4">
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 ${colorClass} rounded-xl flex items-center justify-center shrink-0`}>
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                      
                      <div className="flex-1 space-y-2">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                          <CardTitle className="text-xl text-foreground" data-testid={`text-degree-${item.id}`}>
                            {item.degree}
                          </CardTitle>
                          <div className="flex gap-2">
                            {item.status === 'current' && (
                              <Badge variant="default" data-testid="badge-current-education">
                                Current
                              </Badge>
                            )}
                            <Badge 
                              variant="outline" 
                              className="capitalize"
                              data-testid={`badge-type-${item.id}`}
                            >
                              {item.type}
                            </Badge>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-3" data-testid={`text-institution-${item.id}`}>
                          {item.institutionLogo && (
                            <img 
                              src={item.institutionLogo}
                              alt={`${item.institution} logo`}
                              className="w-10 h-10 object-contain"
                              data-testid={`logo-institution-${item.id}`}
                            />
                          )}
                          <div className="text-lg font-medium text-primary">
                            {item.institution}
                          </div>
                        </div>
                        
                        {item.specialization && (
                          <div className="text-muted-foreground" data-testid={`text-specialization-${item.id}`}>
                            {item.specialization}
                          </div>
                        )}
                        
                        <div className="flex flex-col sm:flex-row gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-2" data-testid={`text-period-${item.id}`}>
                            <Calendar className="w-4 h-4" />
                            <span>{item.period}</span>
                          </div>
                          <div className="flex items-center gap-2" data-testid={`text-location-${item.id}`}>
                            <MapPin className="w-4 h-4" />
                            <span>{item.location}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    <div className="space-y-2">
                      <h4 className="font-semibold text-foreground">Key Highlights</h4>
                      <ul className="space-y-2">
                        {item.highlights.map((highlight, highlightIndex) => (
                          <li 
                            key={highlightIndex} 
                            className="flex items-start gap-2 text-muted-foreground"
                            data-testid={`highlight-${item.id}-${highlightIndex}`}
                          >
                            <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 shrink-0" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
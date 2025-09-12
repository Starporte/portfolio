import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { motion } from "framer-motion"
import { Brain, Cloud, Code, Database, TrendingUp, Users } from "lucide-react"

interface Skill {
  name: string
  level: number
  category: string
}

interface SkillCategory {
  id: string
  title: string
  icon: React.ComponentType<any>
  color: string
  skills: Skill[]
}

interface Certification {
  name: string
  issuer: string
  date: string
  score?: string
}

interface SkillsVisualizationProps {
  skillCategories: SkillCategory[]
  certifications: Certification[]
  languages: Array<{ name: string; level: string; score?: string }>
}

export default function SkillsVisualization({ 
  skillCategories, 
  certifications, 
  languages 
}: SkillsVisualizationProps) {
  return (
    <section className="py-24 bg-muted/20" data-testid="section-skills">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-foreground mb-4" data-testid="text-skills-title">
            Technical Expertise
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive skill set in data science, cloud technologies, and emerging AI applications
          </p>
        </motion.div>

        <div className="max-w-7xl mx-auto space-y-8">
          {/* Technical Skills */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category, index) => {
              const IconComponent = category.icon
              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="h-full hover-elevate" data-testid={`card-skill-category-${category.id}`}>
                    <CardHeader className="pb-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 ${category.color} rounded-lg flex items-center justify-center`}>
                          <IconComponent className="w-5 h-5 text-white" />
                        </div>
                        <CardTitle className="text-lg" data-testid={`text-category-title-${category.id}`}>
                          {category.title}
                        </CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {category.skills.map((skill, skillIndex) => (
                        <div key={skillIndex} className="space-y-2" data-testid={`skill-${category.id}-${skillIndex}`}>
                          <div className="flex justify-between items-center">
                            <span className="text-sm font-medium text-foreground">
                              {skill.name}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              {skill.level}%
                            </span>
                          </div>
                          <Progress 
                            value={skill.level} 
                            className="h-2"
                            data-testid={`progress-${category.id}-${skillIndex}`}
                          />
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>

          {/* Languages & Certifications */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Languages */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="hover-elevate" data-testid="card-languages">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <Users className="w-5 h-5 text-primary" />
                    Languages
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {languages.map((lang, index) => (
                    <div 
                      key={index} 
                      className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                      data-testid={`language-${index}`}
                    >
                      <div>
                        <div className="font-medium text-foreground">{lang.name}</div>
                        <div className="text-sm text-muted-foreground">{lang.level}</div>
                      </div>
                      {lang.score && (
                        <Badge variant="outline" data-testid={`language-score-${index}`}>
                          {lang.score}
                        </Badge>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>

            {/* Certifications */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="hover-elevate" data-testid="card-certifications">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <TrendingUp className="w-5 h-5 text-primary" />
                    Certifications
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {certifications.map((cert, index) => (
                    <div 
                      key={index} 
                      className="p-3 bg-muted/50 rounded-lg space-y-2"
                      data-testid={`certification-${index}`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="font-medium text-foreground">{cert.name}</div>
                          <div className="text-sm text-muted-foreground">{cert.issuer}</div>
                        </div>
                        {cert.score && (
                          <Badge variant="default" data-testid={`cert-score-${index}`}>
                            {cert.score}
                          </Badge>
                        )}
                      </div>
                      <div className="text-xs text-muted-foreground">{cert.date}</div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, TrendingUp, Users, Zap, Target, ChevronLeft, ChevronRight } from "lucide-react"
import { motion } from "framer-motion"
import { useState } from "react"

interface ProjectMetric {
  label: string
  value: string
  icon: React.ComponentType<any>
  color: string
}

interface Project {
  id: string
  title: string
  subtitle: string
  description: string
  image: string
  images?: string[]
  technologies: string[]
  metrics: ProjectMetric[]
  achievements: string[]
  status: 'completed' | 'in-progress' | 'planned'
  featured?: boolean
}

interface ProjectShowcaseProps {
  projects: Project[]
}

export default function ProjectShowcase({ projects }: ProjectShowcaseProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState<{[key: string]: number}>({})
  
  const handleViewProject = (project: Project) => {
    console.log(`View project: ${project.title}`)
    // Redirect based on project type
    if (project.id === 'pv-algorithm') {
      // Pharmacovigilance project - redirect to research article
      window.open('https://pmc.ncbi.nlm.nih.gov/articles/PMC11074401/#sec19', '_blank')
    } else {
      // Stargate platform - redirect to BERT-Said GitHub repository
      window.open('https://github.com/Starporte/BERT-Said', '_blank')
    }
  }
  
  const nextImage = (projectId: string, totalImages: number) => {
    setCurrentImageIndex(prev => ({
      ...prev,
      [projectId]: ((prev[projectId] || 0) + 1) % totalImages
    }))
  }
  
  const prevImage = (projectId: string, totalImages: number) => {
    setCurrentImageIndex(prev => ({
      ...prev,
      [projectId]: ((prev[projectId] || 0) - 1 + totalImages) % totalImages
    }))
  }

  return (
    <section className="py-24" data-testid="section-projects">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-foreground mb-4" data-testid="text-projects-title">
            Featured Projects
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Innovative data science solutions that drive business impact and technological advancement
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={project.featured ? "lg:col-span-2" : ""}
            >
              <Card 
                className={`h-full hover-elevate group ${project.featured ? 'border-primary/20' : ''}`}
                data-testid={`card-project-${project.id}`}
              >
                <CardHeader className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2 flex-1">
                      <div className="flex items-center gap-3">
                        <CardTitle className="text-2xl text-foreground" data-testid={`text-project-title-${project.id}`}>
                          {project.title}
                        </CardTitle>
                        {project.featured && (
                          <Badge variant="default" className="shrink-0" data-testid="badge-featured">
                            Featured
                          </Badge>
                        )}
                        <Badge 
                          variant={project.status === 'completed' ? 'secondary' : project.status === 'in-progress' ? 'default' : 'outline'}
                          className="shrink-0"
                          data-testid={`badge-status-${project.id}`}
                        >
                          {project.status === 'in-progress' ? 'In Progress' : 
                           project.status === 'completed' ? 'Completed' : 'Planned'}
                        </Badge>
                      </div>
                      <p className="text-lg text-primary font-medium" data-testid={`text-project-subtitle-${project.id}`}>
                        {project.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Project Image(s) */}
                  <div className="relative overflow-hidden rounded-lg bg-muted">
                    {project.images && project.images.length > 1 ? (
                      <>
                        <img 
                          src={project.images[currentImageIndex[project.id] || 0]}
                          alt={`${project.title} - Screenshot ${(currentImageIndex[project.id] || 0) + 1}`}
                          className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                          data-testid={`img-project-${project.id}`}
                        />
                        
                        {/* Image Navigation */}
                        <div className="absolute inset-0 flex items-center justify-between p-2 opacity-0 hover:opacity-100 transition-opacity">
                          <Button
                            size="icon"
                            variant="secondary"
                            onClick={() => prevImage(project.id, project.images!.length)}
                            className="h-8 w-8 bg-background/80 hover:bg-background/90"
                            data-testid={`button-prev-image-${project.id}`}
                          >
                            <ChevronLeft className="h-4 w-4" />
                          </Button>
                          <Button
                            size="icon"
                            variant="secondary"
                            onClick={() => nextImage(project.id, project.images!.length)}
                            className="h-8 w-8 bg-background/80 hover:bg-background/90"
                            data-testid={`button-next-image-${project.id}`}
                          >
                            <ChevronRight className="h-4 w-4" />
                          </Button>
                        </div>
                        
                        {/* Image Indicators */}
                        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-1">
                          {project.images.map((_, index) => (
                            <div
                              key={index}
                              className={`w-2 h-2 rounded-full transition-colors ${
                                index === (currentImageIndex[project.id] || 0) 
                                  ? 'bg-primary' 
                                  : 'bg-background/60'
                              }`}
                              data-testid={`indicator-${project.id}-${index}`}
                            />
                          ))}
                        </div>
                      </>
                    ) : (
                      <img 
                        src={project.image}
                        alt={`${project.title} - Project Screenshot`}
                        className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                        data-testid={`img-project-${project.id}`}
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent pointer-events-none" />
                  </div>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge 
                        key={techIndex} 
                        variant="outline" 
                        className="text-xs"
                        data-testid={`badge-tech-${project.id}-${techIndex}`}
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  {/* Description */}
                  <p className="text-muted-foreground leading-relaxed" data-testid={`text-project-description-${project.id}`}>
                    {project.description}
                  </p>

                  {/* Metrics */}
                  <div className="grid grid-cols-2 gap-4">
                    {project.metrics.map((metric, metricIndex) => {
                      const IconComponent = metric.icon
                      return (
                        <div 
                          key={metricIndex} 
                          className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg"
                          data-testid={`metric-${project.id}-${metricIndex}`}
                        >
                          <div className={`w-8 h-8 rounded-full ${metric.color} flex items-center justify-center`}>
                            <IconComponent className="w-4 h-4 text-white" />
                          </div>
                          <div>
                            <div className="text-sm font-medium text-foreground">
                              {metric.value}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {metric.label}
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>

                  {/* Key Achievements */}
                  <div className="space-y-2">
                    <h4 className="font-semibold text-foreground">Key Achievements</h4>
                    <ul className="space-y-2">
                      {project.achievements.map((achievement, achIndex) => (
                        <li 
                          key={achIndex} 
                          className="flex items-start gap-2 text-sm text-muted-foreground"
                          data-testid={`achievement-${project.id}-${achIndex}`}
                        >
                          <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 shrink-0" />
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Button */}
                  <Button 
                    variant="outline" 
                    className="w-full gap-2" 
                    onClick={() => handleViewProject(project)}
                    data-testid={`button-view-project-${project.id}`}
                  >
                    <ExternalLink className="w-4 h-4" />
                    View Project Details
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Mail, Phone, MapPin, Linkedin, Download, Github } from "lucide-react"
import { motion } from "framer-motion"
import professionalHeadshot from '@assets/photo_identité_1757783787422.jpg'
import heroBackground from '@assets/generated_images/Hero_background_pattern_a1db19d0.png'
import cvPdf from '@assets/Data Scientist_1757785685980.pdf'

interface HeroProps {
  name: string
  title: string
  subtitle: string
  email: string
  phone: string
  location: string
  linkedinUrl: string
  githubUrl: string
  summary: string
}

export default function Hero({
  name,
  title,
  subtitle,
  email,
  phone,
  location,
  linkedinUrl,
  githubUrl,
  summary
}: HeroProps) {
  const handleDownloadCV = () => {
    console.log('Download CV triggered')
    // Download the actual PDF CV
    const link = document.createElement('a')
    link.href = cvPdf
    link.download = 'Christian_Said_CV.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleContact = () => {
    console.log('Contact triggered')
    window.location.href = `mailto:${email}`
  }

  return (
    <section 
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(135deg, hsl(var(--background)) 0%, hsl(var(--background)) 40%, hsl(var(--primary) / 0.1) 100%), url(${heroBackground})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundBlendMode: 'overlay'
      }}
    >
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-primary/5" />
      
      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <motion.div 
            className="space-y-8 text-center lg:text-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                <Badge variant="secondary" className="text-sm font-medium mb-4" data-testid="badge-availability">
                  Available for opportunities - November 2025
                </Badge>
              </motion.div>
              
              <motion.h1 
                className="text-5xl lg:text-6xl font-bold text-foreground"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                data-testid="text-name"
              >
                {name}
              </motion.h1>
              
              <motion.h2 
                className="text-2xl lg:text-3xl font-semibold text-primary"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                data-testid="text-title"
              >
                {title}
              </motion.h2>
              
              <motion.h3 
                className="text-xl text-muted-foreground"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                data-testid="text-subtitle"
              >
                {subtitle}
              </motion.h3>
            </div>

            <motion.p 
              className="text-lg text-muted-foreground leading-relaxed max-w-2xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              data-testid="text-summary"
            >
              {summary}
            </motion.p>

            {/* Contact Info */}
            <motion.div 
              className="flex flex-wrap gap-4 justify-center lg:justify-start text-sm text-muted-foreground"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              <div className="flex items-center gap-2" data-testid="contact-email">
                <Mail className="w-4 h-4" />
                <span>{email}</span>
              </div>
              <div className="flex items-center gap-2" data-testid="contact-phone">
                <Phone className="w-4 h-4" />
                <span>{phone}</span>
              </div>
              <div className="flex items-center gap-2" data-testid="contact-location">
                <MapPin className="w-4 h-4" />
                <span>{location}</span>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              <Button 
                size="lg" 
                onClick={() => window.open('https://github.com/Starporte/BERT-Said/tree/main', '_blank')}
                data-testid="button-github"
                className="gap-2"
              >
                <Github className="w-4 h-4" />
                GitHub
              </Button>

              <Button 
                size="lg" 
                onClick={handleContact}
                data-testid="button-contact"
                className="gap-2"
              >
                <Mail className="w-4 h-4" />
                Get In Touch
              </Button>
              
              <Button 
                size="lg" 
                variant="outline" 
                onClick={handleDownloadCV}
                data-testid="button-download-cv"
                className="gap-2"
              >
                <Download className="w-4 h-4" />
                Download CV
              </Button>
              
              <Button 
                size="lg" 
                variant="ghost" 
                onClick={() => window.open(linkedinUrl, '_blank')}
                data-testid="button-linkedin"
                className="gap-2"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </Button>
            </motion.div>
          </motion.div>

          {/* Professional Photo */}
          <motion.div 
            className="flex justify-center lg:justify-end"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative">
              <motion.div
                className="relative w-80 h-80 rounded-2xl overflow-hidden shadow-2xl"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <img 
                  src={professionalHeadshot}
                  alt={`${name} - Professional Headshot`}
                  className="w-full h-full object-cover"
                  data-testid="img-headshot"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
              </motion.div>
              
              {/* Floating accent */}
              <motion.div 
                className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary/20 rounded-2xl blur-xl"
                animate={{ 
                  scale: [1, 1.1, 1],
                  opacity: [0.3, 0.5, 0.3]
                }}
                transition={{ 
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
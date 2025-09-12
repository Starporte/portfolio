import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Mail, Phone, MapPin, Linkedin, Github, ExternalLink } from "lucide-react"
import { motion } from "framer-motion"

interface FooterProps {
  contactInfo: {
    email: string
    phone: string
    location: string
    linkedinUrl: string
    githubUrl?: string
  }
}

export default function Footer({ contactInfo }: FooterProps) {
  const currentYear = new Date().getFullYear()

  const handleContactMethod = (method: string, value: string) => {
    console.log(`Contact via ${method}: ${value}`)
    
    switch (method) {
      case 'email':
        window.location.href = `mailto:${value}`
        break
      case 'phone':
        window.location.href = `tel:${value}`
        break
      case 'linkedin':
        window.open(value, '_blank')
        break
      case 'github':
        window.open(value, '_blank')
        break
    }
  }

  const quickLinks = [
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Education', href: '#education' }
  ]

  return (
    <footer className="bg-muted/30 border-t border-border" data-testid="footer-main">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          {/* Main Footer Content */}
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* About Section */}
            <motion.div 
              className="space-y-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-lg font-semibold text-foreground" data-testid="text-footer-about-title">
                Christian Said
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Data Scientist passionate about leveraging AI and machine learning to solve complex pharmaceutical challenges. 
                Specialized in NLP, social media analytics, and automated business intelligence solutions.
              </p>
              <div className="text-sm text-muted-foreground">
                Available for opportunities starting November 2025
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div 
              className="space-y-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h3 className="text-lg font-semibold text-foreground" data-testid="text-footer-links-title">
                Quick Links
              </h3>
              <nav className="space-y-2">
                {quickLinks.map((link, index) => (
                  <Button
                    key={index}
                    variant="ghost"
                    className="justify-start h-auto p-0 text-muted-foreground hover:text-foreground"
                    onClick={() => {
                      console.log(`Navigate to ${link.href}`)
                      const element = document.querySelector(link.href)
                      element?.scrollIntoView({ behavior: 'smooth' })
                    }}
                    data-testid={`footer-link-${link.label.toLowerCase()}`}
                  >
                    {link.label}
                  </Button>
                ))}
              </nav>
            </motion.div>

            {/* Contact Information */}
            <motion.div 
              className="space-y-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="text-lg font-semibold text-foreground" data-testid="text-footer-contact-title">
                Get In Touch
              </h3>
              <div className="space-y-3">
                <Button
                  variant="ghost"
                  className="justify-start h-auto p-0 text-muted-foreground hover:text-foreground gap-3"
                  onClick={() => handleContactMethod('email', contactInfo.email)}
                  data-testid="footer-contact-email"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  <span className="text-sm">{contactInfo.email}</span>
                </Button>
                
                <Button
                  variant="ghost"
                  className="justify-start h-auto p-0 text-muted-foreground hover:text-foreground gap-3"
                  onClick={() => handleContactMethod('phone', contactInfo.phone)}
                  data-testid="footer-contact-phone"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span className="text-sm">{contactInfo.phone}</span>
                </Button>
                
                <div className="flex items-center gap-3 text-sm text-muted-foreground" data-testid="footer-contact-location">
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span>{contactInfo.location}</span>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex gap-2 pt-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2"
                  onClick={() => handleContactMethod('linkedin', contactInfo.linkedinUrl)}
                  data-testid="footer-social-linkedin"
                >
                  <Linkedin className="w-4 h-4" />
                  <span className="hidden sm:inline">LinkedIn</span>
                </Button>
                
                {contactInfo.githubUrl && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-2"
                    onClick={() => handleContactMethod('github', contactInfo.githubUrl!)}
                    data-testid="footer-social-github"
                  >
                    <Github className="w-4 h-4" />
                    <span className="hidden sm:inline">GitHub</span>
                  </Button>
                )}
              </div>
            </motion.div>
          </div>

          <Separator className="my-8" />

          {/* Footer Bottom */}
          <motion.div 
            className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div data-testid="text-footer-copyright">
              © {currentYear} Christian Said. All rights reserved.
            </div>
            
            <div className="flex items-center gap-4">
              <span>Data Scientist & AI Engineer</span>
              <div className="w-2 h-2 bg-primary rounded-full" />
              <span>Available November 2025</span>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  )
}
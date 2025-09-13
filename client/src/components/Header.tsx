import { Button } from "@/components/ui/button"
import { Moon, Sun, Menu, Download, Mail, Github, Linkedin } from "lucide-react"
import { motion } from "framer-motion"
import { useState, useEffect } from "react"

interface HeaderProps {
  onContactClick?: () => void
  onDownloadCV?: () => void
  githubUrl?: string
  linkedinUrl?: string
}

export default function Header({ onContactClick, onDownloadCV, githubUrl, linkedinUrl }: HeaderProps) {
  const [isDark, setIsDark] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    // Check for saved theme preference or default to light
    const savedTheme = localStorage.getItem('theme')
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setIsDark(true)
      document.documentElement.classList.add('dark')
    }
  }, [])

  const toggleTheme = () => {
    const newTheme = !isDark
    setIsDark(newTheme)
    
    if (newTheme) {
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
    
    console.log(`Theme switched to: ${newTheme ? 'dark' : 'light'}`)
  }

  const scrollToSection = (sectionId: string) => {
    console.log(`Scrolling to section: ${sectionId}`)
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  const handleContact = () => {
    console.log('Contact clicked from header')
    onContactClick?.()
  }

  const handleDownload = () => {
    console.log('Download CV clicked from header')
    onDownloadCV?.()
  }

  const navItems = [
    { label: 'About', id: 'about' },
    { label: 'Experience', id: 'experience' },
    { label: 'Projects', id: 'projects' },
    { label: 'Skills', id: 'skills' },
    { label: 'Education', id: 'education' }
  ]

  return (
    <motion.header 
      className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      data-testid="header-main"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo/Name */}
          <motion.div 
            className="font-bold text-xl text-foreground cursor-pointer"
            whileHover={{ scale: 1.05 }}
            onClick={() => scrollToSection('hero')}
            data-testid="logo-name"
          >
            Christian Said
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <Button
                key={item.id}
                variant="ghost"
                onClick={() => scrollToSection(item.id)}
                className="text-muted-foreground hover:text-foreground transition-colors"
                data-testid={`nav-${item.id}`}
              >
                {item.label}
              </Button>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            {/* Desktop CTA Buttons */}
            <div className="hidden sm:flex items-center gap-2">
              {githubUrl && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => window.open(githubUrl, '_blank')}
                  className="gap-2"
                  data-testid="button-header-github"
                >
                  <Github className="w-4 h-4" />
                  <span className="hidden md:inline">GitHub</span>
                </Button>
              )}
              
              {linkedinUrl && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => window.open(linkedinUrl, '_blank')}
                  className="gap-2"
                  data-testid="button-header-linkedin"
                >
                  <Linkedin className="w-4 h-4" />
                  <span className="hidden md:inline">LinkedIn</span>
                </Button>
              )}
              
              <Button
                variant="ghost"
                size="sm"
                onClick={handleDownload}
                className="gap-2"
                data-testid="button-header-download"
              >
                <Download className="w-4 h-4" />
                <span className="hidden md:inline">CV</span>
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={handleContact}
                className="gap-2"
                data-testid="button-header-contact"
              >
                <Mail className="w-4 h-4" />
                <span className="hidden md:inline">Contact</span>
              </Button>
            </div>

            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="shrink-0"
              data-testid="button-theme-toggle"
            >
              {isDark ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </Button>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden"
              data-testid="button-mobile-menu"
            >
              <Menu className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <motion.div
            className="lg:hidden py-4 border-t border-border"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            data-testid="mobile-menu"
          >
            <nav className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <Button
                  key={item.id}
                  variant="ghost"
                  onClick={() => scrollToSection(item.id)}
                  className="justify-start text-muted-foreground hover:text-foreground"
                  data-testid={`mobile-nav-${item.id}`}
                >
                  {item.label}
                </Button>
              ))}
              
              {/* Mobile CTA Buttons */}
              <div className="flex gap-2 pt-2 border-t border-border">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleDownload}
                  className="gap-2 flex-1"
                  data-testid="button-mobile-download"
                >
                  <Download className="w-4 h-4" />
                  Download CV
                </Button>
                
                <Button
                  variant="default"
                  size="sm"
                  onClick={handleContact}
                  className="gap-2 flex-1"
                  data-testid="button-mobile-contact"
                >
                  <Mail className="w-4 h-4" />
                  Contact
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </div>
    </motion.header>
  )
}
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Heart, Users, ExternalLink, Smile } from "lucide-react"
import { motion } from "framer-motion"

export default function PersonalSection() {
  return (
    <section className="py-24 bg-muted/20" data-testid="section-personal">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-foreground mb-4" data-testid="text-personal-title">
            Who I Am
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Beyond the technical expertise, discover the person behind the data
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="hover-elevate" data-testid="card-personal">
              <CardHeader className="text-center space-y-4">
                <div className="flex justify-center">
                  <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
                    <Heart className="w-8 h-8 text-primary" />
                  </div>
                </div>
                <CardTitle className="text-2xl text-foreground">
                  Passionate About People & Purpose
                </CardTitle>
              </CardHeader>
              
              <CardContent className="space-y-8">
                {/* Personality Section */}
                <div className="space-y-4">
                  <div className="flex items-center justify-center gap-3">
                    <Users className="w-5 h-5 text-primary" />
                    <h3 className="text-xl font-semibold text-foreground">ENFP Campaigner</h3>
                  </div>
                  <p className="text-center text-muted-foreground leading-relaxed">
                    I'm an ENFP - an enthusiastic, creative, and sociable free spirit who can always find a reason to smile. 
                    As a Campaigner, I truly love connecting with people and exchanging ideas. 
                    There's nothing more energizing to me than engaging conversations and building meaningful relationships 
                    with colleagues, clients, and collaborators from all walks of life.
                  </p>
                  
                  <div className="flex flex-col items-center gap-4">
                    <div className="flex flex-wrap justify-center gap-2">
                      <Badge variant="secondary" className="text-sm px-3 py-1">
                        Extraverted
                      </Badge>
                      <Badge variant="secondary" className="text-sm px-3 py-1">
                        Intuitive
                      </Badge>
                      <Badge variant="secondary" className="text-sm px-3 py-1">
                        Feeling
                      </Badge>
                      <Badge variant="secondary" className="text-sm px-3 py-1">
                        Prospecting
                      </Badge>
                    </div>
                    <Badge variant="default" className="text-sm px-4 py-2 font-semibold">
                      ENFP - The Campaigner
                    </Badge>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => window.open('https://www.16personalities.com/enfp-personality', '_blank')}
                      className="gap-2"
                      data-testid="button-personality-test"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Learn About ENFP Personality
                    </Button>
                  </div>
                </div>

                <div className="w-full h-px bg-border" />

                {/* Purpose Section */}
                <div className="space-y-4">
                  <div className="flex items-center justify-center gap-3">
                    <Heart className="w-5 h-5 text-primary" />
                    <h3 className="text-xl font-semibold text-foreground">Greater Purpose</h3>
                  </div>
                  <p className="text-center text-muted-foreground leading-relaxed">
                    My dream is to one day work for a greater cause — to wake up every morning knowing that 
                    my work contributes to helping humankind. Whether it's through advancing medical research, 
                    improving healthcare outcomes, or solving problems that make people's lives better, 
                    I'm driven by the desire to make a meaningful impact.
                  </p>
                </div>

                <div className="w-full h-px bg-border" />

                {/* Philosophy Section */}
                <div className="space-y-4">
                  <div className="flex items-center justify-center gap-3">
                    <Smile className="w-5 h-5 text-primary" />
                    <h3 className="text-xl font-semibold text-foreground">Life Philosophy</h3>
                  </div>
                  <p className="text-center text-muted-foreground leading-relaxed">
                    I believe that one secret to happiness is choosing to be happy every day. 
                    This positive mindset not only enriches my personal life but also brings energy 
                    and optimism to every project and team I'm part of.
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
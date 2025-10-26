import { Zap, Brain, BookOpen } from "lucide-react"

export default function MissionSection() {
  const missions = [
    {
      icon: Zap,
      title: "Premium Gadgets",
      description: "Curated selection of the latest tech gadgets and electronics",
    },
    {
      icon: Brain,
      title: "AI Support",
      description: "Instant AI-powered assistance for all your tech questions",
    },
    {
      icon: BookOpen,
      title: "Tech Academy",
      description: "Learn coding, AI, and tech repair from industry experts",
    },
  ]

  return (
    <section className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Our Mission</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            We're committed to making cutting-edge technology accessible to everyone through quality products, expert
            education, and intelligent support.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {missions.map((mission, index) => {
            const Icon = mission.icon
            return (
              <div
                key={index}
                className="p-8 bg-card border border-border rounded-xl hover:border-primary/50 transition-all neon-glow-hover group"
              >
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-colors">
                  <Icon className="text-primary" size={24} />
                </div>
                <h3 className="text-xl font-semibold mb-2">{mission.title}</h3>
                <p className="text-foreground/70">{mission.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

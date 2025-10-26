import Link from "next/link"
import { BookOpen, Code, Cpu, Wrench } from "lucide-react"

const courses = [
  {
    icon: Code,
    title: "Web Development",
    description: "Learn HTML, CSS, JavaScript, and React",
    video: "/web-development-class.png",
  },
  {
    icon: Cpu,
    title: "AI Basics",
    description: "Introduction to machine learning and AI",
    video: "/ai-machine-learning-students.jpg",
  },
  {
    icon: BookOpen,
    title: "Computer Science",
    description: "Fundamentals of CS and algorithms",
    video: "/computer-science-classroom.png",
  },
  {
    icon: Wrench,
    title: "Gadget Repair",
    description: "How to repair and maintain devices",
    video: "/tech-repair-workshop.jpg",
  },
]

export default function AcademyPreview() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 bg-primary/10 border border-primary/30 rounded-full text-sm font-medium text-primary">
              Learn & Grow
            </span>
          </div>
          <h2 className="text-4xl font-bold mb-4 text-foreground">KrespoTechs Academy</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Master the latest tech skills with our comprehensive online courses and tutorials
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {courses.map((course, index) => {
            const Icon = course.icon
            return (
              <div
                key={index}
                className="bg-white border border-border rounded-xl overflow-hidden hover:border-primary/50 transition-all shadow-card shadow-card-hover group"
              >
                <div className="relative h-32 bg-muted overflow-hidden">
                  <img
                    src={course.video || "/placeholder.svg"}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                      <div className="w-0 h-0 border-l-6 border-l-transparent border-r-0 border-t-4 border-t-transparent border-b-4 border-b-transparent ml-1" />
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center mb-3 group-hover:bg-primary/30 transition-colors">
                    <Icon className="text-primary" size={20} />
                  </div>
                  <h3 className="font-semibold mb-2 text-foreground">{course.title}</h3>
                  <p className="text-sm text-foreground/70">{course.description}</p>
                </div>
              </div>
            )
          })}
        </div>

        <div className="text-center">
          <Link
            href="/lessons"
            className="inline-block px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all"
          >
            Explore Academy
          </Link>
        </div>
      </div>
    </section>
  )
}

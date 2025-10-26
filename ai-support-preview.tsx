import Link from "next/link"
import { MessageCircle, Zap } from "lucide-react"

export default function AiSupportPreview() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block mb-4">
              <span className="px-4 py-2 bg-primary/10 border border-primary/30 rounded-full text-sm font-medium text-primary">
                AI-Powered Support
              </span>
            </div>
            <h2 className="text-4xl font-bold mb-4">Get Instant Tech Support</h2>
            <p className="text-lg text-foreground/70 mb-6">
              Our AI assistant is available 24/7 to help with troubleshooting, product recommendations, and tech advice.
              No waiting, no hassle.
            </p>
            <ul className="space-y-3 mb-8">
              <li className="flex gap-3 items-start">
                <Zap className="text-primary mt-1 flex-shrink-0" size={20} />
                <span>Instant responses to your tech questions</span>
              </li>
              <li className="flex gap-3 items-start">
                <Zap className="text-primary mt-1 flex-shrink-0" size={20} />
                <span>Product recommendations based on your needs</span>
              </li>
              <li className="flex gap-3 items-start">
                <Zap className="text-primary mt-1 flex-shrink-0" size={20} />
                <span>Troubleshooting guides for common issues</span>
              </li>
            </ul>
            <Link
              href="/ai-support"
              className="inline-block px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all"
            >
              Chat with AI Now
            </Link>
          </div>
          <div className="relative">
            <div className="bg-card border border-border rounded-xl p-6 neon-glow">
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <MessageCircle size={16} className="text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">How do I fix my laptop?</p>
                    <p className="text-xs text-foreground/50 mt-1">You</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <Zap size={16} className="text-primary-foreground" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm">
                      I'd be happy to help! Can you tell me what symptoms your laptop is showing?
                    </p>
                    <p className="text-xs text-foreground/50 mt-1">KrespoTechs AI</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <MessageCircle size={16} className="text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">It won't turn on</p>
                    <p className="text-xs text-foreground/50 mt-1">You</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

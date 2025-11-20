import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Phone, Calendar, TrendingUp } from "lucide-react";
import { Footer } from "@/components/footer";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-blue-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-black/50 backdrop-blur-xl">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-xl">
            <img src="/icon.png" alt="AI Employee Logo" className="w-8 h-8 rounded-lg" />
            <span>Employee</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm text-zinc-400">
            <Link href="#features" className="hover:text-white transition-colors">Features</Link>
            <Link href="#demo" className="hover:text-white transition-colors">Demo</Link>
            <Link href="#pricing" className="hover:text-white transition-colors">Pricing</Link>
          </div>
          <div className="flex gap-4">
            <Link href="/dashboard">
              <Button variant="ghost" className="text-zinc-400 hover:text-white hover:bg-white/10">
                Login
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button className="bg-white text-black hover:bg-zinc-200">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-48 md:pb-32 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] -z-10" />

        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-blue-400 mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                </span>
                Now with Google Calendar Sync
              </div>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60">
                Your AI Employee <br />
                <span className="text-blue-500">Never Sleeps.</span>
              </h1>
              <p className="text-xl text-zinc-400 mb-8 max-w-2xl mx-auto md:mx-0 leading-relaxed">
                Capture every lead, book every appointment, and answer every question 24/7.
                The AI receptionist that sounds human and works tirelessly.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Link href="/dashboard">
                  <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white h-12 px-8 text-lg w-full sm:w-auto">
                    Start Free Trial <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link href="/demo">
                  <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 h-12 px-8 text-lg w-full sm:w-auto">
                    Live Demo
                  </Button>
                </Link>
              </div>
              <div className="mt-8 flex items-center justify-center md:justify-start gap-4 text-sm text-zinc-500">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-8 h-8 rounded-full bg-zinc-800 border-2 border-black flex items-center justify-center text-xs">
                      User
                    </div>
                  ))}
                </div>
                <p>Trusted by 500+ businesses</p>
              </div>
            </div>

            {/* Hero Image */}
            <div className="flex-1 relative">
              <div className="relative z-10 rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-blue-500/20 bg-zinc-900/50 backdrop-blur-sm">
                {/* Placeholder for the generated dashboard image. 
                      In a real scenario, I would use the actual path. 
                      For now, I'll use the generated image path if I can, or a placeholder. 
                      I will use the generated image path. */}
                <img
                  src="/hero-dashboard.png"
                  alt="AI Dashboard Interface"
                  className="w-full h-auto object-cover"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-purple-500/30 rounded-full blur-[60px]" />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-500/30 rounded-full blur-[60px]" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-32 bg-zinc-950/50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Everything you need to scale</h2>
            <p className="text-zinc-400 text-lg">
              Replace your expensive call center with an intelligent AI that learns your business.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Link href="/demo" className="group">
              <div className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/50 transition-all hover:bg-white/10 h-full">
                <div className="w-14 h-14 bg-blue-500/20 rounded-xl flex items-center justify-center mb-6 text-blue-400 group-hover:scale-110 transition-transform">
                  <Phone className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold mb-3">Handles Calls & Texts</h3>
                <p className="text-zinc-400 leading-relaxed">
                  Instantly responds to missed calls and SMS inquiries with natural, human-like conversations.
                </p>
              </div>
            </Link>

            <Link href="/demo" className="group">
              <div className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500/50 transition-all hover:bg-white/10 h-full">
                <div className="w-14 h-14 bg-purple-500/20 rounded-xl flex items-center justify-center mb-6 text-purple-400 group-hover:scale-110 transition-transform">
                  <Calendar className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold mb-3">24/7 Booking Agent</h3>
                <p className="text-zinc-400 leading-relaxed">
                  Checks your calendar availability and books appointments directly into your schedule.
                </p>
              </div>
            </Link>

            <Link href="/demo" className="group">
              <div className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-green-500/50 transition-all hover:bg-white/10 h-full">
                <div className="w-14 h-14 bg-green-500/20 rounded-xl flex items-center justify-center mb-6 text-green-400 group-hover:scale-110 transition-transform">
                  <TrendingUp className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold mb-3">10x ROI</h3>
                <p className="text-zinc-400 leading-relaxed">
                  Capture 100% of leads. Never miss a potential customer because you were busy or sleeping.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

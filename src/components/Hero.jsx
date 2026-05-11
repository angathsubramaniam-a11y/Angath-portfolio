import { Github, Linkedin, Mail, ArrowDown } from 'lucide-react'

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-16 px-4"
    >
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-primary font-medium mb-4 tracking-wide">
          Hello, I'm
        </p>
        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          <span className="text-gradient">Angath Subramaniam S</span>
        </h1>
        <h2 className="text-xl md:text-2xl text-slate-400 mb-8">
          Frontend Developer & UI Enthusiast
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto mb-10 text-lg leading-relaxed">
          I build beautiful, responsive, and user-friendly web applications.
          Passionate about creating great user experiences with modern technologies.
        </p>

        <div className="flex justify-center gap-4 mb-12">
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-slate-800 hover:bg-primary hover:text-white transition-all duration-300"
          >
            <Github size={20} />
          </a>
          <a
            href="https://linkedin.com/in/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-slate-800 hover:bg-primary hover:text-white transition-all duration-300"
          >
            <Linkedin size={20} />
          </a>
          <a
            href="mailto:your.email@example.com"
            className="p-3 rounded-full bg-slate-800 hover:bg-primary hover:text-white transition-all duration-300"
          >
            <Mail size={20} />
          </a>
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a
            href="#projects"
            className="px-8 py-3 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-medium hover:opacity-90 transition-opacity"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="px-8 py-3 rounded-full border border-slate-600 text-slate-300 font-medium hover:border-primary hover:text-primary transition-colors"
          >
            Contact Me
          </a>
        </div>

        <div className="mt-20 animate-bounce">
          <a href="#about" className="text-slate-500 hover:text-primary transition-colors">
            <ArrowDown size={24} className="mx-auto" />
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
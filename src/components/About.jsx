import { Code, Palette, Zap } from 'lucide-react'

const features = [
  {
    icon: <Code size={28} />,
    title: 'Clean Code',
    description: 'Writing maintainable, well-structured code that scales.',
  },
  {
    icon: <Palette size={28} />,
    title: 'Modern Design',
    description: 'Creating beautiful interfaces with attention to detail.',
  },
  {
    icon: <Zap size={28} />,
    title: 'Fast Performance',
    description: 'Optimizing for speed and smooth user experiences.',
  },
]

function About() {
  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-slate-300 text-lg leading-relaxed">
              I'm a passionate frontend developer with a love for creating 
              intuitive and dynamic user experiences. I started my journey 
              with HTML, CSS, and JavaScript, and have since expanded my 
              skills to include modern frameworks like React.
            </p>
            <p className="text-slate-300 text-lg leading-relaxed">
              When I'm not coding, you can find me exploring new design trends, 
              contributing to open-source projects, or learning about the latest 
              web technologies.
            </p>
            <div className="flex gap-8 pt-4">
              <div>
                <p className="text-3xl font-bold text-gradient">2+</p>
                <p className="text-slate-400 text-sm">Years Experience</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-gradient">20+</p>
                <p className="text-slate-400 text-sm">Projects Completed</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-gradient">10+</p>
                <p className="text-slate-400 text-sm">Happy Clients</p>
              </div>
            </div>
          </div>

          <div className="grid gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="p-6 rounded-2xl bg-slate-800/50 border border-slate-700 hover:border-primary/50 transition-all duration-300 group"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-slate-400">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
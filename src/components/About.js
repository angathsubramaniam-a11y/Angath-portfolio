import React from 'react';
import profileImg from'../assets/angath.jpeg'
const About = () => {
  return (
    <section id="about" className="py-20 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* Profile Image Placeholder */}
          <div className="flex justify-center">
            <div className="w-64 h-64 rounded-2xl bg-gradient-to-br from-primary to-accent p-1">
              <div className="w-full h-full rounded-2xl bg-slate-800 flex items-center justify-center">
                <svg className="w-24 h-24 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
            </div>
          </div>

          {/* About Text */}
          <div className="space-y-4">
            <p className="text-slate-300 leading-relaxed">
              I'm a passionate frontend developer who loves turning ideas into reality through code.
              I started my journey with HTML, CSS, and JavaScript, and now I work with React and modern frameworks.
            </p>
            <p className="text-slate-300 leading-relaxed">
              I enjoy solving problems, learning new technologies, and building projects that make a difference.
              When I'm not coding, you can find me exploring design trends or contributing to open-source projects.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-4">
              <center><div className="glass rounded-lg p-4 text-center">
                <h3 className="text-2xl font-bold text-primary">1+</h3>
                <p className="text-slate-400 text-sm">Years Experience</p>
              </div>
             </center>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

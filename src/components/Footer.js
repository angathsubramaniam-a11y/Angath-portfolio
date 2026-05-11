import React from 'react';

const Footer = () => {
  return (
    <footer className="py-8 px-4 sm:px-6 border-t border-slate-800">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-slate-400 text-sm">
          © {new Date().getFullYear()} Your Name. All rights reserved.
        </p>
        <p className="text-slate-500 text-sm">
          Built with <span className="text-primary">React</span> & <span className="text-accent">Tailwind CSS</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;

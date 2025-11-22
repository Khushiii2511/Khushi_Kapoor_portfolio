import { useEffect, useState } from 'react';
import { Github, Linkedin, Mail, Phone, ChevronDown } from 'lucide-react';

const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const fullText = 'Full Stack Developer';
  const [isTypingComplete, setIsTypingComplete] = useState(false);

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index));
        index++;
      } else {
        setIsTypingComplete(true);
        clearInterval(interval);
      }
    }, 100);

    return () => clearInterval(interval);
  }, []);

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16 sm:pt-20">
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="space-y-6 sm:space-y-8 animate-fade-in">
          <div className="inline-block px-4 py-2 bg-cyan-500/10 rounded-full border border-cyan-500/20 backdrop-blur-sm">
            <span className="text-cyan-400 text-sm font-medium">Welcome to my portfolio</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold">
            Hi, I'm <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent animate-gradient">Khushi Kapoor</span>
          </h1>

          <div className="h-8 sm:h-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-300">
              {displayText}
              {!isTypingComplete && <span className="animate-blink">|</span>}
            </h2>
          </div>

          <p className="text-base sm:text-lg md:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed px-4">
            Computer Science student specializing in AI-powered web applications and modern full-stack development.
            Passionate about creating seamless user experiences with cutting-edge technologies.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 pt-4">
            <a
              href="https://github.com/Khushiii2511"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-slate-800/50 hover:bg-slate-800 rounded-lg transition-all hover:scale-105 border border-slate-700 hover:border-cyan-500/50"
            >
              <Github size={20} />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/kk-khushi2511/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-slate-800/50 hover:bg-slate-800 rounded-lg transition-all hover:scale-105 border border-slate-700 hover:border-cyan-500/50"
            >
              <Linkedin size={20} />
              <span>LinkedIn</span>
            </a>
            <a
              href="mailto:khushi.kapoor2511@gmail.com"
              className="flex items-center gap-2 px-6 py-3 bg-slate-800/50 hover:bg-slate-800 rounded-lg transition-all hover:scale-105 border border-slate-700 hover:border-cyan-500/50"
            >
              <Mail size={20} />
              <span className="hidden sm:inline">Email</span>
            </a>
            <a
              href="tel:+919151090290"
              className="flex items-center gap-2 px-6 py-3 bg-slate-800/50 hover:bg-slate-800 rounded-lg transition-all hover:scale-105 border border-slate-700 hover:border-cyan-500/50"
            >
              <Phone size={20} />
              <span className="hidden sm:inline">Call</span>
            </a>
          </div>

          <button
            onClick={scrollToContact}
            className="inline-block px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all hover:scale-105 mt-4"
          >
            Let's Connect
          </button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown size={32} className="text-cyan-400" />
      </div>
    </section>
  );
};

export default Hero;

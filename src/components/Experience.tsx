import { Briefcase, MapPin, Calendar } from 'lucide-react';

const Experience = () => {
  return (
    <section id="experience" className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-cyan-500/10 rounded-full border border-cyan-500/20 backdrop-blur-sm mb-4">
            <span className="text-cyan-400 text-sm font-medium">My Journey</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Work <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Experience</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full"></div>
        </div>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500 via-blue-500 to-purple-600"></div>

          <div className="relative mb-12">
            <div className="flex items-center mb-4">
              <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-8 h-8 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 border-4 border-slate-950 z-10"></div>
            </div>

            <div className="ml-16 md:ml-0 md:w-1/2 md:pr-12 md:ml-auto">
              <div className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-800 hover:border-cyan-500/30 transition-all hover:shadow-lg hover:shadow-cyan-500/10 group">
                <div className="flex items-start gap-3 mb-4">
                  <div className="p-3 bg-cyan-500/10 rounded-lg group-hover:bg-cyan-500/20 transition-colors">
                    <Briefcase className="text-cyan-400" size={24} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">Full Stack Developer with AI</h3>
                    <p className="text-xl text-cyan-400 font-semibold mb-3">Programming Pathshala</p>
                    <div className="flex flex-wrap gap-3 text-sm mb-4">
                      <span className="flex items-center gap-1 text-gray-400">
                        <Calendar size={16} />
                        June 2025 - July 2025
                      </span>
                      <span className="flex items-center gap-1 text-gray-400">
                        <MapPin size={16} />
                        OnSite
                      </span>
                    </div>
                  </div>
                </div>

                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 flex-shrink-0"></div>
                    <p>Engineered and deployed full-stack web applications using modern frontend and backend frameworks, ensuring scalability, maintainability, and performance.</p>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 flex-shrink-0"></div>
                    <p>Implemented Generative AI solutions by integrating Large Language Models (LLMs) into web applications, enhancing functionality and user interaction.</p>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 flex-shrink-0"></div>
                    <p>Collaborated in a structured internship program, enhancing AI-driven application development and cross-functional collaboration while delivering project outcomes.</p>
                  </li>
                </ul>

                <div className="flex flex-wrap gap-2 mt-6">
                  {['React', 'Node.js', 'AI/ML', 'LLMs', 'Full Stack'].map((tech) => (
                    <span key={tech} className="px-3 py-1 bg-cyan-500/10 text-cyan-400 rounded-full text-sm border border-cyan-500/20">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 bg-slate-900/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-800">
          <h3 className="text-2xl font-bold mb-6 text-center">Certifications</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700 hover:border-cyan-500/30 transition-all">
              <p className="font-semibold text-white mb-1">GenAI Powered Data Analytics</p>
              <p className="text-sm text-gray-400">TATA - August 2025</p>
            </div>
            <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700 hover:border-cyan-500/30 transition-all">
              <p className="font-semibold text-white mb-1">Technology Job Simulation</p>
              <p className="text-sm text-gray-400">Deloitte - July 2025</p>
            </div>
            <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700 hover:border-cyan-500/30 transition-all">
              <p className="font-semibold text-white mb-1">Data Analytics Essentials</p>
              <p className="text-sm text-gray-400">Cisco - March 2025</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;

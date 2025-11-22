import { ExternalLink, Github, Sparkles, Video, Clock, Zap } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'Elumia',
      status: 'Pursuing',
      description: 'AI-powered emotional companion platform leveraging Generative AI and emotion detection APIs.',
      tech: ['React.js', 'Node.js', 'MongoDB', 'LLMs', 'APIs'],
      highlights: [
        { icon: Sparkles, text: '90%+ sentiment accuracy' },
        { icon: Clock, text: '<2s response time' },
        { icon: Zap, text: '100+ daily recommendations' },
      ],
      features: [
        'Emotion detection with 90%+ accuracy',
        'Mood-responsive UI/UX with animations',
        'Multilingual support (5+ languages)',
        'Integrated Spotify, YouTube, Open Library APIs',
        'Offline sync & cross-device accessibility',
      ],
      gradient: 'from-cyan-500 to-blue-600',
    },
    {
      title: 'VeePlay',
      description: 'Responsive video streaming web application with advanced search and history tracking features.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      highlights: [
        { icon: Video, text: '98% mobile responsive' },
        { icon: Clock, text: '<1.8s load time' },
        { icon: Zap, text: '95% playback smoothness' },
      ],
      features: [
        'Search and Watch feature with 100+ videos',
        'History Tracking system for user activity',
        '98% mobile responsiveness achieved',
        '30% improvement in user retention',
        'Smooth cross-device performance',
      ],
      gradient: 'from-purple-500 to-pink-600',
      github: 'https://github.com/Khushiii2511/VeePlay',
      demo: 'https://starlit-peony-186d99.netlify.app/',
    },
  ];

  return (
    <section id="projects" className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-cyan-500/10 rounded-full border border-cyan-500/20 backdrop-blur-sm mb-4">
            <span className="text-cyan-400 text-sm font-medium">What I've Built</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Featured <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-slate-900/50 backdrop-blur-sm rounded-2xl border border-slate-800 hover:border-cyan-500/30 transition-all hover:shadow-lg hover:shadow-cyan-500/10 overflow-hidden group"
            >
              <div className={`h-2 bg-gradient-to-r ${project.gradient}`}></div>

              <div className="p-8">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                      {project.title}
                    </h3>
                    {project.status && (
                      <span className="inline-block px-3 py-1 bg-cyan-500/10 text-cyan-400 rounded-full text-sm border border-cyan-500/20">
                        {project.status}
                      </span>
                    )}
                  </div>
                  {(project.github || project.demo) && (
                    <div className="flex gap-3">
                      {project.github && (
                        <a
                          href={project.github}
                          className="p-2 bg-slate-800/50 rounded-lg hover:bg-slate-800 transition-colors"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Github size={20} className="text-gray-400 hover:text-cyan-400" />
                        </a>
                      )}
                      {project.demo && (
                        <a
                          href={project.demo}
                          className="p-2 bg-slate-800/50 rounded-lg hover:bg-slate-800 transition-colors"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink size={20} className="text-gray-400 hover:text-cyan-400" />
                        </a>
                      )}
                    </div>
                  )}
                </div>

                <p className="text-gray-300 mb-6">{project.description}</p>

                <div className="flex flex-wrap gap-3 mb-6">
                  {project.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-center gap-2 px-3 py-2 bg-slate-800/50 rounded-lg">
                      <highlight.icon size={16} className="text-cyan-400" />
                      <span className="text-sm text-gray-300">{highlight.text}</span>
                    </div>
                  ))}
                </div>

                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wider">Key Features</h4>
                  <ul className="space-y-2">
                    {project.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-gray-300 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 flex-shrink-0"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span key={tech} className="px-3 py-1 bg-slate-800/50 text-gray-300 rounded-full text-sm border border-slate-700">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

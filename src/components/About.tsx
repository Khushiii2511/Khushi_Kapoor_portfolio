import { GraduationCap, Award, TrendingUp } from 'lucide-react';

const About = () => {
  const education = [
    {
      institution: 'ABES Engineering College, Ghaziabad',
      degree: 'Bachelor of Technology in Computer Engineering',
      period: '2022 - Present',
      score: '77.9% (till 7th sem)',
      icon: GraduationCap,
    },
    {
      institution: 'The Guru School, Bareilly',
      degree: 'Senior Secondary (CBSE)',
      period: '2021 - 2022',
      score: '86.4%',
      icon: Award,
    },
    {
      institution: 'The Guru School, Bareilly',
      degree: 'Matriculation (CBSE)',
      period: '2019 - 2020',
      score: '92.8%',
      icon: Award,
    },
  ];

  return (
    <section id="about" className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-cyan-500/10 rounded-full border border-cyan-500/20 backdrop-blur-sm mb-4">
            <span className="text-cyan-400 text-sm font-medium">Get to know me</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            About <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-800 hover:border-cyan-500/30 transition-all hover:shadow-lg hover:shadow-cyan-500/10">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <TrendingUp className="text-cyan-400" size={28} />
              Professional Summary
            </h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              I'm a passionate Computer Science student at ABES Engineering College with a strong focus on full-stack development and AI integration. My journey in tech is driven by curiosity and the desire to build meaningful applications that solve real-world problems.
            </p>
            <p className="text-gray-300 leading-relaxed mb-4">
              With hands-on experience in developing AI-powered emotional companion platforms and responsive web applications, I combine technical expertise with creative problem-solving. I'm particularly interested in leveraging Generative AI and modern web technologies to create innovative solutions.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Beyond coding, I'm actively involved in college activities as a Core Team Member and Drama Club Member, demonstrating leadership and teamwork skills that complement my technical abilities.
            </p>
          </div>

          <div className="space-y-4">
            {education.map((edu, index) => (
              <div
                key={index}
                className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-800 hover:border-cyan-500/30 transition-all hover:shadow-lg hover:shadow-cyan-500/10 group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-cyan-500/10 rounded-lg group-hover:bg-cyan-500/20 transition-colors">
                    <edu.icon className="text-cyan-400" size={24} />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-bold text-white mb-1">{edu.institution}</h4>
                    <p className="text-gray-400 text-sm mb-2">{edu.degree}</p>
                    <div className="flex flex-wrap gap-3 text-sm">
                      <span className="px-3 py-1 bg-slate-800/50 rounded-full text-gray-300">{edu.period}</span>
                      <span className="px-3 py-1 bg-cyan-500/10 rounded-full text-cyan-400 font-semibold">{edu.score}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

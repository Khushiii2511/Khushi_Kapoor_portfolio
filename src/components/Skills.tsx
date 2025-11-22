import { Code2, Layers, Wrench } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Languages',
      icon: Code2,
      skills: [
        { name: 'Python', level: 85 },
        { name: 'JavaScript', level: 90 },
        { name: 'HTML', level: 95 },
        { name: 'CSS', level: 90 },
        { name: 'SQL', level: 80 },
      ],
      color: 'cyan',
    },
    {
      title: 'Frameworks & Libraries',
      icon: Layers,
      skills: [
        { name: 'React.js', level: 88 },
        { name: 'Bootstrap', level: 85 },
        { name: 'Langchain', level: 75 },
        { name: 'Node.js', level: 82 },
        { name: 'Tailwind CSS', level: 90 },
      ],
      color: 'blue',
    },
    {
      title: 'Tools & Others',
      icon: Wrench,
      skills: [
        { name: 'GitHub', level: 90 },
        { name: 'MySQL', level: 85 },
        { name: 'VS Code', level: 95 },
        { name: 'MongoDB', level: 80 },
        { name: 'REST APIs', level: 85 },
      ],
      color: 'purple',
    },
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      cyan: 'from-cyan-500 to-cyan-600',
      blue: 'from-blue-500 to-blue-600',
      purple: 'from-purple-500 to-purple-600',
    };
    return colors[color as keyof typeof colors];
  };

  return (
    <section id="skills" className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-cyan-500/10 rounded-full border border-cyan-500/20 backdrop-blur-sm mb-4">
            <span className="text-cyan-400 text-sm font-medium">My Expertise</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Technical <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-800 hover:border-cyan-500/30 transition-all hover:shadow-lg hover:shadow-cyan-500/10"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className={`p-3 bg-gradient-to-r ${getColorClasses(category.color)} rounded-lg`}>
                  <category.icon className="text-white" size={24} />
                </div>
                <h3 className="text-xl font-bold text-white">{category.title}</h3>
              </div>

              <div className="space-y-5">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-gray-300 font-medium">{skill.name}</span>
                      <span className="text-cyan-400 text-sm font-semibold">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${getColorClasses(category.color)} rounded-full transition-all duration-1000 ease-out`}
                        style={{
                          width: `${skill.level}%`,
                          animation: `slideIn 1s ease-out ${skillIndex * 0.1}s both`,
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-slate-900/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-800 text-center">
          <h3 className="text-2xl font-bold mb-4">Additional Expertise</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'Generative AI',
              'LLM Integration',
              'Responsive Design',
              'RESTful APIs',
              'Version Control',
              'Agile Methodology',
              'Problem Solving',
              'Team Collaboration',
            ].map((skill, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-slate-800/50 text-gray-300 rounded-full border border-slate-700 hover:border-cyan-500/30 hover:text-cyan-400 transition-all"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;

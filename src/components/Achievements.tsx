import { Trophy, Code, Star, Users } from 'lucide-react';

const Achievements = () => {
  const achievements = [
    {
      icon: Code,
      title: 'LeetCode',
      description: 'Solved 250+ problems with 15% improvement in code efficiency',
      highlight: 'Contest Rating: 1607',
      color: 'from-orange-500 to-yellow-500',
      stats: ['250+ Problems', '1607 Rating', '15% Efficiency Gain'],
    },
    {
      icon: Star,
      title: 'CodeChef',
      description: 'Achieved 2-star rating demonstrating strong DSA proficiency',
      highlight: 'Highest Rating: 1513',
      color: 'from-cyan-500 to-blue-500',
      stats: ['2-Star Rating', '1513 Peak Rating', 'Strong DSA Skills'],
    },
    {
      icon: Trophy,
      title: 'Smart India Hackathon',
      description: 'Qualified Internal SIH Round 1',
      highlight: 'National Level Competition',
      color: 'from-purple-500 to-pink-500',
      stats: ['Qualified Round 1', 'Team Collaboration', 'Innovation'],
    },
    {
      icon: Users,
      title: 'Leadership & Activities',
      description: 'Led multiple college activities and events',
      highlight: 'Managed 100+ Students',
      color: 'from-green-500 to-emerald-500',
      stats: ['Core Team Member', 'Drama Club Member', 'Class Representative'],
    },
  ];

  return (
    <section id="achievements" className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-cyan-500/10 rounded-full border border-cyan-500/20 backdrop-blur-sm mb-4">
            <span className="text-cyan-400 text-sm font-medium">Milestones</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Achievements & <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Recognition</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className="bg-slate-900/50 backdrop-blur-sm rounded-2xl border border-slate-800 hover:border-cyan-500/30 transition-all hover:shadow-lg hover:shadow-cyan-500/10 overflow-hidden group"
            >
              <div className={`h-2 bg-gradient-to-r ${achievement.color}`}></div>

              <div className="p-8">
                <div className="flex items-start gap-4 mb-6">
                  <div className={`p-4 bg-gradient-to-r ${achievement.color} rounded-xl group-hover:scale-110 transition-transform`}>
                    <achievement.icon className="text-white" size={28} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                      {achievement.title}
                    </h3>
                    <p className="text-gray-300 mb-2">{achievement.description}</p>
                    <p className={`text-lg font-semibold bg-gradient-to-r ${achievement.color} bg-clip-text text-transparent`}>
                      {achievement.highlight}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {achievement.stats.map((stat, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 bg-slate-800/50 text-gray-300 rounded-lg text-sm border border-slate-700 hover:border-cyan-500/30 transition-all"
                    >
                      {stat}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-slate-900/50 backdrop-blur-sm rounded-xl p-6 border border-slate-800 text-center">
            <div className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-2">
              250+
            </div>
            <div className="text-gray-400">Problems Solved</div>
          </div>
          <div className="bg-slate-900/50 backdrop-blur-sm rounded-xl p-6 border border-slate-800 text-center">
            <div className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-2">
              1607
            </div>
            <div className="text-gray-400">LeetCode Rating</div>
          </div>
          <div className="bg-slate-900/50 backdrop-blur-sm rounded-xl p-6 border border-slate-800 text-center">
            <div className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-2">
              2★
            </div>
            <div className="text-gray-400">CodeChef Rating</div>
          </div>
          <div className="bg-slate-900/50 backdrop-blur-sm rounded-xl p-6 border border-slate-800 text-center">
            <div className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-2">
              100+
            </div>
            <div className="text-gray-400">Students Managed</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;

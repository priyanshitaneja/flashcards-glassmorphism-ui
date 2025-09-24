import { BookOpen, Clock, TrendingUp, Target } from "lucide-react";

export default function StudyPage() {
  return (
    <div className="min-h-screen bg-[#F5EEE6] dark:bg-[#2C1810]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl text-[#2C1810] dark:text-[#D9C4B0] font-semibold mb-4">
            Study Mode
          </h1>
          <p className="text-xl text-[#2C1810] dark:text-[#D9C4B0] max-w-3xl mx-auto">
            Choose your study method and start learning with our scientifically-proven techniques.
          </p>
        </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {[
          {
            icon: BookOpen,
            title: "Quick Review",
            description: "Review cards that need attention based on spaced repetition algorithm",
            color: "from-blue-600 to-blue-700",
            time: "15-30 min"
          },
          {
            icon: Clock,
            title: "Timed Practice",
            description: "Challenge yourself with time-limited flashcard sessions",
            color: "from-purple-600 to-purple-700",
            time: "10-20 min"
          },
          {
            icon: Target,
            title: "Focus Mode",
            description: "Deep dive into specific topics that need more attention",
            color: "from-indigo-600 to-indigo-700",
            time: "20-45 min"
          }
        ].map((mode, index) => (
          <div
            key={index}
            className="glass-panel p-8 cursor-pointer group"
          >
            <div className={`bg-gradient-to-r ${mode.color} p-4 rounded-xl w-fit mb-6 group-hover:scale-110 transition-transform`}>
              <mode.icon className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl text-[#2C1810] dark:text-[#D9C4B0] font-semibold mb-3">{mode.title}</h3>
            <p className="text-[#2C1810] dark:text-[#D9C4B0] mb-4 leading-relaxed">{mode.description}</p>
            <div className="flex items-center justify-between">
              <span className="text-sm glass-btn">
                {mode.time}
              </span>
              <button className="text-accent-cyan font-medium hover:text-accent-blue">
                Start →
              </button>
            </div>
          </div>
        ))}
      </div>

        {/* Recent Activity */}
        <div className="glass-panel p-8">
          <h2 className="text-2xl text-[#2C1810] dark:text-[#D9C4B0] font-semibold mb-6 flex items-center">
            <TrendingUp className="w-6 h-6 mr-3 text-accent-cyan" />
            Your Progress
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-accent-cyan mb-2">127</div>
              <div className="text-gray-700 dark:text-gray-300">Cards Mastered</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-accent-pink mb-2">5</div>
              <div className="text-gray-700 dark:text-gray-300">Day Streak</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-accent-green mb-2">89%</div>
              <div className="text-gray-700 dark:text-gray-300">Accuracy Rate</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

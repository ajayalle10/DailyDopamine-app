import { Button } from "@/components/ui/button";
import { getLoginUrl } from "@/const";
import { Flame, Target, Zap, Trophy, TrendingUp, Smile } from "lucide-react";

export default function Home() {
  const loginUrl = getLoginUrl();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600">
      {/* Navigation */}
      <nav className="bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Smile className="w-8 h-8 text-white" />
            <h1 className="text-2xl font-bold text-white">DailyDopamine</h1>
          </div>
          <Button
            onClick={() => (window.location.href = loginUrl)}
            className="bg-white text-indigo-600 hover:bg-gray-100 font-semibold"
          >
            Sign In
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center text-white">
        <h2 className="text-5xl md:text-6xl font-bold mb-6">Track Your Work. Earn Rewards. Build Habits.</h2>
        <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
          DailyDopamine helps you stay motivated by gamifying your daily activities with streaks, badges, and points.
        </p>
        <Button
          onClick={() => (window.location.href = loginUrl)}
          size="lg"
          className="bg-white text-indigo-600 hover:bg-gray-100 font-bold text-lg px-8 py-6"
        >
          Get Started Free
        </Button>
      </section>

      {/* Features Section */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-4xl font-bold text-center text-gray-900 mb-12">Why DailyDopamine?</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <Flame className="w-12 h-12 text-orange-500" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">Build Streaks</h4>
              <p className="text-gray-600">
                Maintain daily streaks like Snapchat. The longer your streak, the more motivated you become.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <Trophy className="w-12 h-12 text-purple-500" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">Earn Badges</h4>
              <p className="text-gray-600">
                Unlock achievements as you complete activities and reach milestones.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <Zap className="w-12 h-12 text-yellow-500" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">Earn Points</h4>
              <p className="text-gray-600">
                Accumulate points for every activity completed and watch your total grow.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <TrendingUp className="w-12 h-12 text-green-500" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">Track Progress</h4>
              <p className="text-gray-600">
                Visualize your progress with detailed charts and analytics.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <Target className="w-12 h-12 text-red-500" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">Set Reminders</h4>
              <p className="text-gray-600">
                Never miss a day with smart reminders and scheduling.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <Smile className="w-12 h-12 text-pink-500" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">Release Dopamine</h4>
              <p className="text-gray-600">
                Experience the joy of accomplishment and habit formation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 py-20 text-center text-white">
        <h3 className="text-4xl font-bold mb-6">Ready to Start Your Journey?</h3>
        <p className="text-xl text-white/90 mb-8">Join thousands of users building better habits today.</p>
        <Button
          onClick={() => (window.location.href = loginUrl)}
          size="lg"
          className="bg-white text-indigo-600 hover:bg-gray-100 font-bold text-lg px-8 py-6"
        >
          Sign In Now
        </Button>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 text-center">
        <p className="text-gray-400">DailyDopamine - Track Your Work. Earn Rewards. Build Habits.</p>
      </footer>
    </div>
  );
}

import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { trpc } from "@/lib/trpc";
import { Flame, Trophy, Star, Plus } from "lucide-react";
import { useState } from "react";
import ActivityForm from "@/components/ActivityForm";
import ActivityFeed from "@/components/ActivityFeed";
import GamificationStats from "@/components/GamificationStats";
import ProgressChart from "@/components/ProgressChart";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [showActivityForm, setShowActivityForm] = useState(false);

  const statsQuery = trpc.stats.get.useQuery();
  const activitiesQuery = trpc.activities.list.useQuery({ limit: 10 });
  const streaksQuery = trpc.streaks.list.useQuery();
  const badgesQuery = trpc.badges.list.useQuery();

  if (statsQuery.isLoading || activitiesQuery.isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  const stats = statsQuery.data;
  const activities = activitiesQuery.data || [];
  const streaks = streaksQuery.data || [];
  const badges = badgesQuery.data || [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">DailyDopamine</h1>
            <p className="text-gray-600 text-sm mt-1">Track your work. Earn rewards. Build habits.</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-gray-700 font-medium">{user?.name}</span>
            <Button variant="outline" onClick={logout}>
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center gap-2">
                <Star className="w-4 h-4 text-yellow-500" />
                Total Points
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-gray-900">{stats?.user.totalPoints || 0}</p>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center gap-2">
                <Flame className="w-4 h-4 text-orange-500" />
                Current Streak
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-gray-900">{stats?.user.currentStreak || 0}</p>
              <p className="text-xs text-gray-500 mt-1">days</p>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center gap-2">
                <Flame className="w-4 h-4 text-red-500" />
                Longest Streak
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-gray-900">{stats?.user.longestStreak || 0}</p>
              <p className="text-xs text-gray-500 mt-1">days</p>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center gap-2">
                <Trophy className="w-4 h-4 text-purple-500" />
                Badges
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-gray-900">{badges.length}</p>
              <p className="text-xs text-gray-500 mt-1">earned</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Tabs */}
        <Tabs defaultValue="activities" className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-white mb-6">
            <TabsTrigger value="activities">Activities</TabsTrigger>
            <TabsTrigger value="streaks">Streaks</TabsTrigger>
            <TabsTrigger value="badges">Badges</TabsTrigger>
            <TabsTrigger value="progress">Progress</TabsTrigger>
          </TabsList>

          {/* Activities Tab */}
          <TabsContent value="activities" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">Your Activities</h2>
              <Button
                onClick={() => setShowActivityForm(!showActivityForm)}
                className="bg-indigo-600 hover:bg-indigo-700"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Activity
              </Button>
            </div>

            {showActivityForm && (
              <ActivityForm
                onSuccess={() => {
                  setShowActivityForm(false);
                  activitiesQuery.refetch();
                  statsQuery.refetch();
                  streaksQuery.refetch();
                }}
              />
            )}

            <ActivityFeed
              activities={activities}
              onDelete={() => {
                activitiesQuery.refetch();
                statsQuery.refetch();
              }}
            />
          </TabsContent>

          {/* Streaks Tab */}
          <TabsContent value="streaks" className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900">Your Streaks</h2>
            {streaks.length === 0 ? (
              <Card className="bg-white">
                <CardContent className="pt-6 text-center text-gray-500">
                  <Flame className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                  <p>No streaks yet. Start by adding an activity!</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {streaks.map((streak) => (
                  <Card key={streak.id} className="bg-white">
                    <CardHeader>
                      <CardTitle className="text-lg capitalize">{streak.category}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div>
                          <p className="text-sm text-gray-600">Current Streak</p>
                          <p className="text-2xl font-bold text-orange-500">
                            {streak.currentCount} days
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Longest Streak</p>
                          <p className="text-2xl font-bold text-red-500">
                            {streak.longestCount} days
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Badges Tab */}
          <TabsContent value="badges" className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900">Your Badges</h2>
            <GamificationStats badges={badges} />
          </TabsContent>

          {/* Progress Tab */}
          <TabsContent value="progress" className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900">Your Progress</h2>
            <ProgressChart activities={activities} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

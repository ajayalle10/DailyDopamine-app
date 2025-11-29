import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity } from "@/types";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

interface ProgressChartProps {
  activities: Activity[];
}

const COLORS = ["#4f46e5", "#7c3aed", "#ec4899", "#f59e0b", "#10b981", "#06b6d4"];

export default function ProgressChart({ activities }: ProgressChartProps) {
  // Calculate points by category
  const categoryData = activities.reduce(
    (acc, activity) => {
      const existing = acc.find((item) => item.name === activity.category);
      if (existing) {
        existing.points += activity.pointsEarned;
        existing.count += 1;
      } else {
        acc.push({
          name: activity.category,
          points: activity.pointsEarned,
          count: 1,
        });
      }
      return acc;
    },
    [] as Array<{ name: string; points: number; count: number }>
  );

  // Calculate daily points
  const dailyData = activities.reduce(
    (acc, activity) => {
      const date = new Date(activity.completedAt).toLocaleDateString();
      const existing = acc.find((item) => item.date === date);
      if (existing) {
        existing.points += activity.pointsEarned;
      } else {
        acc.push({
          date,
          points: activity.pointsEarned,
        });
      }
      return acc;
    },
    [] as Array<{ date: string; points: number }>
  );

  const totalPoints = activities.reduce((sum, activity) => sum + activity.pointsEarned, 0);

  return (
    <div className="space-y-6">
      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Activities</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-gray-900">{activities.length}</p>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Points Earned</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-yellow-500">{totalPoints}</p>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Categories</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-indigo-600">{categoryData.length}</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      {categoryData.length > 0 && (
        <>
          {/* Points by Category */}
          <Card className="bg-white">
            <CardHeader>
              <CardTitle>Points by Category</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={categoryData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="points" fill="#4f46e5" name="Points" />
                  <Bar dataKey="count" fill="#7c3aed" name="Activities" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Category Distribution */}
          <Card className="bg-white">
            <CardHeader>
              <CardTitle>Activity Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, count }) => `${name}: ${count}`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="count"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </>
      )}

      {/* Daily Progress */}
      {dailyData.length > 0 && (
        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Daily Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={dailyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" angle={-45} textAnchor="end" height={80} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="points" fill="#10b981" name="Points" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}

      {activities.length === 0 && (
        <Card className="bg-white">
          <CardContent className="pt-6 text-center text-gray-500">
            <p>No activities yet. Start tracking to see your progress!</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

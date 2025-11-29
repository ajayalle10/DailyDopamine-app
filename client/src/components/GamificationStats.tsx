import { Card, CardContent } from "@/components/ui/card";
import { UserBadge } from "@/types";
import { Trophy } from "lucide-react";

interface GamificationStatsProps {
  badges: UserBadge[];
}

export default function GamificationStats({ badges }: GamificationStatsProps) {
  if (badges.length === 0) {
    return (
      <Card className="bg-white">
        <CardContent className="pt-6 text-center text-gray-500">
          <Trophy className="w-12 h-12 mx-auto mb-4 text-gray-300" />
          <p>No badges earned yet. Keep working to unlock achievements!</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {badges.map((userBadge, index) => (
        <Card key={index} className="bg-gradient-to-br from-purple-50 to-blue-50 border-purple-200">
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-4xl mb-3">
                {userBadge.badge.icon || "🏆"}
              </div>
              <h3 className="text-lg font-semibold text-gray-900">{userBadge.badge.name}</h3>
              <p className="text-sm text-gray-600 mt-2">{userBadge.badge.description}</p>
              <p className="text-xs text-gray-500 mt-3">
                Earned on {new Date(userBadge.earnedAt).toLocaleDateString()}
              </p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

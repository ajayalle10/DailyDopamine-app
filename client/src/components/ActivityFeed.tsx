import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Activity } from "@/types";
import { Trash2, Star } from "lucide-react";
import { toast } from "sonner";

interface ActivityFeedProps {
  activities: Activity[];
  onDelete: () => void;
}

export default function ActivityFeed({ activities, onDelete }: ActivityFeedProps) {
  const deleteActivityMutation = trpc.activities.delete.useMutation();

  const handleDelete = async (id: number) => {
    try {
      await deleteActivityMutation.mutateAsync({ id });
      toast.success("Activity deleted");
      onDelete();
    } catch (error) {
      toast.error("Failed to delete activity");
    }
  };

  if (activities.length === 0) {
    return (
      <Card className="bg-white">
        <CardContent className="pt-6 text-center text-gray-500">
          <p>No activities yet. Start tracking your work!</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-3">
      {activities.map((activity) => (
        <Card key={activity.id} className="bg-white hover:shadow-md transition-shadow">
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900">{activity.title}</h3>
                {activity.description && (
                  <p className="text-gray-600 text-sm mt-1">{activity.description}</p>
                )}
                <div className="flex items-center gap-4 mt-3">
                  <span className="inline-block px-3 py-1 bg-indigo-100 text-indigo-800 text-xs font-medium rounded-full capitalize">
                    {activity.category}
                  </span>
                  <div className="flex items-center gap-1 text-yellow-500">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-sm font-medium">{activity.pointsEarned} pts</span>
                  </div>
                  <span className="text-xs text-gray-500">
                    {new Date(activity.completedAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleDelete(activity.id)}
                disabled={deleteActivityMutation.isPending}
                className="text-red-500 hover:text-red-700 hover:bg-red-50"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

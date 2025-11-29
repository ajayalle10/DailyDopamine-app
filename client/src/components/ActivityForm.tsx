import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/lib/trpc";
import { useState } from "react";
import { toast } from "sonner";

interface ActivityFormProps {
  onSuccess: () => void;
}

const CATEGORIES = [
  "Work",
  "Exercise",
  "Learning",
  "Reading",
  "Meditation",
  "Creative",
  "Health",
  "Other",
];

export default function ActivityForm({ onSuccess }: ActivityFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Work");
  const [points, setPoints] = useState(10);

  const createActivityMutation = trpc.activities.create.useMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      toast.error("Please enter an activity title");
      return;
    }

    try {
      await createActivityMutation.mutateAsync({
        title,
        description,
        category,
        pointsEarned: points,
        completedAt: new Date(),
      });

      toast.success("Activity added successfully!");
      setTitle("");
      setDescription("");
      setCategory("Work");
      setPoints(10);
      onSuccess();
    } catch (error) {
      toast.error("Failed to add activity");
    }
  };

  return (
    <Card className="bg-white">
      <CardHeader>
        <CardTitle>Add New Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="title" className="text-sm font-medium text-gray-700">
              Activity Title
            </Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Completed project documentation"
              className="mt-1"
            />
          </div>

          <div>
            <Label htmlFor="description" className="text-sm font-medium text-gray-700">
              Description (Optional)
            </Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add more details about this activity..."
              className="mt-1 resize-none"
              rows={3}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="category" className="text-sm font-medium text-gray-700">
                Category
              </Label>
              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <Label htmlFor="points" className="text-sm font-medium text-gray-700">
                Points
              </Label>
              <Input
                id="points"
                type="number"
                min="1"
                max="100"
                value={points}
                onChange={(e) => setPoints(Number(e.target.value))}
                className="mt-1"
              />
            </div>
          </div>

          <div className="flex gap-2 pt-4">
            <Button
              type="submit"
              disabled={createActivityMutation.isPending}
              className="bg-indigo-600 hover:bg-indigo-700"
            >
              {createActivityMutation.isPending ? "Adding..." : "Add Activity"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

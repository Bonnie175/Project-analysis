import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { MessageSquare } from "lucide-react";

export default function DiscussionsPage() {
  return (
    <Card className="h-full flex flex-col items-center justify-center">
      <CardHeader className="text-center">
        <div className="mx-auto bg-secondary rounded-full p-4 w-fit">
            <MessageSquare className="h-12 w-12 text-muted-foreground" />
        </div>
        <CardTitle className="mt-4">Communication Hub</CardTitle>
        <CardDescription>
          This is where project-related discussions and announcements will appear.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">This feature is currently under construction.</p>
      </CardContent>
    </Card>
  );
}

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Settings } from "lucide-react";

export default function AdminPage() {
  return (
    <Card className="h-full flex flex-col items-center justify-center">
      <CardHeader className="text-center">
        <div className="mx-auto bg-secondary rounded-full p-4 w-fit">
            <Settings className="h-12 w-12 text-muted-foreground" />
        </div>
        <CardTitle className="mt-4">Admin & Role Management</CardTitle>
        <CardDescription>
          Manage user roles, permissions, and other administrative settings.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">This feature is currently under construction.</p>
      </CardContent>
    </Card>
  );
}

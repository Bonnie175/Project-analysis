import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { LineChart } from "lucide-react";

export default function ReportsPage() {
  return (
    <Card className="h-full flex flex-col items-center justify-center">
      <CardHeader className="text-center">
        <div className="mx-auto bg-secondary rounded-full p-4 w-fit">
            <LineChart className="h-12 w-12 text-muted-foreground" />
        </div>
        <CardTitle className="mt-4">Financial Reports</CardTitle>
        <CardDescription>
          Produce financial reports related to church projects.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">This feature is currently under construction.</p>
      </CardContent>
    </Card>
  );
}

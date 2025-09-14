import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Folder } from "lucide-react";

export default function DocumentsPage() {
  return (
    <Card className="h-full flex flex-col items-center justify-center">
      <CardHeader className="text-center">
        <div className="mx-auto bg-secondary rounded-full p-4 w-fit">
            <Folder className="h-12 w-12 text-muted-foreground" />
        </div>
        <CardTitle className="mt-4">Document Sharing</CardTitle>
        <CardDescription>
            Share documents, images, and other resources relevant to each project.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">This feature is currently under construction.</p>
      </CardContent>
    </Card>
  );
}

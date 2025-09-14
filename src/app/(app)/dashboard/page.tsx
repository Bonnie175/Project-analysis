import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { projects, tasks, activities, users } from '@/lib/data';
import { format, formatDistanceToNow } from 'date-fns';
import {
  Briefcase,
  ClipboardCheck,
  MessageSquare,
  Folder,
} from 'lucide-react';

export default function DashboardPage() {
  const activeProjects = projects.filter(
    (p) => p.status !== 'Completed'
  ).length;
  const tasksDue = tasks.filter((t) => t.status !== 'Done').length;

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Active Projects
            </CardTitle>
            <Briefcase className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeProjects}</div>
            <p className="text-xs text-muted-foreground">
              Projects currently in progress
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tasks To-Do</CardTitle>
            <ClipboardCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{tasksDue}</div>
            <p className="text-xs text-muted-foreground">
              Open tasks across all projects
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Unread Messages
            </CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">
              From project discussions
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Recent Files</CardTitle>
            <Folder className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <p className="text-xs text-muted-foreground">
              Added in the last 7 days
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Project Timelines</CardTitle>
            <CardDescription>
              Overview of current project progress and deadlines.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {projects.slice(0, 4).map((project) => (
                <div key={project.id} className="space-y-2">
                  <div className="flex justify-between">
                    <span className="font-medium">{project.name}</span>
                    <span className="text-sm text-muted-foreground">
                      Due {format(project.dueDate, 'MMM d, yyyy')}
                    </span>
                  </div>
                  <Progress value={project.progress} />
                  <div className="flex justify-between">
                    <Badge
                      variant={
                        project.status === 'On Track'
                          ? 'secondary'
                          : project.status === 'At Risk'
                          ? 'outline'
                          : 'destructive'
                      }
                      className={
                        project.status === 'At Risk' ? 'text-yellow-500 border-yellow-500' : ''
                      }
                    >
                      {project.status}
                    </Badge>
                     <span className="text-sm font-medium">{project.progress}%</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>
              A log of recent actions across all projects.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableBody>
                {activities.map((activity) => (
                  <TableRow key={activity.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                         <Avatar className="h-9 w-9">
                            <AvatarImage src={`https://picsum.photos/seed/${activity.user.id}/100/100`} data-ai-hint="person" />
                            <AvatarFallback>{activity.user.initials}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{activity.user.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {activity.action}{' '}
                            <span className="font-semibold text-foreground">
                              {activity.target}
                            </span>
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-right text-sm text-muted-foreground">
                      {formatDistanceToNow(activity.timestamp, { addSuffix: true })}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

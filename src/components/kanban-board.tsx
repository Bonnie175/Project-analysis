'use client';

import { useState } from 'react';
import type { Task, User } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { MoreHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

interface KanbanBoardProps {
  initialTasks: Task[];
  users: User[];
}

const columns: Task['status'][] = ['To Do', 'In Progress', 'Done'];

export function KanbanBoard({ initialTasks, users }: KanbanBoardProps) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  const getPriorityClass = (priority: Task['priority']) => {
    switch (priority) {
      case 'High':
        return 'bg-red-500';
      case 'Medium':
        return 'bg-yellow-500';
      case 'Low':
        return 'bg-green-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
      {columns.map((status) => (
        <div key={status} className="flex flex-col gap-4">
          <h2 className="text-xl font-semibold">{status}</h2>
          <div className="flex flex-col gap-4 rounded-lg bg-secondary/50 p-4 h-full min-h-[200px]">
            {tasks
              .filter((task) => task.status === status)
              .map((task) => (
                <Card key={task.id}>
                  <CardHeader className="p-4">
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-base">{task.title}</CardTitle>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-6 w-6">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          <DropdownMenuItem>Edit</DropdownMenuItem>
                          <DropdownMenuItem>Delete</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </CardHeader>
                  <CardContent className="p-4 pt-0">
                    <CardDescription>{task.project}</CardDescription>
                  </CardContent>
                  <CardFooter className="p-4 pt-0 flex justify-between items-center">
                    <div className="flex items-center gap-2">
                       <Badge variant="outline" className="flex items-center gap-2">
                        <span
                          className={`h-2 w-2 rounded-full ${getPriorityClass(
                            task.priority
                          )}`}
                        />
                        {task.priority}
                      </Badge>
                    </div>
                    {task.assignee && (
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={`https://picsum.photos/seed/${task.assignee.id}/100/100`} data-ai-hint="person" />
                        <AvatarFallback>{task.assignee.initials}</AvatarFallback>
                      </Avatar>
                    )}
                  </CardFooter>
                </Card>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}

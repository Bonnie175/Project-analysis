import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { KanbanBoard } from '@/components/kanban-board';
import { tasks, users } from '@/lib/data';
import { NewTaskDialog } from '@/components/new-task-dialog';

export default function TasksPage() {
  return (
    <div className="flex h-full flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Tasks</h1>
          <p className="text-muted-foreground">
            Manage tasks using the Kanban board.
          </p>
        </div>
        <NewTaskDialog users={users}>
          <Button>
            <PlusCircle />
            New Task
          </Button>
        </NewTaskDialog>
      </div>
      <KanbanBoard initialTasks={tasks} users={users} />
    </div>
  );
}

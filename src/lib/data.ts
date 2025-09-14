export type User = {
  id: string;
  name: string;
  avatarUrl: string;
  initials: string;
};

export type Task = {
  id: string;
  title: string;
  status: 'To Do' | 'In Progress' | 'Done';
  priority: 'Low' | 'Medium' | 'High';
  assignee?: User;
  dueDate: Date;
  project: string;
};

export type Project = {
  id: string;
  name: string;
  status: 'On Track' | 'At Risk' | 'Off Track' | 'Completed';
  dueDate: Date;
  progress: number;
  description: string;
};

export type Activity = {
  id: string;
  user: User;
  action: string;
  target: string;
  timestamp: Date;
};

export type Transaction = {
    id: string;
    projectId: string;
    date: Date;
    description: string;
    amount: number;
    type: 'income' | 'expense';
};

export const users: User[] = [
  { id: 'user-1', name: 'Admin', avatarUrl: '/avatars/01.png', initials: 'A' },
  { id: 'user-2', name: 'Maria Garcia', avatarUrl: '/avatars/02.png', initials: 'MG' },
  { id: 'user-3', name: 'David Smith', avatarUrl: '/avatars/03.png', initials: 'DS' },
  { id: 'user-4', name: 'Linda Johnson', avatarUrl: '/avatars/04.png', initials: 'LJ' },
  { id: 'user-5', name: 'John Williams', avatarUrl: '/avatars/05.png', initials: 'JW' },
];

export const projects: Project[] = [
  {
    id: 'proj-1',
    name: 'Annual Community Festival',
    status: 'On Track',
    dueDate: new Date(new Date().getFullYear(), 8, 15),
    progress: 60,
    description: 'Organize the annual community festival including vendor management, entertainment, and logistics.'
  },
  {
    id: 'proj-2',
    name: 'Church Hall Renovation',
    status: 'At Risk',
    dueDate: new Date(new Date().getFullYear(), 10, 30),
    progress: 35,
    description: 'Complete renovation of the main church hall. Plumbing work is currently delayed.'
  },
  {
    id: 'proj-3',
    name: 'Youth Group Website Launch',
    status: 'Completed',
    dueDate: new Date(new Date().getFullYear(), 7, 20),
    progress: 100,
    description: 'Launch a new website for the youth group with event calendars and resources.'
  },
  {
    id: 'proj-4',
    name: 'Charity Drive 2024',
    status: 'Off Track',
    dueDate: new Date(new Date().getFullYear(), 6, 30),
    progress: 20,
    description: 'Organize and execute the annual charity drive. Volunteer sign-ups are lower than expected.'
  },
  {
    id: 'proj-5',
    name: 'Financial System Upgrade',
    status: 'On Track',
    dueDate: new Date(new Date().getFullYear() + 1, 0, 15),
    progress: 15,
    description: 'Upgrade the church\'s financial reporting system to a new software platform.'
  },
];

export const tasks: Task[] = [
  { id: 'task-1', title: 'Book main stage entertainment', status: 'Done', priority: 'High', assignee: users[1], dueDate: new Date(), project: 'Annual Community Festival' },
  { id: 'task-2', title: 'Finalize vendor contracts', status: 'In Progress', priority: 'High', assignee: users[2], dueDate: new Date(), project: 'Annual Community Festival' },
  { id: 'task-3', title: 'Design marketing flyers', status: 'To Do', priority: 'Medium', assignee: users[3], dueDate: new Date(), project: 'Annual Community Festival' },
  { id: 'task-4', title: 'Get new plumbing quotes', status: 'In Progress', priority: 'High', assignee: users[4], dueDate: new Date(), project: 'Church Hall Renovation' },
  { id: 'task-5', title: 'Choose paint colors', status: 'To Do', priority: 'Low', dueDate: new Date(), project: 'Church Hall Renovation' },
  { id: 'task-6', title: 'Finalize website homepage design', status: 'Done', priority: 'Medium', assignee: users[2], dueDate: new Date(), project: 'Youth Group Website Launch' },
  { id: 'task-7', title: 'Create content for "About Us" page', status: 'Done', priority: 'Medium', assignee: users[3], dueDate: new Date(), project: 'Youth Group Website Launch' },
  { id: 'task-8', title: 'Launch volunteer recruitment campaign', status: 'To Do', priority: 'High', assignee: users[1], dueDate: new Date(), project: 'Charity Drive 2024' },
  { id: 'task-9', title: 'Research new financial software options', status: 'In Progress', priority: 'Medium', assignee: users[4], dueDate: new Date(), project: 'Financial System Upgrade' },
];

export const activities: Activity[] = [
  { id: 'act-1', user: users[1], action: 'completed task', target: 'Book main stage entertainment', timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000) },
  { id: 'act-2', user: users[2], action: 'commented on', target: 'Church Hall Renovation', timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000) },
  { id: 'act-4', user: users[3], action: 'completed task', target: 'Finalize website homepage design', timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) },
  { id: 'act-5', user: users[0], action: 'created project', target: 'Financial System Upgrade', timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000) },
];

export const transactions: Transaction[] = [
    { id: 'txn-1', projectId: 'proj-1', date: new Date(new Date().getFullYear(), 5, 1), description: 'Vendor deposit - Bouncy Castle', amount: 200, type: 'expense' },
    { id: 'txn-2', projectId: 'proj-1', date: new Date(new Date().getFullYear(), 5, 5), description: 'Sponsorship - Local Bakery', amount: 500, type: 'income' },
    { id: 'txn-3', projectId: 'proj-1', date: new Date(new Date().getFullYear(), 5, 10), description: 'Permit Fees', amount: 150, type: 'expense' },
    { id: 'txn-4', projectId: 'proj-2', date: new Date(new Date().getFullYear(), 4, 15), description: 'Initial contractor deposit', amount: 2000, type: 'expense' },
    { id: 'txn-5', projectId: 'proj-2', date: new Date(new Date().getFullYear(), 5, 20), description: 'Plumbing materials', amount: 750, type: 'expense' },
    { id: 'txn-6', projectId: 'proj-2', date: new Date(new Date().getFullYear(), 5, 22), description: 'Donation - Parishioner', amount: 1000, type: 'income' },
    { id: 'txn-7', projectId: 'proj-3', date: new Date(new Date().getFullYear(), 6, 1), description: 'Web hosting subscription', amount: 120, type: 'expense' },
    { id: 'txn-8', projectId: 'proj-4', date: new Date(new Date().getFullYear(), 6, 5), description: 'Printing for donation envelopes', amount: 250, type: 'expense' },
    { id: 'txn-9', projectId: 'proj-5', date: new Date(new Date().getFullYear(), 6, 10), description: 'Software license consultation', amount: 500, type: 'expense' },
];

export interface TaskRecord {
  id: number;
  title: string;
  description?: string;
  status: string;
}

let tasks: TaskRecord[] = [];
let nextId = 1;

export function initDatabase() {
  if (nextId < 1) {
    nextId = 1;
  }
}

export function getTask() {
  return [...tasks].sort((a, b) => b.id - a.id);
}

export function addTask(title: string, description: string, status: string) {
  const task: TaskRecord = {
    id: nextId,
    title,
    description,
    status,
  };

  tasks = [...tasks, task];
  nextId += 1;

  return task;
}

export function deleteTask(id: number) {
  tasks = tasks.filter((task) => task.id !== id);
}

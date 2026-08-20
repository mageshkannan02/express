export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
}

export interface Task {
  id: string;
  name: string;
  status: string;
  deleted?: boolean;
}

export interface Database {
  users: User[];
  tasks: Task[];
}
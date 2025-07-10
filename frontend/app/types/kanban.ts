export type KanbanStatus = 'todo' | 'doing' | 'done';

export interface KanbanCard {
  id: string | null;
  title: string;
  description: string;
  status: KanbanStatus;
}

export interface KanbanColumn {
  id: KanbanStatus;
  title: string;
  color: string;
}

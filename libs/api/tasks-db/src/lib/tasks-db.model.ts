export interface TaskListItem {
  id: number;
  taskTitle: string;
  task: string;
}

export interface TaskItem {
  id: number;
  sectionsList: SectionItem[];
}

export interface SectionItem {
  id?: number | null;
  taskId?: number | null;
  task?: string | null;
  answer?: string | null;
  tip?: string | null;
  hasAnswer?: boolean | null;
  legacySectionId?: number | null;
}

export interface CreateTaskPayload {
  taskTitle: string;
  task: string;
}

export interface CheckAnswerResponse {
  result: string;
}

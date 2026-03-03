import { Task } from '@sitedev/api/task';

export interface ExerciseCreate {
  description: string;
  educationPlanId: number;
  isPublic: boolean;
  name: string;
}
export interface Exercise {
  canSeeTasksResultsBeforeComplete?: boolean;
  description?: string;
  id: number;
  isPublic?: boolean;
  maxGrade?: number;
  maxNumberOfAttempts?: number;
  name?: string;
  timeLimitSeconds?: number;
  tasks?: Task[];

  isSelected?: boolean;
}

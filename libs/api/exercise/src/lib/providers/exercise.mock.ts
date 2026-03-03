import { mockTasks } from '@sitedev/api/tasks';
import { Exercise } from '../exercise.model';

export const mockExercise: Exercise = {
  canSeeTasksResultsBeforeComplete: true,
  description: "Опис вправи з різними завданнями.",
  isPublic: true,
  maxGrade: 100,
  maxNumberOfAttempts: 3,
  name: "Вправа на перевірку знань",
  timeLimitSeconds: 3600,
  tasks: mockTasks
};

import { TaskItem } from './tasks-db.model';
import { TaskType } from '@sitedev/api/task';

export const transformTask = (task: TaskItem): any => {
  return {
    id: task.id,
    tasks: task.sectionsList.map(section => {
      return {
        id: section.id,
        type: TaskType.Input,
        definition: section.task,
        solutions: [{
          definition: section.answer,
        }]
      };
    })
  }
}

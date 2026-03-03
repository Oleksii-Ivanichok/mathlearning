import { Exercise } from '@sitedev/api/exercise';
import { Lecture } from '@sitedev/api/lecture';

export interface Plan {
  description: string;
  id?: number;
  isPublic?: boolean;
  name: string;
  numberOfWeeks?: number;
  weeks?: Week[];
  // exercises?: Exercise[];
  // lectures?: Lecture[];
}

export interface Week {
  id: number;
  weekNumber: number;
  monthNumber: number;
  days: Day[];
}

export interface Day {
  id: number;
  dayOfWeek: number;
  lessons: Exercise[];
}

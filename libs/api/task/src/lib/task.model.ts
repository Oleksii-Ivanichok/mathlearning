export interface Task {
  definition: string;
  id?: number;
  latex?: string;
  maxGrade?: number;
  maxNumberOfAttempts?: number;
  minusGradeForTip?: number;
  tip?: string;
  type?: TaskType;
  weight?: number;
  solutions?: Solution[];
  answers?: Answer[];
}

export interface Solution {
  id?: number;
  latex?: string;
  definition: string;
  ordinal?: number;
  output?: string;
}

export interface Answer {
  answer: string;
  id?: number;
  isCorrect: boolean;
}

export enum TaskType {
  YesNo = 'YES_NO',
  Input = 'INPUT',
  MultipleChoice = 'MULTIPLE_CHOICE'
}

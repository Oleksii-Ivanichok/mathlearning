import { Task, TaskType } from '../task.model';

export const mockTask: Task = {
  id: 3,
  definition: '"TASK B14-01-02\nВ 2008 году в городском квартале проживало "\nn=40000 человек ". В 2009 году, в результате строительства новых домов, число жителей выросло на "\np=8 "%, а в 2010 году на " \nq=9 "% по сравнению с 2009 годом. Сколько человек стало проживать в квартале в 2010 году?"\nEND',
  latex: '',
  maxGrade: 10,
  maxNumberOfAttempts: 3,
  minusGradeForTip: 2,
  tip: 'b = n + n p/100; " Число жителей в 2009 году"\nd = b + b q/100; " Число жителей в 2010 году"',
  type: TaskType.Input,
  weight: 1,
  answers: [
    {
      answer: '47088.0*человек;\n',
      isCorrect: true
    }
  ]
};

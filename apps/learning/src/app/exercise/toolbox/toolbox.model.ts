export interface Toolbox {
  title: string;
  buttons?: Tool[];
  children?: Toolbox[];
}

export interface Tool {
  title: string;
  expression: string;
  moveBack?: number;
  description: string;
}

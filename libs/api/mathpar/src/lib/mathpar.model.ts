export interface CalculatePayload {
  task: string;
  sectionId?: number;
}

export interface CalculateResult {
  result: string;
  latex: string;
  status: string;
  error: string;
}

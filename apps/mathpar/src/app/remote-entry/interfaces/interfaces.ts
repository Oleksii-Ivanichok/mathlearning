export interface CalculatorInput {
  expressionData: ExpressionData;
  isActive: boolean;
  id: number;
}
export interface ExpressionData {
  expression: string;
  moveBack?: number;
}



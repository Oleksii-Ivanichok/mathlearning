export enum ProcessStatus {
  Pending,
  Processing,
  Success,
  Error
}

export interface ProcessState {
  status: ProcessStatus;
}

export interface Process<T, V> {
  type: T;
  value: V;
}

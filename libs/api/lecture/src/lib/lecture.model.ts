export interface Lecture {
  description: string;
  id?: number;
  name: string;
  materials: Material[];
}

export interface Material {
  id?: number;
  text: string;
  type: MaterialType;
  url: string;
  lecture: Lecture;
}

export enum MaterialType {
  Text = 'TEXT',
  Video = 'VIDEO',
  Image = 'IMAGE'
}

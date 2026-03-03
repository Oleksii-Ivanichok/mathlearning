import { Profile } from '@sitedev/api/profile';

export interface School {
  id?: number;
  schoolName: string;
  schoolAddress: string;
  director?: Profile;
}

export interface Staff {
  director: Profile;
  headTeachers: Profile[];
  teachers: Profile[];
  students: Profile[];
}

export interface Class {
  id: number;
  name: string;
  students: Profile[];
}

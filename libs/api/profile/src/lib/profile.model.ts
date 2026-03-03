import { School } from '@sitedev/api/school';

export interface ProfileCreate {
  email: string;
  role: Role;
}

export interface ProfileRequest {
  directorEmail: string;
  position: Role;
}

export interface Profile {
  accountId: number;
  creationDate: Date;
  profileId: number;
  profileName: string;
  role: Role;
  school?: School;
}

export enum Role {
  Director = "Director",
  HeadTeacher = "HeadTeacher",
  Teacher = "Teacher",
  Student = "Student"
}

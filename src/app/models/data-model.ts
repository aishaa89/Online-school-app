export interface Course {
  id: number;
  name: string;
  hours: number;
  description: string;
  instructor: string;
  imageUrl: string;
  progress?: number;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  price: number;
  seats: number;
  isOnline?: boolean;
  mentor?: Mentor;
}

export interface Mentor {
  name: string;
  bio: string;
  image: string;
}

export interface CourseMaterial {
  id: number;
  title: string;
  type: 'video' | 'document' | 'quiz' | 'assignment';
  duration?: number;
  pages?: number;
  questions?: number;
  completed?: boolean;
}

export interface CourseDetail extends Course {
  materials: CourseMaterial[];
}

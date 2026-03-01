// Shared TypeScript Interfaces for Wings Attendance App

export type UserRole = 'admin' | 'teacher' | 'student';
export type AttendanceStatus = 'present' | 'absent' | 'late';

export interface User {
  id: string;
  auth_id?: string;
  role: UserRole;
  name: string;
  email: string;
  avatar_url?: string;
  division?: string;
  created_at: string;
}

export interface Group {
  id: string;
  name: string;
  description?: string;
  created_at: string;
}

export interface GroupMember {
  group_id: string;
  student_id: string;
}

export interface Course {
  id: string;
  name: string;
  description?: string;
  division?: string;
  teacher_id?: string;
  capacity: number;
  created_at: string;
  is_active: boolean;
}

export interface Enrollment {
  course_id: string;
  student_id: string;
}

export interface Session {
  id: string;
  course_id: string;
  date: string; // ISO Date string YYYY-MM-DD
  start_time: string; // HH:MM:SS
  end_time: string;
}

export interface AttendanceRecord {
  id: string;
  session_id: string;
  student_id: string;
  status: AttendanceStatus;
  marked_by?: string;
  marked_at: string;
}

export interface TeacherTimesheet {
  id: string;
  teacher_id: string;
  session_id?: string;
  date: string;
  hours: number;
  description: string;
  type: 'manual' | 'automatic';
  created_at: string;
}

// Extruded composite types for frontend convenience
export interface CourseWithTeacher extends Course {
  teacher?: User;
}

export interface SessionWithCourse extends Session {
  course?: Course;
}

export interface AttendanceWithStudent extends AttendanceRecord {
  student?: User;
}

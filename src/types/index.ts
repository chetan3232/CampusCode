export interface User {
  id: string;
  fullName: string;
  email: string;
  enrollmentNo?: string;
  role: 'STUDENT' | 'FACULTY' | 'ADMIN';
  branchId?: string;
  semester?: number;
  profileImage?: string;
  bio?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  portfolioUrl?: string;
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  abstract?: string;
  branchId: string;
  semester: number;
  categoryId?: string;
  guideId?: string;
  ownerId: string;
  visibility: 'PUBLIC' | 'PRIVATE' | 'INSTITUTION';
  status: 'PENDING' | 'REVIEWING' | 'APPROVED' | 'REJECTED';
  githubUrl?: string;
  demoUrl?: string;
  videoUrl?: string;
  license?: string;
  version: string;
  createdAt: string;
  updatedAt: string;
}

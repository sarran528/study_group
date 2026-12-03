// services/courseService.ts
import { API_BASE_URL } from '@/lib/api/base';
import { fetchJson } from '@/lib/api/request';
import type {
  Course,
  CoursePeersResponse,
  UserCourse,
  UserDashboardResponse,
} from '@/types/course';

type PageResponse<T> = {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
};

export const courseApi = {
  // Get all courses (public endpoint)
  getAllCourses: async (params: {
    page?: number;
    size?: number;
    sortBy?: string;
    sortDirection?: string;
    userId?: number;
  } = {}) => {
    const queryParams = new URLSearchParams();
    if (params.page !== undefined) queryParams.append('page', params.page.toString());
    if (params.size !== undefined) queryParams.append('size', params.size.toString());
    if (params.sortBy) queryParams.append('sortBy', params.sortBy);
    if (params.sortDirection) queryParams.append('sortDirection', params.sortDirection);
    if (params.userId) queryParams.append('userId', params.userId.toString());

    return fetchJson<PageResponse<Course>>(`${API_BASE_URL}/courses?${queryParams}`);
  },

  // Search courses (public endpoint)
  searchCourses: async (query: string, params: {
    page?: number;
    size?: number;
    userId?: number;
  } = {}) => {
    const queryParams = new URLSearchParams();
    queryParams.append('q', query);
    if (params.page !== undefined) queryParams.append('page', params.page.toString());
    if (params.size !== undefined) queryParams.append('size', params.size.toString());
    if (params.userId) queryParams.append('userId', params.userId.toString());

    return fetchJson<PageResponse<Course>>(`${API_BASE_URL}/courses/search?${queryParams}`);
  },

  // Get course by ID (public endpoint)
  getCourse: async (id: number, userId?: number) => {
    const queryParams = userId ? `?userId=${userId}` : '';
    return fetchJson<Course>(`${API_BASE_URL}/courses/${id}${queryParams}`);
  }
};

export const userCourseApi = {
  // Get user's enrolled courses (protected endpoint)
  getUserCourses: async (userId: number) => {
    const token = localStorage.getItem('token');
    return fetchJson<UserCourse[]>(`${API_BASE_URL}/user/courses?userId=${userId}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
  },

  // Enroll in course (protected endpoint)
  enrollInCourse: async (userId: number, courseId: number) => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_BASE_URL}/user/courses/${courseId}/enroll?userId=${userId}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to enroll in course: ${response.status} ${errorText}`);
    }

    return response.text();
  },

  // Drop course (protected endpoint)
  dropCourse: async (userId: number, courseId: number) => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_BASE_URL}/user/courses/${courseId}?userId=${userId}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to drop course: ${response.status} ${errorText}`);
    }

    return response.text();
  },

  // Get course peers (protected endpoint)
  getCoursePeers: async (courseId: number, userId: number) => {
    const token = localStorage.getItem('token');
    return fetchJson<CoursePeersResponse>(`${API_BASE_URL}/user/courses/peers?courseId=${courseId}&userId=${userId}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
  },

  // Get user dashboard (protected endpoint)
  getUserDashboard: async (userId: number) => {
    const token = localStorage.getItem('token');
    return fetchJson<UserDashboardResponse>(`${API_BASE_URL}/user/courses/dashboard?userId=${userId}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
  }
};

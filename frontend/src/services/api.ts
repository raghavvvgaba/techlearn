const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export interface Course {
  _id: string;
  title: string;
  description: string;
  sections: Section[];
  metadata: {
    duration: string;
    level: string;
    category: string;
    tags: string[];
  };
  createdAt: string;
}

export interface Section {
  _id: string;
  title: string;
  content: {
    history: string;
    features: string[];
    setup: {
      instructions: string;
      codeExamples: string[];
      links: string[];
    };
  };
  order: number;
}

// Get all courses
export const getCourses = async (): Promise<Course[]> => {
  const response = await fetch(`${API_BASE_URL}/api/courses`);
  if (!response.ok) {
    throw new Error('Failed to fetch courses');
  }
  return response.json();
};

// Get single course by ID
export const getCourseById = async (courseId: string): Promise<Course> => {
  const response = await fetch(`${API_BASE_URL}/api/courses/${courseId}`);
  if (!response.ok) {
    throw new Error('Failed to fetch course');
  }
  return response.json();
};

// Get sections for a course
export const getCourseSections = async (courseId: string): Promise<Section[]> => {
  const response = await fetch(`${API_BASE_URL}/api/courses/${courseId}/sections`);
  if (!response.ok) {
    throw new Error('Failed to fetch sections');
  }
  return response.json();
};

// Get single section
export const getSectionById = async (courseId: string, sectionId: string): Promise<Section> => {
  const response = await fetch(`${API_BASE_URL}/api/courses/${courseId}/sections/${sectionId}`);
  if (!response.ok) {
    throw new Error('Failed to fetch section');
  }
  return response.json();
};

// Health check
export const healthCheck = async (): Promise<{ status: string; message: string }> => {
  const response = await fetch(`${API_BASE_URL}/api/health`);
  if (!response.ok) {
    throw new Error('Health check failed');
  }
  return response.json();
};

import React from 'react';

export interface FormData {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  experience: string;
}

export interface CourseDetail {
  label: string;
  value: string;
  // Fix: Import React to resolve the 'React' namespace when using React.ReactNode
  icon: React.ReactNode;
}
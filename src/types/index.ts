export interface Tool {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface Stats {
  activeProjects: number;
  eventsProcessed: number;
  basisPoints: number;
  processingAccuracy: number;
}

export interface User {
  name: string;
}


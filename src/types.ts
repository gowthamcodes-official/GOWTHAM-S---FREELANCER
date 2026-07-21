/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  image: string;
  category: string;
  tech: string[];
  metrics: { label: string; value: string }[];
  demoUrl?: string;
  githubUrl?: string;
  featured: boolean;
  imageFit?: 'cover' | 'contain';
  isOngoing?: boolean;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
  skills: string[];
  color: string;
}

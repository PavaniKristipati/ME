/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  title: string;
  category: string;
  tech: string[];
  description: string;
  details: string[];
  demoType: 'neobank' | 'health-ai' | 'weather' | 'nocode' | 'amazon-clone';
}

export interface Education {
  institution: string;
  degree: string;
  duration: string;
  performance: string;
}

export interface Certificate {
  title: string;
  provider?: string;
  description: string;
  year?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

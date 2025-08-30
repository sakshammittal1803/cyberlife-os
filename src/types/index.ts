// Core type definitions for Cyberlife OS

export interface Agent {
  id: string;
  name: string;
  status: 'running' | 'stopped' | 'error' | 'starting';
  type: string;
  goal: string;
  stats: {
    execution_count: number;
    error_count: number;
    avg_execution_time: number;
    last_execution: string;
    cpu_usage: number;
    memory_usage: number;
  };
  logs: LogEntry[];
}

export interface Tool {
  id: string;
  name: string;
  description: string;
  category: string;
  parameters: Parameter[];
  examples: string[];
  icon?: string;
  tags: string[];
}

export interface Parameter {
  name: string;
  type: 'string' | 'number' | 'boolean' | 'file' | 'select';
  required: boolean;
  description: string;
  options?: string[];
  default?: any;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system' | 'agent';
  content: string;
  timestamp: Date;
  files?: File[];
  agent?: string;
  metadata?: Record<string, any>;
}

export interface LogEntry {
  id: string;
  timestamp: Date;
  level: 'info' | 'warn' | 'error' | 'debug';
  message: string;
  source: string;
  metadata?: Record<string, any>;
}

export interface SystemStats {
  cpu: {
    usage: number;
    cores: number;
    temperature?: number;
  };
  memory: {
    used: number;
    total: number;
    percentage: number;
  };
  disk: {
    used: number;
    total: number;
    percentage: number;
  };
  network: {
    upload: number;
    download: number;
  };
}

export interface DesktopWindow {
  id: string;
  title: string;
  component: string;
  position: { x: number; y: number };
  size: { width: number; height: number };
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
}

export interface ToolCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  tools: Tool[];
}
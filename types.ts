
export interface HistoryItem {
  id: string;
  originalUrl: string;
  transformedUrl: string;
  timestamp: number;
}

export interface TransformConfig {
  prefix: string;
}

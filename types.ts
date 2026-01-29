
export interface RateLimiter {
  id: string;
  title: string;
  subtitle: string;
  iconName: string;
  diagnosis: string;
  fix: string;
  constraints: string[];
  scaleDown: string;
  scaleUp: string;
}

export interface Heuristic {
  id: string;
  name: string;
  rule: string;
  description: string;
}

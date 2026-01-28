
export interface Landmark {
  id: number;
  title: string;
  image: string;
  description: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

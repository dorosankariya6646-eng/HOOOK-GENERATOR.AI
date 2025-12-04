export interface User {
  email: string;
  isAuthenticated: boolean;
}

export interface HookParams {
  topic: string;
  category: string;
  ageGroup: string;
  videoType: string;
  platform: string;
  length: string;
  language: string;
}

export interface GeneratedHook {
  id: string;
  text: string;
  type: 'emotional' | 'curiosity' | 'pattern-interrupt' | 'viral';
  timestamp: number;
}

export type ViewState = 'generator' | 'history' | 'saved';

export const CATEGORIES = [
  "AI", "Future Machines", "Technologies", "School", "Agriculture", 
  "Electrical", "Girls / Women", "Educational", "India", "Psychology", 
  "Business", "Job & Career", "Finance", "Motivation", "Marketing", 
  "Startups", "Social Media", "Entertainment", "Custom"
];

export const AGE_GROUPS = [
  "Kids (5–12)", "Teens (13–19)", "Youth (20–35)", "Adults (35–60)", "Seniors (60+)"
];

export const VIDEO_TYPES = [
  "Short", "Medium", "Long", "Reels", "YouTube Short", "TikTok style"
];

export const PLATFORMS = [
  "YouTube", "Instagram", "Snapchat", "Twitter", "Facebook", "TikTok", "LinkedIn", "Custom"
];

export const LENGTHS = [
  "Mini (0–10 sec)", "Short (10–30 sec)", "Medium (30–60 sec)", "Long (60+ sec)"
];

export const LANGUAGES = [
  "Hinglish", "Hindi", "Gujarati", "English"
];
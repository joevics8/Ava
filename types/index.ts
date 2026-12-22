export type Plan = 'free' | 'premium';
export type ReproductiveGoal = 'track' | 'prevent' | 'conceive' | 'understand';
export type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'active';
export type MessageCategory = 'LOG' | 'RETRIEVAL' | 'CONVERSATION' | 'IMAGE';
export type LogCategory = 'symptom' | 'cycle' | 'insight' | 'sexual' | 'mood' | 'test' | 'chat' | 'bbt' | 'mucus';
export type CyclePhase = 'menstrual' | 'follicular' | 'ovulation' | 'luteal';

export interface AvaUser {
  id: string;
  telegram_id: number;
  name: string | null;
  age: number | null;
  height: number | null;
  weight: number | null;
  reproductive_goal: ReproductiveGoal | null;
  country: string | null;
  /** Region picked when `country` wasn't recognised (lib/ava/countries.ts RegionId). */
  food_region?: string | null;
  timezone?: string;
  food_profile_step: number;
  food_profile: FoodProfile | null;
  affirmations_enabled: boolean;
  activity_level: ActivityLevel | null;
  birth_control: string | null;
  conditions: string[] | null;
  onboarding_complete: boolean;
  onboarding_step: number;
  plan: Plan;
  email: string | null;
  created_at: string;
  mode?: 'cycle' | 'pregnant';
  pregnancy_start_date?: string | null;
  premium_expires_at?: string | null;
  referral_code?: string | null;
  referred_by?: string | null;
}

export interface CycleData {
  id: string;
  user_id: string;
  period_start_dates: string[];
  avg_cycle_length: number | null;
  period_duration: number | null;
  next_period_start: string | null;
  next_period_end: string | null;
  next_ovulation_start: string | null;
  next_ovulation_end: string | null;
  confidence_pct: number | null;
  // Daily "is your period out?" check state (see lib/ava/period.ts)
  period_check_for?: string | null;
  period_check_last_asked?: string | null;
  period_check_unanswered?: number | null;
  period_check_answered_on?: string | null;
  // The period start date she confirmed is still her latest (silences the "may be out of date" line)
  last_period_confirmed_for?: string | null;
  updated_at: string;
}

// Collected one question at a time via the "Tell Ava about my diet" flow
// (/foods → 🔟). All fields optional/free-text — this is used to tailor
// AI-generated food suggestions, never validated against a fixed list.
export interface FoodProfile {
  diet?: string;
  favourites?: string;
  breakfast?: string;
  avoid?: string;
  allergies?: string;
  budget?: string;
  meals_per_day?: string;
  cooking?: string;
  /** Foods she said helped, newest first (set by the "Did this help?" buttons). */
  worked?: string[];
  /** Foods she said did not help. */
  unhelpful?: string[];
  /** Foods named in the last suggestion, waiting for her answer. */
  last_suggested?: string[];
}

export interface ChatTurn {
  role: 'user' | 'model';
  content: string;
}

export interface MemoryLog {
  id: string;
  user_id: string;
  category: LogCategory;
  summary: string;
  logged_at: string;
  event_date?: string | null; // when it happened (YYYY-MM-DD)
  cycle_day?: number | null;  // cycle day on event_date, when known
  detail?: string | null;     // her own words (user-sourced rows)
  source?: 'user' | 'ava';    // 'ava' = Ava's own note, not something she said
}

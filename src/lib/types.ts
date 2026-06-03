export type Intensity = "gentle" | "standard" | "savage";

export type RoastResponse = {
  headline: string;
  roast: string;
  realityCheck: string;
  shipPlan: string[];
  roastScore: number;
  shipScore: number;
  verdict: string;
};

export type RoastRequest = {
  idea: string;
  intensity: Intensity;
  participantName?: string;
};

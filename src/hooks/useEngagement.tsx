import { createContext, useContext, useState, useCallback, useEffect, ReactNode } from "react";

export type Role = "volunteer" | "partner" | "donor" | "intern" | "";
export type Interest = "education" | "health" | "youth" | "policy" | "other" | "";
export type Involvement = "field" | "remote" | "funding" | "collab" | "";
export type Availability = "immediate" | "weekly" | "monthly" | "flexible" | "";

export interface QuestionnaireData {
  role: Role;
  name: string;
  contact: string;
  email: string;
  interests: Interest[];
  involvement: Involvement;
  availability: Availability;
  programPrefill?: string;
  submittedAt?: string;
}

interface EngagementCtx {
  // Questionnaire modal
  questionnaireOpen: boolean;
  openQuestionnaire: (prefill?: { role?: Role; program?: string }) => void;
  closeQuestionnaire: () => void;
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  // Program detail modal
  activeProgram: string | null;
  openProgram: (id: string) => void;
  closeProgram: () => void;
  // Story detail modal
  activeStory: number | null;
  openStory: (i: number) => void;
  closeStory: () => void;
  // Impact story modal
  activeImpact: string | null;
  openImpact: (id: string) => void;
  closeImpact: () => void;
  // Submission data
  lastSubmission: QuestionnaireData | null;
}

const Ctx = createContext<EngagementCtx | null>(null);

export function EngagementProvider({ children }: { children: ReactNode }) {
  const [questionnaireOpen, setQuestionnaireOpen] = useState(false);
  const [prefill, setPrefill] = useState<{ role?: Role; program?: string }>({});
  const [activeProgram, setActiveProgram] = useState<string | null>(null);
  const [activeStory, setActiveStory] = useState<number | null>(null);
  const [activeImpact, setActiveImpact] = useState<string | null>(null);
  const [lastSubmission, setLastSubmission] = useState<QuestionnaireData | null>(null);

  const openQuestionnaire = useCallback((p: { role?: Role; program?: string } = {}) => {
    setPrefill(p);
    setQuestionnaireOpen(true);
  }, []);

  void prefill; // available for future prefill wiring

  const closeQuestionnaire = useCallback(() => {
    setQuestionnaireOpen(false);
    setPrefill({});
  }, []);

  const openProgram = useCallback((id: string) => setActiveProgram(id), []);
  const closeProgram = useCallback(() => setActiveProgram(null), []);
  const openStory = useCallback((i: number) => setActiveStory(i), []);
  const closeStory = useCallback(() => setActiveStory(null), []);
  const openImpact = useCallback((id: string) => setActiveImpact(id), []);
  const closeImpact = useCallback(() => setActiveImpact(null), []);

  // Expose submission via a global event the questionnaire can dispatch
  useEffect(() => {
    if (typeof window !== "undefined") {
      (window as any).__ebuSetSubmission = (data: QuestionnaireData) => setLastSubmission(data);
    }
  }, [setLastSubmission]);

  return (
    <Ctx.Provider
      value={{
        questionnaireOpen,
        openQuestionnaire,
        closeQuestionnaire,
        activeProgram,
        openProgram,
        closeProgram,
        activeStory,
        openStory,
        closeStory,
        activeImpact,
        openImpact,
        closeImpact,
        lastSubmission,
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

export function useEngagement() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useEngagement must be inside EngagementProvider");
  return ctx;
}

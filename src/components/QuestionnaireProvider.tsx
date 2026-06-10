import { createContext, useContext, useState, ReactNode, useCallback } from "react";

export type InvolvementStep = "role" | "info" | "interest" | "type" | "availability" | "success";

export type QuestionnaireData = {
  role: string;
  name: string;
  email: string;
  whatsapp: string;
  interests: string[];
  involvementType: string;
  availability: string;
  message: string;
};

export const defaultData: QuestionnaireData = {
  role: "",
  name: "",
  email: "",
  whatsapp: "",
  interests: [],
  involvementType: "",
  availability: "",
  message: "",
};

export type OpenOptions = {
  prefill?: Partial<QuestionnaireData>;
  startStep?: InvolvementStep;
  contextLabel?: string;
};

type QuestionnaireCtx = {
  open: boolean;
  data: QuestionnaireData;
  startStep: InvolvementStep;
  contextLabel: string;
  openQuestionnaire: (opts?: OpenOptions) => void;
  close: () => void;
  update: (patch: Partial<QuestionnaireData>) => void;
  replaceData: (d: QuestionnaireData) => void;
  reset: () => void;
};

const Ctx = createContext<QuestionnaireCtx | undefined>(undefined);

export function QuestionnaireProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState<QuestionnaireData>(defaultData);
  const [startStep, setStartStep] = useState<InvolvementStep>("role");
  const [contextLabel, setContextLabel] = useState<string>("");

  const openQuestionnaire = useCallback((opts?: OpenOptions) => {
    setData({ ...defaultData, ...(opts?.prefill ?? {}) });
    setStartStep(opts?.startStep ?? (opts?.prefill?.role ? "interest" : "role"));
    setContextLabel(opts?.contextLabel ?? "");
    setOpen(true);
    document.body.style.overflow = "hidden";
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    document.body.style.overflow = "";
  }, []);

  const update = useCallback((patch: Partial<QuestionnaireData>) => {
    setData((d) => ({ ...d, ...patch }));
  }, []);

  const replaceData = useCallback((d: QuestionnaireData) => setData(d), []);

  const reset = useCallback(() => {
    setData(defaultData);
    setStartStep("role");
    setContextLabel("");
  }, []);

  return (
    <Ctx.Provider
      value={{ open, data, startStep, contextLabel, openQuestionnaire, close, update, replaceData, reset }}
    >
      {children}
    </Ctx.Provider>
  );
}

export function useQuestionnaire() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useQuestionnaire must be used within QuestionnaireProvider");
  return ctx;
}

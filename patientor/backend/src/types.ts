import { z } from "zod";

export interface Diagnosis {
  code: string;
  name: string;
  latin?: string;
};

export const Gender = {
  Male: "male",
  Female: "female",
  Other: "other"
} as const;

export type Gender = typeof Gender[keyof typeof Gender];

export const isGender = (param: string): param is Gender => {
  return Object.values<string>(Gender).includes(param);
};

export const NewPatientSchema = z.object({
  name: z.string(),
  dateOfBirth: z.iso.date(),
  ssn: z.string(),
  gender: z.string().refine(isGender, { error: "Invalid gender" }),
  occupation: z.string()
});

export type NewPatient = z.infer<typeof NewPatientSchema>;

export interface Patient extends NewPatient {
  id: string;
};

export type NonSensitivePatient = Omit<Patient, "ssn">;

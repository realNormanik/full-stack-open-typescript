import { v1 as uuid } from "uuid";
import patientData from "../../data/patients.ts";
import type { Entry, NewEntry, NewPatient, NonSensitivePatient, Patient } from "../types.ts";

const patients: Patient[] = patientData;

const getNonSensitivePatients = (): NonSensitivePatient[] => {
  return patients.map(({ id, name, dateOfBirth, gender, occupation }) => ({
    id,
    name,
    dateOfBirth,
    gender,
    occupation
  }));
};

const addPatient = (newPatient: NewPatient): Patient => {
  const patient: Patient = {
    id: uuid(),
    entries: [],
    ...newPatient
  };

  patients.push(patient);
  return patient;
};

const findById = (id: string): Patient | undefined => {
  return patients.find(patient => patient.id === id);
};

const addEntry = (patient: Patient, newEntry: NewEntry): Entry => {
  const entry: Entry = {
    id: uuid(),
    ...newEntry
  };

  patient.entries.push(entry);
  return entry;
};

export default {
  getNonSensitivePatients,
  findById,
  addPatient,
  addEntry
};

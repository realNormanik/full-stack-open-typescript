import express from "express";
import type { Request, Response } from "express";
import patientService from "../services/patientService.ts";
import { errorMiddleware, newEntryParser, newPatientParser } from "../middleware.ts";
import type { Entry, NewEntry, NewPatient, NonSensitivePatient, Patient } from "../types.ts";

const router = express.Router();

router.get("/", (_req, res: Response<NonSensitivePatient[]>) => {
  res.send(patientService.getNonSensitivePatients());
});

router.get("/:id", (req, res: Response<Patient | { error: string }>) => {
  const patient = patientService.findById(req.params.id);

  if (patient) {
    res.send(patient);
  } else {
    res.status(404).send({ error: "Patient not found" });
  }
});

router.post("/", newPatientParser, (req: Request<unknown, unknown, NewPatient>, res: Response<Patient>) => {
  const addedPatient = patientService.addPatient(req.body);
  res.json(addedPatient);
});

router.post("/:id/entries", newEntryParser, (req: Request<{ id: string }, unknown, NewEntry>, res: Response<Entry | { error: string }>) => {
  const patient = patientService.findById(req.params.id);

  if (!patient) {
    res.status(404).send({ error: "Patient not found" });
    return;
  }

  const addedEntry = patientService.addEntry(patient, req.body);
  res.json(addedEntry);
});

router.use(errorMiddleware);

export default router;

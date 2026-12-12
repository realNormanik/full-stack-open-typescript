import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { Avatar, Box, Button, CircularProgress, Stack, Typography } from "@mui/material";
import MaleIcon from "@mui/icons-material/Male";
import FemaleIcon from "@mui/icons-material/Female";
import TransgenderIcon from "@mui/icons-material/Transgender";
import PersonOutlineRoundedIcon from "@mui/icons-material/PersonOutlineRounded";

import { Patient, Diagnosis, Gender, EntryFormValues } from "../../types";
import EntryDetails from "../EntryDetails";
import AddEntryForm from "../AddEntryForm";
import patientService from "../../services/patients";

const GenderIcon = ({ gender }: { gender: Gender }) => {
  switch (gender) {
    case Gender.Male:
      return <MaleIcon />;
    case Gender.Female:
      return <FemaleIcon />;
    default:
      return <TransgenderIcon />;
  };
};

const getInitials = (name: string): string =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

interface Props {
  diagnoses: Diagnosis[];
};

const PatientPage = ({ diagnoses }: Props) => {
  const { id } = useParams<{ id: string }>();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [error, setError] = useState<string>();
  const [formOpen, setFormOpen] = useState<boolean>(false);
  const [formError, setFormError] = useState<string>();

  useEffect(() => {
    if (!id) return;

    const fetchPatient = async () => {
      try {
        setError(undefined);
        const fetched = await patientService.getOne(id);
        setPatient(fetched);
      } catch {
        setPatient(null);
        setError("Patient not found");
      };
    };
    void fetchPatient();
  }, [id]);

  const submitNewEntry = async (values: EntryFormValues) => {
    if (!patient) return;

    try {
      const entry = await patientService.addEntry(patient.id, values);
      setPatient({ ...patient, entries: patient.entries.concat(entry) });
      setFormOpen(false);
      setFormError(undefined);
    } catch (e: unknown) {
      if (axios.isAxiosError(e)) {
        const data: unknown = e.response?.data;
        if (typeof data === "string") {
          setFormError(data.replace("Something went wrong. Error: ", ""));
        } else if (data && typeof data === "object" && "error" in data) {
          setFormError(JSON.stringify(data.error));
        } else {
          setFormError("Unrecognized axios error");
        };
      } else {
        setFormError("Unknown error");
      };
    };
  };

  if (error) {
    return <Typography>{error}</Typography>;
  };

  if (!patient) {
    return (
      <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
        <CircularProgress size={22} />
        <Typography variant="body1">Loading...</Typography>
      </Stack>
    );
  };

  return (
    <div>
      {/* Patient information */}
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Avatar
          sx={{
            width: 90,
            height: 90,
            flexShrink: 0,
            bgcolor: "action.selected",
            color: "primary.main",
            fontSize: "2rem",
            fontWeight: 700,
          }}
        >
          {getInitials(patient.name) || <PersonOutlineRoundedIcon />}
        </Avatar>

        <Box>
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <Typography variant="h5">{patient.name}</Typography>
            <GenderIcon gender={patient.gender} />
          </Stack>

          <Typography variant="body2" color="text.secondary">
            SSN: {patient.ssn}
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Occupation: {patient.occupation}
          </Typography>
        </Box>
      </Stack>

      {formOpen ? (
        <AddEntryForm
          diagnoses={diagnoses}
          onSubmit={submitNewEntry}
          onCancel={() => {
            setFormOpen(false);
            setFormError(undefined);
          }}
          error={formError}
        />
      ) : (
        <Button
          variant="contained"
          color="primary"
          sx={{ marginTop: "2rem" }}
          onClick={() => setFormOpen(true)}
        >
          Add New Entry
        </Button>
      )}

      <h3>Entries</h3>

      <div>
        {patient.entries.map((entry) => (
          <EntryDetails key={entry.id} entry={entry} diagnoses={diagnoses} />
        ))}
      </div>
    </div>
  );
};

export default PatientPage;

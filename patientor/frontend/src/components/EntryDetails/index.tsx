import { Card, CardContent } from "@mui/material";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import WorkIcon from "@mui/icons-material/Work";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";

import { Entry, Diagnosis } from "../../types";
import HealthRatingBar from "../HealthRatingBar";

const assertNever = (value: never): never => {
  throw new Error(`Unhandled discriminated union member: ${JSON.stringify(value)}`);
};

interface Props {
  entry: Entry;
  diagnoses: Diagnosis[];
};

const headerStyle = { display: "flex", alignItems: "center", gap: "10px" };

const EntryDetails = ({ entry, diagnoses }: Props) => {
  const diagnosisList = entry.diagnosisCodes && (
    <ul>
      {entry.diagnosisCodes.map((code) => (
        <li key={code}>
          {code} {diagnoses.find((d) => d.code === code)?.name}
        </li>
      ))}
    </ul>
  );

  switch (entry.type) {
    case "Hospital":
      return (
        <Card variant="outlined" style={{ marginBottom: "1em" }}>
          <CardContent>
            <p style={headerStyle}>
              <strong>{entry.date}</strong> <LocalHospitalIcon />
            </p>
            <p>{entry.description}</p>
            {diagnosisList}
            <p>
              <em>Discharge:</em> {entry.discharge.date} - {entry.discharge.criteria}
            </p>
            <p>diagnose by {entry.specialist}</p>
          </CardContent>
        </Card>
      );
    case "OccupationalHealthcare":
      return (
        <Card variant="outlined" style={{ marginBottom: "1em" }}>
          <CardContent>
            <p style={headerStyle}>
              <strong>{entry.date}</strong> <WorkIcon /> <strong>{entry.employerName}</strong>
            </p>
            <p>{entry.description}</p>
            {diagnosisList}
            {entry.sickLeave && (
              <p>
                <em>Sick leave:</em> {entry.sickLeave.startDate} – {entry.sickLeave.endDate}
              </p>
            )}
            <p>diagnose by {entry.specialist}</p>
          </CardContent>
        </Card>
      );
    case "HealthCheck":
      return (
        <Card variant="outlined" style={{ marginBottom: "1em" }}>
          <CardContent>
            <p style={headerStyle}>
              <strong>{entry.date}</strong> <MedicalServicesIcon /> <strong>Health Check</strong>
            </p>
            <p>{entry.description}</p>
            <HealthRatingBar rating={entry.healthCheckRating} showText={false} />
            {diagnosisList}
            <p>diagnose by {entry.specialist}</p>
          </CardContent>
        </Card>
      );
    default:
      return assertNever(entry);
  };
};

export default EntryDetails;

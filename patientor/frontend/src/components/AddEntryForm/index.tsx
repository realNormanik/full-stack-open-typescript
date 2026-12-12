import { useState, SyntheticEvent } from "react";
import { Button, Checkbox, ListItemText, MenuItem, TextField } from "@mui/material";

import { Diagnosis, Entry, EntryFormValues, HealthCheckRating } from "../../types";

interface Props {
  diagnoses: Diagnosis[];
  onSubmit: (values: EntryFormValues) => void;
  onCancel: () => void;
  error?: string;
};

const ratingOptions = Object.values(HealthCheckRating).filter(
  (v): v is HealthCheckRating => typeof v === "number"
);

const textFieldStyles = {
  mb: 2,
  "& .MuiInputLabel-root": {
    lineHeight: "1.7em"
  },
  "& .MuiInputBase-input": {
    padding: "11px 14px"
  }
};

const entryTypes: Entry["type"][] = ["HealthCheck", "Hospital", "OccupationalHealthcare"];

const AddEntryForm = ({ diagnoses, onSubmit, onCancel, error }: Props) => {
  const [type, setType] = useState<Entry["type"]>("HealthCheck");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [specialist, setSpecialist] = useState("");
  const [diagnosisCodes, setDiagnosisCodes] = useState<string[]>([]);
  const [healthCheckRating, setHealthCheckRating] = useState<HealthCheckRating>(
    HealthCheckRating.Healthy
  );
  const [dischargeDate, setDischargeDate] = useState("");
  const [dischargeCriteria, setDischargeCriteria] = useState("");
  const [employerName, setEmployerName] = useState("");
  const [sickLeaveStart, setSickLeaveStart] = useState("");
  const [sickLeaveEnd, setSickLeaveEnd] = useState("");

  const addEntry = (event: SyntheticEvent) => {
    event.preventDefault();

    const codes = diagnosisCodes;

    const base = {
      description,
      date,
      specialist,
      ...(codes.length > 0 ? { diagnosisCodes: codes } : {}),
    };

    switch (type) {
      case "HealthCheck":
        onSubmit({
          ...base,
          type,
          healthCheckRating,
        });
        break;
      case "Hospital":
        onSubmit({
          ...base,
          type,
          discharge: { date: dischargeDate, criteria: dischargeCriteria },
        });
        break;
      case "OccupationalHealthcare":
        onSubmit({
          ...base,
          type,
          employerName,
          ...(sickLeaveStart || sickLeaveEnd
            ? { sickLeave: { startDate: sickLeaveStart, endDate: sickLeaveEnd } }
            : {}),
        });
        break;
    };
  };

  const field = (
    label: string,
    value: string,
    setValue: (value: string) => void,
    isDate = false
  ) => (
    <TextField
      label={label}
      type={isDate ? "date" : "text"}
      slotProps={isDate ? { inputLabel: { shrink: true } } : undefined}
      fullWidth
      sx={textFieldStyles}
      value={value}
      onChange={({ target }) => setValue(target.value)}
    />
  );

  return (
    <div style={{ marginTop: "2rem" }}>
      <h3>New entry</h3>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <form onSubmit={addEntry}>
      <TextField
        select
        label="Type"
        fullWidth
        sx={textFieldStyles}
        value={type}
        onChange={({ target }) => setType(target.value as Entry["type"])}
      >
        {entryTypes.map((t) => (
          <MenuItem key={t} value={t}>{t}</MenuItem>
        ))}
      </TextField>
      {field("Description", description, setDescription)}
      {field("Date", date, setDate, true)}
      {field("Specialist", specialist, setSpecialist)}
      <TextField
        select
        label="Diagnosis codes"
        fullWidth
        sx={textFieldStyles}
        value={diagnosisCodes}
        onChange={({ target }) =>
          setDiagnosisCodes(
            typeof target.value === "string" ? target.value.split(",") : target.value
          )
        }
        slotProps={{
          select: { multiple: true, renderValue: (selected) => (selected as string[]).join(", ") },
        }}
      >
        {diagnoses.map((d) => (
          <MenuItem key={d.code} value={d.code}>
            <Checkbox checked={diagnosisCodes.indexOf(d.code) > -1} />
            <ListItemText primary={`${d.code} - ${d.name}`} />
          </MenuItem>
        ))}
      </TextField>
      {type === "HealthCheck" && (
        <TextField
          select
          label="Healthcheck rating"
          fullWidth
          sx={textFieldStyles}
          value={healthCheckRating}
          onChange={({ target }) => setHealthCheckRating(Number(target.value))}
        >
          {ratingOptions.map((r) => (
            <MenuItem key={r} value={r}>
              {r} - {HealthCheckRating[r]}
            </MenuItem>
          ))}
        </TextField>
      )}
      {type === "Hospital" && (
        <>
          {field("Discharge date", dischargeDate, setDischargeDate, true)}
          {field("Discharge criteria", dischargeCriteria, setDischargeCriteria)}
        </>
      )}
      {type === "OccupationalHealthcare" && (
        <>
          {field("Employer name", employerName, setEmployerName)}
          {field("Sick leave start date", sickLeaveStart, setSickLeaveStart, true)}
          {field("Sick leave end date", sickLeaveEnd, setSickLeaveEnd, true)}
        </>
      )}
        <div style={{ overflow: "hidden" }}>
        <Button
          color="error"
          variant="contained"
          style={{ float: "left" }}
          type="button"
          onClick={onCancel}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          variant="contained"
          color="primary"
          style={{ float: "right" }}
        >
          Add
        </Button>
        </div>
      </form>
    </div>
  );
};

export default AddEntryForm;

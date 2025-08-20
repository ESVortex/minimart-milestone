import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Paper, Stack, TextField, Button, Typography } from "@mui/material";
import { Select } from "antd";
import {
  listManagers,
  getEmployee,
  createEmployee,
  updateEmployee,
} from "../api";

const empty = { firstName: "", lastName: "", position: "", managerId: "" };

export default function EmployeeForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const [form, setForm] = useState(empty);
  const [managers, setManagers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    listManagers().then(({ data }) => setManagers(data)); // includes storeName for labels
    if (isEdit) getEmployee(id).then(({ data }) => setForm(data));
  }, [id, isEdit]);

  const onSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      managerId: form.managerId ? Number(form.managerId) : null,
    };
    if (isEdit) await updateEmployee(id, payload);
    else await createEmployee(payload);
    navigate("/employees");
  };

  return (
    <Paper component="form" onSubmit={onSubmit} sx={{ p: 3, maxWidth: 640 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>
        {isEdit ? "Edit" : "New"} Employee
      </Typography>
      <Stack spacing={2}>
        <TextField
          label="First name"
          value={form.firstName}
          onChange={(e) =>
            setForm((f) => ({ ...f, firstName: e.target.value }))
          }
          required
        />
        <TextField
          label="Last name"
          value={form.lastName}
          onChange={(e) => setForm((f) => ({ ...f, lastName: e.target.value }))}
          required
        />
        <TextField
          label="Position"
          value={form.position}
          onChange={(e) => setForm((f) => ({ ...f, position: e.target.value }))}
        />
        <div>
          <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
            Manager
          </Typography>
          <Select
            allowClear
            size="large"
            style={{ width: "100%" }}
            value={form.managerId ?? undefined}
            onChange={(v) => setForm((f) => ({ ...f, managerId: v }))}
            placeholder="Select a manager"
            options={managers.map((m) => ({
              value: m.managerId,
              label: `${m.firstName} ${m.lastName}${
                m.storeName ? ` — ${m.storeName}` : ""
              }`,
            }))}
          />
        </div>
        <Stack direction="row" spacing={1}>
          <Button type="submit" variant="contained">
            Save
          </Button>
          <Button variant="outlined" onClick={() => navigate(-1)}>
            Cancel
          </Button>
        </Stack>
      </Stack>
    </Paper>
  );
}

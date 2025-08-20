import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Paper, Stack, TextField, Button, Typography } from "@mui/material";
import { Select } from "antd";
import { getManager, createManager, updateManager, listStores } from "../api";

const empty = { firstName: "", lastName: "", storeId: "" };

export default function ManagerForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const [form, setForm] = useState(empty);
  const [stores, setStores] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    listStores().then(({ data }) => setStores(data));
    if (isEdit) getManager(id).then(({ data }) => setForm(data));
  }, [id, isEdit]);

  const onSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      storeId: form.storeId ? Number(form.storeId) : null,
    };
    if (isEdit) await updateManager(id, payload);
    else await createManager(payload);
    navigate("/managers");
  };

  return (
    <Paper component="form" onSubmit={onSubmit} sx={{ p: 3, maxWidth: 640 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>
        {isEdit ? "Edit" : "New"} Manager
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
        <div>
          <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
            Store
          </Typography>
          <Select
            allowClear
            size="large"
            style={{ width: "100%" }}
            value={form.storeId ?? undefined}
            onChange={(v) => setForm((f) => ({ ...f, storeId: v }))}
            placeholder="Select a store"
            options={stores.map((s) => ({ value: s.storeId, label: s.name }))}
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

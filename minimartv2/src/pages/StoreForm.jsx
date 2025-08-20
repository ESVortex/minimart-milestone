import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Paper, Stack, TextField, Button, Typography } from "@mui/material";
import { getStore, createStore, updateStore } from "../api";

const empty = { name: "", address: "" };

export default function StoreForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (isEdit) getStore(id).then(({ data }) => setForm(data));
  }, [id, isEdit]);
  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (isEdit) await updateStore(id, form);
      else await createStore(form);
      navigate("/stores");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Paper component="form" onSubmit={onSubmit} sx={{ p: 3, maxWidth: 640 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>
        {isEdit ? "Edit" : "New"} Store
      </Typography>
      <Stack spacing={2}>
        <TextField
          name="name"
          label="Name"
          value={form.name}
          onChange={onChange}
          required
        />
        <TextField
          name="address"
          label="Address"
          value={form.address}
          onChange={onChange}
        />
        <Stack direction="row" spacing={1}>
          <Button type="submit" variant="contained" disabled={saving}>
            {saving ? "Saving…" : "Save"}
          </Button>
          <Button variant="outlined" onClick={() => navigate(-1)}>
            Cancel
          </Button>
        </Stack>
      </Stack>
    </Paper>
  );
}

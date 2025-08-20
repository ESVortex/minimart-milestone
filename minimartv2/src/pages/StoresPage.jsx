import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Stack, TextField, Button } from "@mui/material";
import { Table, Space, Popconfirm, message } from "antd";
import { listStores, deleteStore } from "../api";
import { ensureArray } from "../utils/ensureArray";

export default function StoresPage() {
  const [rows, setRows] = useState([]);
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const load = async () => {
    try {
      setLoading(true);
      const { data } = await listStores();
      setRows(ensureArray(data));
    } catch (e) {
      console.error("GET /stores failed:", e);
      message.error("Could not load stores");
      setRows([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const filtered = ensureArray(rows).filter((s) =>
    [s.name, s.address].some((v) => v?.toLowerCase().includes(q.toLowerCase()))
  );

  const columns = [
    { title: "Name", dataIndex: "name" },
    { title: "Address", dataIndex: "address" },
    {
      title: "Actions",
      align: "right",
      render: (_, r) => (
        <Space>
          <Button
            size="small"
            variant="outlined"
            onClick={() => navigate(`/stores/edit/${r.storeId}`)}
          >
            Edit
          </Button>
          <Popconfirm
            title="Delete store?"
            onConfirm={async () => {
              await deleteStore(r.storeId);
              message.success("Deleted");
              load();
            }}
          >
            <Button size="small" color="error" variant="outlined">
              Delete
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Stack spacing={2}>
      <Stack direction="row" justifyContent="space-between">
        <TextField
          size="small"
          label="Search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          sx={{ width: 320 }}
        />
        <Button variant="contained" onClick={() => navigate("/stores/new")}>
          + New
        </Button>
      </Stack>

      <Table
        rowKey="storeId"
        loading={loading}
        columns={columns}
        dataSource={filtered}
        pagination={{ pageSize: 10 }}
      />
    </Stack>
  );
}

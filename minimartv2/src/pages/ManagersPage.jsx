import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Stack, TextField } from "@mui/material";
import { Table, Space, Popconfirm, message } from "antd";
import { listManagers, deleteManager } from "../api";
import { ensureArray } from "../utils/ensureArray";

export default function ManagersPage() {
  const [rows, setRows] = useState([]);
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const load = async () => {
    try {
      setLoading(true);
      const { data } = await listManagers(); // should call /managers?include=store
      setRows(ensureArray(data));
    } catch (e) {
      console.error("GET /managers failed:", e);
      message.error("Could not load managers");
      setRows([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const filtered = ensureArray(rows).filter((m) =>
    [m.firstName, m.lastName, m.storeName].some((v) =>
      v?.toLowerCase().includes(q.toLowerCase())
    )
  );

  const columns = [
    { title: "First", dataIndex: "firstName" },
    { title: "Last", dataIndex: "lastName" },
    { title: "Store", dataIndex: "storeName" },
    {
      title: "Actions",
      align: "right",
      render: (_, r) => (
        <Space>
          <Button
            size="small"
            variant="outlined"
            onClick={() => navigate(`/managers/edit/${r.managerId}`)}
          >
            Edit
          </Button>
          <Popconfirm
            title="Delete manager?"
            onConfirm={async () => {
              await deleteManager(r.managerId);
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
        <Button variant="contained" onClick={() => navigate("/managers/new")}>
          + New
        </Button>
      </Stack>
      <Table
        rowKey="managerId"
        loading={loading}
        columns={columns}
        dataSource={filtered}
        pagination={{ pageSize: 10 }}
      />
    </Stack>
  );
}

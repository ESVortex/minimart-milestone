import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Stack, TextField } from "@mui/material";
import { Table, Space, Popconfirm, message } from "antd";
import { listEmployees, deleteEmployee } from "../api";
import { ensureArray } from "../utils/ensureArray";

export default function EmployeesPage() {
  const [rows, setRows] = useState([]);
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const load = async () => {
    try {
      setLoading(true);
      const { data } = await listEmployees(); // should call /employees?include=manager
      setRows(ensureArray(data));
    } catch (e) {
      console.error("GET /employees failed:", e);
      message.error("Could not load employees");
      setRows([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const filtered = ensureArray(rows).filter((e) =>
    [e.firstName, e.lastName, e.position, e.managerName, e.storeName].some(
      (v) => v?.toLowerCase?.().includes(q.toLowerCase())
    )
  );

  const columns = [
    { title: "First", dataIndex: "firstName" },
    { title: "Last", dataIndex: "lastName" },
    { title: "Position", dataIndex: "position" },
    { title: "Manager", dataIndex: "managerName" },
    { title: "Store", dataIndex: "storeName" },
    {
      title: "Actions",
      align: "right",
      render: (_, r) => (
        <Space>
          <Button
            size="small"
            variant="outlined"
            onClick={() => navigate(`/employees/edit/${r.employeeId}`)}
          >
            Edit
          </Button>
          <Popconfirm
            title="Delete employee?"
            onConfirm={async () => {
              await deleteEmployee(r.employeeId);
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
        <Button variant="contained" onClick={() => navigate("/employees/new")}>
          + New
        </Button>
      </Stack>

      <Table
        rowKey="employeeId"
        loading={loading}
        columns={columns}
        dataSource={filtered}
        pagination={{ pageSize: 10 }}
      />
    </Stack>
  );
}

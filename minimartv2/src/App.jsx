import React from "react";
import { Routes, Route, Link, Navigate } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Container,
  Button,
  Stack,
  Typography,
} from "@mui/material";
import StoresPage from "./pages/StoresPage.jsx";
import StoreForm from "./pages/StoreForm.jsx";
import ManagersPage from "./pages/ManagersPage.jsx";
import ManagerForm from "./pages/ManagerForm.jsx";
import EmployeesPage from "./pages/EmployeesPage.jsx";
import EmployeeForm from "./pages/EmployeeForm.jsx";

export default function App() {
  return (
    <>
      <AppBar position="static">
        <Toolbar sx={{ gap: 2 }}>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            MiniMart
          </Typography>
          <Stack direction="row" spacing={1}>
            <Button color="inherit" component={Link} to="/stores">
              Stores
            </Button>
            <Button color="inherit" component={Link} to="/managers">
              Managers
            </Button>
            <Button color="inherit" component={Link} to="/employees">
              Employees
            </Button>
          </Stack>
        </Toolbar>
      </AppBar>

      <Container sx={{ py: 3 }}>
        <Routes>
          <Route path="/" element={<Navigate to="/stores" replace />} />
          <Route path="/stores" element={<StoresPage />} />
          <Route path="/stores/new" element={<StoreForm />} />
          <Route path="/stores/edit/:id" element={<StoreForm />} />

          <Route path="/managers" element={<ManagersPage />} />
          <Route path="/managers/new" element={<ManagerForm />} />
          <Route path="/managers/edit/:id" element={<ManagerForm />} />

          <Route path="/employees" element={<EmployeesPage />} />
          <Route path="/employees/new" element={<EmployeeForm />} />
          <Route path="/employees/edit/:id" element={<EmployeeForm />} />

          <Route path="*" element={<Navigate to="/stores" replace />} />
        </Routes>
      </Container>
    </>
  );
}

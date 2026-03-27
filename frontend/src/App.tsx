import { Toaster } from "sonner";
import { Route } from "react-router-dom";
import { BrowserRouter, Routes } from "react-router-dom";
import { Dashboard } from "./pages/dashboard/dashboard";
import { GoalDetails } from "./pages/goals/[id]";
import { Header } from "./components/header/Header";

function App()
{
  return (
    <BrowserRouter>
      <Toaster richColors position="top-right" />
      <Header />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/goals/:id" element={<GoalDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App


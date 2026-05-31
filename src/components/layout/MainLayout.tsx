import { Box } from "@mui/material";

import { Outlet } from "react-router-dom";

import Navbar from "../layout/Navbar";
import Footer from "../layout/Footer";

const MainLayout = () => {
  return (
    <Box
      sx={{
        backgroundColor: "#0f0f0f",
        minHeight: "100vh",
      }}
    >
      <Navbar />

      <Box>
        <Outlet />
      </Box>

      <Footer />
    </Box>
  );
};

export default MainLayout;

import {
  Box,
  Card,
  Chip,
  Container,
  Grid,
  Stack,
  Typography,
} from "@mui/material";

import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import PrecisionManufacturingIcon from "@mui/icons-material/PrecisionManufacturing";
import BoltIcon from "@mui/icons-material/Bolt";
import RouterIcon from "@mui/icons-material/Router";
import ScienceIcon from "@mui/icons-material/Science";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";

import { motion } from "framer-motion";

const industries = [
  {
    title: "Healthcare & Biomedical",
    description:
      "Maintenance and support of medical equipment, laboratory systems and healthcare technologies.",
    icon: <LocalHospitalIcon fontSize="large" />,
    image: "https://images.pexels.com/photos/3259629/pexels-photo-3259629.jpeg",
  },

  {
    title: "Manufacturing",
    description:
      "Industrial maintenance, machinery optimization and production line support.",
    icon: <PrecisionManufacturingIcon fontSize="large" />,
    image: "https://images.pexels.com/photos/236705/pexels-photo-236705.jpeg",
  },

  {
    title: "Energy & Utilities",
    description:
      "Technical services and engineering solutions for power generation and utility infrastructures.",
    icon: <BoltIcon fontSize="large" />,
    image: "https://images.pexels.com/photos/356036/pexels-photo-356036.jpeg",
  },

  {
    title: "Telecommunications",
    description:
      "Installation and maintenance of critical communication and networking equipment.",
    icon: <RouterIcon fontSize="large" />,
    image: "https://images.pexels.com/photos/442150/pexels-photo-442150.jpeg",
  },

  {
    title: "Research Laboratories",
    description:
      "Support for scientific instruments, testing equipment and laboratory systems.",
    icon: <ScienceIcon fontSize="large" />,
    image: "https://images.pexels.com/photos/2280549/pexels-photo-2280549.jpeg",
  },

  {
    title: "Public Infrastructure",
    description:
      "Engineering and maintenance services for government and public sector facilities.",
    icon: <AccountBalanceIcon fontSize="large" />,
    image: "https://images.pexels.com/photos/373543/pexels-photo-373543.jpeg",
  },
];

export default function Industries() {
  return (
    <Box
      sx={{
        py: { xs: 10, md: 16 },
        background: "#071019",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Glow Background */}
      <Box
        sx={{
          position: "absolute",
          left: -300,
          top: 150,
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: "rgba(165,204,57,0.06)",
          filter: "blur(140px)",
        }}
      />

      <Container maxWidth="xl">
        {/* HEADER */}
        <Stack
          spacing={3}
          sx={{ mb: 10, alignItems: "center", textAlign: "center" }}
        >
          <Chip
            label="INDUSTRIES WE SERVE"
            sx={{
              background: "rgba(165,204,57,0.12)",
              color: "#A5CC39",
              border: "1px solid rgba(165,204,57,0.2)",
              fontWeight: 700,
              px: 2,
              py: 2.5,
            }}
          />

          <Typography
            sx={{
              color: "white",
              fontWeight: 900,
              lineHeight: 1.1,
              letterSpacing: "-2px",
              maxWidth: 900,
              fontSize: {
                xs: "2.5rem",
                md: "4.5rem",
              },
            }}
          >
            Industries Powered By
            <Box component="span" sx={{ color: "#A5CC39" }}>
              {" "}
              POLYTEK
            </Box>
          </Typography>

          <Typography
            sx={{
              color: "rgba(255,255,255,0.7)",
              maxWidth: 800,
              lineHeight: 1.9,
              fontSize: "1.1rem",
            }}
          >
            Delivering specialized engineering, maintenance and technical
            support across critical industries where reliability, performance
            and innovation matter most.
          </Typography>
        </Stack>

        {/* GRID */}
        <Grid container spacing={4}>
          {industries.map((industry, index) => (
            <Grid size={{ xs: 12, md: 6, lg: 4 }} key={industry.title}>
              <motion.div
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.1,
                }}
                viewport={{ once: true }}
              >
                <Card
                  sx={{
                    height: 420,
                    borderRadius: "28px",
                    overflow: "hidden",
                    position: "relative",
                    cursor: "pointer",
                    background: "#111",

                    "&:hover .industry-image": {
                      transform: "scale(1.08)",
                    },

                    "&:hover .industry-icon": {
                      transform: "translateY(-8px)",
                    },
                  }}
                >
                  {/* IMAGE */}
                  <Box
                    component="img"
                    className="industry-image"
                    src={industry.image}
                    alt={industry.title}
                    sx={{
                      position: "absolute",
                      inset: 0,
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      transition: "1s",
                    }}
                  />

                  {/* OVERLAY */}
                  <Box
                    sx={{
                      position: "absolute",
                      inset: 0,
                      background: `
                        linear-gradient(
                          180deg,
                          rgba(0,0,0,0.15),
                          rgba(0,0,0,0.40),
                          rgba(0,0,0,0.92)
                        )
                      `,
                    }}
                  />

                  {/* CONTENT */}
                  <Stack
                    sx={{
                      position: "relative",
                      zIndex: 2,
                      height: "100%",
                      p: 4,
                      justifyContent: "flex-end",
                    }}
                  >
                    <Box
                      className="industry-icon"
                      sx={{
                        width: 70,
                        height: 70,
                        mb: 3,
                        borderRadius: "20px",
                        background: "rgba(165,204,57,0.15)",
                        border: "1px solid rgba(165,204,57,0.25)",
                        backdropFilter: "blur(14px)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#A5CC39",
                        transition: ".4s",
                      }}
                    >
                      {industry.icon}
                    </Box>

                    <Typography
                      sx={{
                        color: "white",
                        fontWeight: 800,
                        fontSize: "1.5rem",
                        mb: 2,
                      }}
                    >
                      {industry.title}
                    </Typography>

                    <Typography
                      sx={{
                        color: "rgba(255,255,255,0.75)",
                        lineHeight: 1.8,
                      }}
                    >
                      {industry.description}
                    </Typography>
                  </Stack>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

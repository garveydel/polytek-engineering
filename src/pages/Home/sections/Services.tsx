import {
  Box,
  Button,
  Card,
  Chip,
  Container,
  Grid,
  Stack,
  Typography,
} from "@mui/material";

import MedicalServicesIcon from "@mui/icons-material/MedicalServices";
import PrecisionManufacturingIcon from "@mui/icons-material/PrecisionManufacturing";
import EngineeringIcon from "@mui/icons-material/Engineering";
import SettingsSuggestIcon from "@mui/icons-material/SettingsSuggest";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import { motion } from "framer-motion";

const services = [
  {
    title: "Biomedical Equipment Maintenance",
    description:
      "Preventive and corrective maintenance of hospital and laboratory equipment to ensure reliability, safety and compliance.",
    icon: <MedicalServicesIcon fontSize="large" />,
    image: "https://images.pexels.com/photos/7089401/pexels-photo-7089401.jpeg",
  },

  {
    title: "Industrial Equipment Repair",
    description:
      "Diagnosis, troubleshooting and repair of industrial machines and production systems with minimal downtime.",
    icon: <PrecisionManufacturingIcon fontSize="large" />,
    image: "https://images.pexels.com/photos/3862130/pexels-photo-3862130.jpeg",
  },

  {
    title: "Engineering Solutions",
    description:
      "Custom engineering services, technical consulting and implementation of innovative industrial projects.",
    icon: <EngineeringIcon fontSize="large" />,
    image: "https://images.pexels.com/photos/442150/pexels-photo-442150.jpeg",
  },

  {
    title: "Automation & Commissioning",
    description:
      "Installation, configuration and commissioning of automated systems for industrial and healthcare environments.",
    icon: <SettingsSuggestIcon fontSize="large" />,
    image: "https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg",
  },
];

export default function Services() {
  return (
    <Box
      sx={{
        py: { xs: 10, md: 16 },
        background: "linear-gradient(180deg,#071019,#0B1A24)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* GLOW */}
      <Box
        sx={{
          position: "absolute",
          top: -250,
          right: -250,
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: "rgba(165,204,57,0.08)",
          filter: "blur(140px)",
        }}
      />

      <Container maxWidth="xl">
        {/* HEADER */}
        <Stack
          spacing={3}
          sx={{
            mb: 10,
            maxWidth: 850,
          }}
        >
          <Chip
            label="OUR SERVICES"
            sx={{
              width: "fit-content",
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
              lineHeight: 1.05,
              letterSpacing: "-2px",
              fontSize: {
                xs: "2.7rem",
                md: "4.5rem",
              },
            }}
          >
            Advanced
            <Box component="span" sx={{ color: "#A5CC39" }}>
              {" "}
              Engineering
            </Box>{" "}
            Services
          </Typography>

          <Typography
            sx={{
              color: "rgba(255,255,255,0.7)",
              lineHeight: 1.9,
              fontSize: "1.1rem",
              maxWidth: 700,
            }}
          >
            POLYTEK delivers specialized engineering, maintenance and technical
            support services for industrial facilities, healthcare institutions
            and critical infrastructures.
          </Typography>
        </Stack>

        {/* SERVICES */}
        <Grid container spacing={4}>
          {services.map((service, index) => (
            <Grid size={{ xs: 12, md: 6 }} key={service.title}>
              <motion.div
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.15,
                }}
                viewport={{ once: true }}
              >
                <Card
                  sx={{
                    height: "100%",
                    borderRadius: "28px",
                    overflow: "hidden",
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.06)",
                    backdropFilter: "blur(16px)",
                    transition: "all .4s ease",

                    "&:hover": {
                      transform: "translateY(-10px)",
                      borderColor: "rgba(165,204,57,0.35)",
                      boxShadow: "0 30px 60px rgba(0,0,0,.35)",
                    },
                  }}
                >
                  {/* IMAGE */}
                  <Box
                    sx={{
                      height: 280,
                      position: "relative",
                      overflow: "hidden",
                    }}
                  >
                    <Box
                      component="img"
                      src={service.image}
                      alt={service.title}
                      sx={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        transition: "0.8s",

                        ".MuiCard-root:hover &": {
                          transform: "scale(1.08)",
                        },
                      }}
                    />

                    <Box
                      sx={{
                        position: "absolute",
                        inset: 0,
                        background:
                          "linear-gradient(to top, rgba(0,0,0,.75), transparent)",
                      }}
                    />

                    <Box
                      sx={{
                        position: "absolute",
                        bottom: 20,
                        left: 20,
                        width: 72,
                        height: 72,
                        borderRadius: "20px",
                        background: "rgba(255,255,255,0.08)",
                        backdropFilter: "blur(12px)",
                        border: "1px solid rgba(255,255,255,0.12)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#A5CC39",
                      }}
                    >
                      {service.icon}
                    </Box>
                  </Box>

                  {/* CONTENT */}
                  <Box sx={{ p: 4 }}>
                    <Stack spacing={3}>
                      <Typography
                        sx={{
                          color: "white",
                          fontWeight: 800,
                          fontSize: "1.6rem",
                        }}
                      >
                        {service.title}
                      </Typography>

                      <Typography
                        sx={{
                          color: "rgba(255,255,255,0.7)",
                          lineHeight: 1.9,
                        }}
                      >
                        {service.description}
                      </Typography>

                      <Button
                        endIcon={<ArrowForwardIcon />}
                        sx={{
                          width: "fit-content",
                          color: "#A5CC39",
                          fontWeight: 700,
                          textTransform: "none",
                          p: 0,

                          "&:hover": {
                            background: "transparent",
                            transform: "translateX(6px)",
                          },
                        }}
                      >
                        Learn More
                      </Button>
                    </Stack>
                  </Box>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

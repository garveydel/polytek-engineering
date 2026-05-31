import {
  Box,
  Card,
  Chip,
  Container,
  Grid,
  Stack,
  Typography,
} from "@mui/material";

import VerifiedIcon from "@mui/icons-material/Verified";
import EngineeringIcon from "@mui/icons-material/Engineering";
import SpeedIcon from "@mui/icons-material/Speed";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import SecurityIcon from "@mui/icons-material/Security";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";

import { motion } from "framer-motion";

const advantages = [
  {
    icon: <EngineeringIcon />,
    title: "Expert Engineering Team",
    description:
      "Highly qualified engineers and technicians delivering innovative industrial and biomedical solutions.",
  },

  {
    icon: <WorkspacePremiumIcon />,
    title: "International Standards",
    description:
      "Projects executed according to global quality, safety and operational excellence standards.",
  },

  {
    icon: <SpeedIcon />,
    title: "Rapid Response",
    description:
      "Fast diagnostics, maintenance and technical interventions minimizing downtime.",
  },

  {
    icon: <SupportAgentIcon />,
    title: "24/7 Technical Support",
    description:
      "Dedicated support team available whenever critical systems require attention.",
  },

  {
    icon: <SecurityIcon />,
    title: "Reliability & Compliance",
    description:
      "Strict compliance with industry regulations ensuring safety and operational continuity.",
  },

  {
    icon: <VerifiedIcon />,
    title: "Proven Track Record",
    description:
      "Successful delivery of engineering projects across healthcare, industrial and infrastructure sectors.",
  },
];

const stats = [
  {
    value: "250+",
    label: "Projects Completed",
  },

  {
    value: "98%",
    label: "Client Satisfaction",
  },

  {
    value: "15+",
    label: "Years Experience",
  },

  {
    value: "24/7",
    label: "Technical Support",
  },
];

export default function WhyChooseUs() {
  return (
    <Box
      sx={{
        py: { xs: 10, md: 18 },
        background: "linear-gradient(180deg,#09141D 0%, #071019 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* BACKGROUND GLOW */}
      <Box
        sx={{
          position: "absolute",
          left: -250,
          top: 100,
          width: 700,
          height: 700,
          borderRadius: "50%",
          background: "rgba(165,204,57,.08)",
          filter: "blur(180px)",
        }}
      />

      <Container maxWidth="xl">
        <Grid container spacing={8} sx={{ alignItems: "center" }}>
          {/* LEFT SIDE */}
          <Grid size={{ xs: 12, lg: 5 }}>
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Stack spacing={4}>
                <Chip
                  label="WHY CHOOSE POLYTEK"
                  sx={{
                    width: "fit-content",
                    background: "rgba(165,204,57,.12)",
                    color: "#A5CC39",
                    border: "1px solid rgba(165,204,57,.2)",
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
                  Trusted Partner For
                  <Box
                    component="span"
                    sx={{
                      color: "#A5CC39",
                    }}
                  >
                    {" "}
                    Critical Engineering
                  </Box>
                </Typography>

                <Typography
                  sx={{
                    color: "rgba(255,255,255,.7)",
                    lineHeight: 1.9,
                    fontSize: "1.05rem",
                  }}
                >
                  POLYTEK combines engineering expertise, operational excellence
                  and innovative technologies to deliver dependable solutions
                  for healthcare institutions, industrial facilities and public
                  infrastructures.
                </Typography>

                {/* STATS */}
                <Grid container spacing={3}>
                  {stats.map((item) => (
                    <Grid key={item.label} size={{ xs: 6 }}>
                      <Card
                        sx={{
                          p: 3,
                          borderRadius: "24px",
                          background: "rgba(255,255,255,.03)",
                          border: "1px solid rgba(255,255,255,.06)",
                          textAlign: "center",
                        }}
                      >
                        <Typography
                          sx={{
                            color: "#A5CC39",
                            fontWeight: 900,
                            fontSize: {
                              xs: "2rem",
                              md: "2.4rem",
                            },
                          }}
                        >
                          {item.value}
                        </Typography>

                        <Typography
                          sx={{
                            color: "rgba(255,255,255,.65)",
                          }}
                        >
                          {item.label}
                        </Typography>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              </Stack>
            </motion.div>
          </Grid>

          {/* RIGHT SIDE */}
          <Grid size={{ xs: 12, lg: 7 }}>
            <Grid container spacing={3}>
              {advantages.map((item, index) => (
                <Grid
                  key={item.title}
                  size={{
                    xs: 12,
                    md: 6,
                  }}
                >
                  <motion.div
                    initial={{
                      opacity: 0,
                      y: 40,
                    }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                    }}
                    transition={{
                      duration: 0.7,
                      delay: index * 0.1,
                    }}
                    viewport={{
                      once: true,
                    }}
                  >
                    <Card
                      sx={{
                        height: "100%",
                        p: 4,
                        borderRadius: "28px",
                        background: "rgba(255,255,255,.03)",
                        border: "1px solid rgba(255,255,255,.06)",
                        backdropFilter: "blur(18px)",
                        transition: ".4s",

                        "&:hover": {
                          transform: "translateY(-8px)",
                          borderColor: "rgba(165,204,57,.3)",
                          boxShadow: "0 25px 60px rgba(0,0,0,.25)",
                        },
                      }}
                    >
                      <Stack spacing={3}>
                        <Box
                          sx={{
                            width: 70,
                            height: 70,
                            borderRadius: "20px",
                            background:
                              "linear-gradient(135deg,#A5CC39,#6FA81F)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "white",
                            boxShadow: "0 15px 35px rgba(165,204,57,.25)",
                          }}
                        >
                          {item.icon}
                        </Box>

                        <Typography
                          sx={{
                            color: "white",
                            fontWeight: 800,
                            fontSize: "1.3rem",
                          }}
                        >
                          {item.title}
                        </Typography>

                        <Typography
                          sx={{
                            color: "rgba(255,255,255,.68)",
                            lineHeight: 1.8,
                          }}
                        >
                          {item.description}
                        </Typography>
                      </Stack>
                    </Card>
                  </motion.div>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

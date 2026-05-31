import EngineeringIcon from "@mui/icons-material/Engineering";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";
import GroupsIcon from "@mui/icons-material/Groups";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import { motion } from "framer-motion";
import {
  Box,
  Container,
  Stack,
  Chip,
  Typography,
  Card,
  Button,
} from "@mui/material";

export function AboutSection() {
  const features = [
    {
      icon: <EngineeringIcon />,
      title: "Engineering Excellence",
      description:
        "Highly skilled engineers delivering advanced industrial & medical infrastructure solutions.",
    },
    {
      icon: <WorkspacePremiumIcon />,
      title: "Certified Quality",
      description:
        "We follow strict international standards ensuring safety, precision and durability.",
    },
    {
      icon: <GroupsIcon />,
      title: "Expert Team",
      description:
        "Multidisciplinary engineers and technicians working with precision and passion.",
    },
  ];

  return (
    <Box
      sx={{
        py: { xs: 10, md: 16 },
        background: "linear-gradient(180deg, #05070A, #0B1A24)",
      }}
    >
      <Container maxWidth="xl">
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={8}
          sx={{
            alignItems: "center",
          }}
        >
          {/* LEFT */}
          <Box sx={{ flex: 1 }}>
            <Stack spacing={4}>
              <Chip
                label="ABOUT POLYTEK ENGINEERING"
                sx={{
                  width: "fit-content",
                  background: "rgba(165,204,57,0.12)",
                  color: "#A5CC39",
                  fontWeight: 700,
                  px: 2,
                  py: 1.5,
                  border: "1px solid rgba(165,204,57,0.2)",
                }}
              />

              <Typography
                sx={{
                  color: "white",
                  fontWeight: 900,
                  lineHeight: 1.1,
                  fontSize: { xs: "2.6rem", md: "4rem" },
                }}
              >
                Industrial & Medical{" "}
                <Box component="span" sx={{ color: "#A5CC39" }}>
                  Engineering
                </Box>{" "}
                Solutions
              </Typography>

              <Typography
                sx={{
                  color: "rgba(255,255,255,0.7)",
                  fontSize: "1.05rem",
                  lineHeight: 1.9,
                  maxWidth: 600,
                }}
              >
                We design, install and maintain high-performance industrial
                systems, including hospital equipment infrastructure, electrical
                systems and heavy engineering solutions.
              </Typography>

              {/* FEATURES */}
              <Stack spacing={2}>
                {features.map((f, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Card
                      sx={{
                        display: "flex",
                        gap: 2,
                        p: 2.5,
                        borderRadius: "18px",
                        background: "rgba(255,255,255,0.03)",
                        border: "1px solid rgba(255,255,255,0.06)",
                        transition: "0.3s",
                        "&:hover": {
                          transform: "translateY(-4px)",
                          borderColor: "rgba(165,204,57,0.3)",
                        },
                      }}
                    >
                      <Box
                        sx={{
                          width: 48,
                          height: 48,
                          borderRadius: "14px",
                          background:
                            "linear-gradient(135deg, #A5CC39, #2E7D32)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "white",
                          flexShrink: 0,
                        }}
                      >
                        {f.icon}
                      </Box>

                      <Box>
                        <Typography sx={{ color: "white", fontWeight: 700 }}>
                          {f.title}
                        </Typography>

                        <Typography
                          sx={{
                            color: "rgba(255,255,255,0.65)",
                            fontSize: "0.92rem",
                          }}
                        >
                          {f.description}
                        </Typography>
                      </Box>
                    </Card>
                  </motion.div>
                ))}
              </Stack>

              <Button
                endIcon={<ArrowForwardIcon />}
                sx={{
                  mt: 2,
                  width: "fit-content",
                  px: 4,
                  py: 1.8,
                  borderRadius: "14px",
                  fontWeight: 700,
                  textTransform: "none",
                  color: "white",
                  background: "linear-gradient(135deg, #A5CC39, #6FA81F)",
                  boxShadow: "0 15px 40px rgba(165,204,57,0.25)",
                  "&:hover": {
                    transform: "translateY(-3px)",
                  },
                  transition: "0.3s",
                }}
              >
                Discover Our Expertise
              </Button>
            </Stack>
          </Box>

          {/* RIGHT IMAGE */}
          <Box sx={{ flex: 1 }}>
            <Box
              sx={{
                position: "relative",
                height: { xs: 400, md: 600 },
                borderRadius: "28px",
                overflow: "hidden",
              }}
            >
              <Box
                component="img"
                src="https://images.pexels.com/photos/247786/pexels-photo-247786.jpeg"
                sx={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transform: "scale(1.05)",
                }}
              />

              {/* LIGHT OVERLAY (NOT TOO DARK) */}
              <Box
                sx={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(120deg, rgba(0,0,0,0.35), rgba(0,0,0,0.55))",
                }}
              />

              {/* GREEN GLOW */}
              <Box
                sx={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "radial-gradient(circle at 20% 30%, rgba(165,204,57,0.18), transparent 50%)",
                }}
              />

              {/* FLOATING BADGE */}
              <Box
                sx={{
                  position: "absolute",
                  bottom: 20,
                  left: 20,
                  p: 2,
                  borderRadius: "16px",
                  background: "rgba(255,255,255,0.08)",
                  backdropFilter: "blur(12px)",
                  color: "white",
                }}
              >
                <Typography sx={{ fontWeight: 800 }}>250+ Projects</Typography>
                <Typography
                  sx={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.7)" }}
                >
                  Industrial & Medical Systems
                </Typography>
              </Box>
            </Box>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}

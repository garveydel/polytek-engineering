import {
  Avatar,
  Box,
  Card,
  Chip,
  Container,
  Grid,
  Rating,
  Stack,
  Typography,
} from "@mui/material";

import FormatQuoteIcon from "@mui/icons-material/FormatQuote";

import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Dr. Michael Anderson",
    role: "Biomedical Director",
    company: "Central Medical Center",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500",
    message:
      "POLYTEK significantly improved the reliability of our biomedical equipment. Their technical expertise and responsiveness exceeded our expectations.",
  },

  {
    name: "Sarah Mitchell",
    role: "Operations Manager",
    company: "Industrial Manufacturing Group",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500",
    message:
      "Their engineering team delivered a complex automation project on time and with exceptional quality. We highly recommend their services.",
  },

  {
    name: "James Wilson",
    role: "Infrastructure Director",
    company: "Public Utilities Authority",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500",
    message:
      "POLYTEK has become a trusted partner for critical infrastructure maintenance. Their professionalism and technical competence are outstanding.",
  },
];

const stats = [
  {
    value: "98%",
    label: "Client Satisfaction",
  },
  {
    value: "250+",
    label: "Projects Delivered",
  },
  {
    value: "120+",
    label: "Organizations Served",
  },
  {
    value: "15+",
    label: "Years Experience",
  },
];

export default function Testimonials() {
  return (
    <Box
      sx={{
        py: { xs: 10, md: 18 },
        background: "linear-gradient(180deg,#071019 0%, #0B1A24 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Glow */}
      <Box
        sx={{
          position: "absolute",
          right: -300,
          top: -200,
          width: 700,
          height: 700,
          borderRadius: "50%",
          background: "rgba(165,204,57,0.08)",
          filter: "blur(180px)",
        }}
      />

      <Container maxWidth="xl">
        {/* HEADER */}
        <Stack
          spacing={3}
          sx={{ mb: 10, alignItems: "center", textAlign: "center" }}
        >
          <Chip
            label="CLIENT TESTIMONIALS"
            sx={{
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
              maxWidth: 900,
              fontSize: {
                xs: "2.7rem",
                md: "4.5rem",
              },
            }}
          >
            Trusted By Industry
            <Box
              component="span"
              sx={{
                color: "#A5CC39",
              }}
            >
              {" "}
              Leaders
            </Box>
          </Typography>

          <Typography
            sx={{
              maxWidth: 800,
              color: "rgba(255,255,255,.7)",
              lineHeight: 1.9,
              fontSize: "1.05rem",
            }}
          >
            Organizations across healthcare, manufacturing, energy and public
            infrastructure rely on POLYTEK for dependable engineering,
            maintenance and technical support.
          </Typography>

          <Stack spacing={1} sx={{ pt: 2, alignItems: "center" }}>
            <Rating value={5} readOnly size="large" />

            <Typography
              sx={{
                color: "white",
                fontWeight: 700,
              }}
            >
              4.9 / 5 Average Customer Rating
            </Typography>
          </Stack>
        </Stack>

        {/* TESTIMONIALS */}
        <Grid container spacing={4} sx={{ mb: 10 }}>
          {testimonials.map((testimonial, index) => (
            <Grid
              key={testimonial.name}
              size={{
                xs: 12,
                lg: 4,
              }}
            >
              <motion.div
                initial={{
                  opacity: 0,
                  y: 50,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.15,
                }}
                viewport={{
                  once: true,
                }}
              >
                <Card
                  sx={{
                    height: "100%",
                    p: 4,
                    borderRadius: "30px",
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
                    <FormatQuoteIcon
                      sx={{
                        color: "#A5CC39",
                        fontSize: 40,
                      }}
                    />

                    <Typography
                      sx={{
                        color: "rgba(255,255,255,.75)",
                        lineHeight: 1.9,
                        fontSize: "1rem",
                      }}
                    >
                      "{testimonial.message}"
                    </Typography>

                    <Rating value={testimonial.rating} readOnly />

                    <Stack
                      sx={{
                        mt: 4,
                        gap: 2.5,
                        flexDirection: "row",
                        alignItems: "center",
                      }}
                    >
                      <Avatar
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        sx={{
                          width: 68,
                          height: 68,
                          border: "2px solid rgba(165,204,57,0.3)",
                        }}
                      />

                      <Box>
                        <Typography
                          sx={{
                            color: "#fff",
                            fontWeight: 700,
                            fontSize: "1rem",
                            mb: 0.3,
                          }}
                        >
                          {testimonial.name}
                        </Typography>

                        <Typography
                          sx={{
                            color: "rgba(255,255,255,0.6)",
                            fontSize: "0.9rem",
                          }}
                        >
                          {testimonial.role}
                        </Typography>
                      </Box>
                    </Stack>
                  </Stack>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>

        {/* STATS BAR */}
        <Card
          sx={{
            p: {
              xs: 4,
              md: 6,
            },
            borderRadius: "32px",
            background: "rgba(255,255,255,.03)",
            border: "1px solid rgba(255,255,255,.06)",
            backdropFilter: "blur(18px)",
          }}
        >
          <Grid container spacing={4}>
            {stats.map((stat) => (
              <Grid
                key={stat.label}
                size={{
                  xs: 6,
                  md: 3,
                }}
              >
                <Stack
                  spacing={1}
                  sx={{ alignItems: "center", textAlign: "center" }}
                >
                  <Typography
                    sx={{
                      color: "#A5CC39",
                      fontWeight: 900,
                      fontSize: {
                        xs: "2rem",
                        md: "3rem",
                      },
                    }}
                  >
                    {stat.value}
                  </Typography>

                  <Typography
                    sx={{
                      color: "rgba(255,255,255,.65)",
                    }}
                  >
                    {stat.label}
                  </Typography>
                </Stack>
              </Grid>
            ))}
          </Grid>
        </Card>
      </Container>
    </Box>
  );
}

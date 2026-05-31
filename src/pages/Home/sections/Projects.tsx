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

import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";

import { motion } from "framer-motion";

const featuredProject = {
  title: "National Hospital Biomedical Infrastructure Upgrade",
  category: "Healthcare Engineering",
  description:
    "Complete modernization and maintenance of critical biomedical equipment across multiple hospital departments, improving reliability, operational efficiency and patient care.",
  image: "https://images.pexels.com/photos/668300/pexels-photo-668300.jpeg",
};

const projects = [
  {
    title: "Industrial Automation System",
    category: "Manufacturing",
    image: "https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg",
  },

  {
    title: "Power Distribution Optimization",
    category: "Energy",
    image: "https://images.pexels.com/photos/356036/pexels-photo-356036.jpeg",
  },

  {
    title: "Medical Equipment Maintenance",
    category: "Healthcare",
    image: "https://images.pexels.com/photos/7089401/pexels-photo-7089401.jpeg",
  },

  {
    title: "Telecommunication Infrastructure",
    category: "Telecom",
    image: "https://images.pexels.com/photos/442150/pexels-photo-442150.jpeg",
  },
];

const stats = [
  {
    value: "250+",
    label: "Projects Delivered",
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

export default function Projects() {
  return (
    <Box
      sx={{
        py: { xs: 10, md: 18 },
        background: "linear-gradient(180deg,#071019 0%, #09141D 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* BACKGROUND GLOW */}
      <Box
        sx={{
          position: "absolute",
          top: -250,
          right: -250,
          width: 700,
          height: 700,
          borderRadius: "50%",
          background: "rgba(165,204,57,0.08)",
          filter: "blur(150px)",
        }}
      />

      <Container maxWidth="xl">
        {/* HEADER */}
        <Stack
          spacing={3}
          sx={{ mb: 10, alignItems: "center", textAlign: "center" }}
        >
          <Chip
            label="FEATURED PROJECTS"
            sx={{
              background: "rgba(165,204,57,0.12)",
              color: "#A5CC39",
              border: "1px solid rgba(165,204,57,.25)",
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
                xs: "2.6rem",
                md: "4.8rem",
              },
            }}
          >
            Engineering Projects
            <Box
              component="span"
              sx={{
                color: "#A5CC39",
              }}
            >
              {" "}
              That Deliver Results
            </Box>
          </Typography>

          <Typography
            sx={{
              color: "rgba(255,255,255,.7)",
              maxWidth: 800,
              lineHeight: 1.9,
              fontSize: "1.05rem",
            }}
          >
            Discover how POLYTEK helps healthcare institutions, industrial
            facilities and public organizations achieve operational excellence
            through engineering innovation.
          </Typography>
        </Stack>

        {/* FEATURED PROJECT */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Card
            sx={{
              mb: 8,
              overflow: "hidden",
              borderRadius: "32px",
              background: "rgba(255,255,255,.03)",
              border: "1px solid rgba(255,255,255,.06)",
              backdropFilter: "blur(16px)",
            }}
          >
            <Grid container>
              <Grid size={{ xs: 12, lg: 7 }}>
                <Box
                  component="img"
                  src={featuredProject.image}
                  alt={featuredProject.title}
                  sx={{
                    width: "100%",
                    height: "100%",
                    minHeight: 500,
                    objectFit: "cover",
                  }}
                />
              </Grid>

              <Grid size={{ xs: 12, lg: 5 }}>
                <Stack
                  spacing={4}
                  sx={{
                    height: "100%",
                    p: {
                      xs: 4,
                      md: 6,
                    },
                    justifyContent: "center",
                  }}
                >
                  <Chip
                    label={featuredProject.category}
                    sx={{
                      width: "fit-content",
                      background: "rgba(165,204,57,.12)",
                      color: "#A5CC39",
                    }}
                  />

                  <Typography
                    sx={{
                      color: "white",
                      fontWeight: 800,
                      fontSize: {
                        xs: "2rem",
                        md: "2.7rem",
                      },
                    }}
                  >
                    {featuredProject.title}
                  </Typography>

                  <Typography
                    sx={{
                      color: "rgba(255,255,255,.7)",
                      lineHeight: 1.9,
                    }}
                  >
                    {featuredProject.description}
                  </Typography>

                  <Button
                    variant="contained"
                    endIcon={<ArrowForwardIcon />}
                    sx={{
                      width: "fit-content",
                      px: 4,
                      py: 1.8,
                      borderRadius: "14px",
                      background: "linear-gradient(135deg,#A5CC39,#6FA81F)",
                      textTransform: "none",
                      fontWeight: 700,

                      "&:hover": {
                        transform: "translateY(-3px)",
                      },
                    }}
                  >
                    View Case Study
                  </Button>
                </Stack>
              </Grid>
            </Grid>
          </Card>
        </motion.div>

        {/* STATS */}
        <Grid container spacing={3} sx={{ mb: 8 }}>
          {stats.map((stat) => (
            <Grid key={stat.label} size={{ xs: 6, md: 3 }}>
              <Card
                sx={{
                  p: 4,
                  textAlign: "center",
                  borderRadius: "24px",
                  background: "rgba(255,255,255,.03)",
                  border: "1px solid rgba(255,255,255,.06)",
                }}
              >
                <TrendingUpIcon
                  sx={{
                    color: "#A5CC39",
                    mb: 1,
                  }}
                />

                <Typography
                  sx={{
                    color: "white",
                    fontWeight: 900,
                    fontSize: "2rem",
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
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* PROJECT GRID */}
        <Grid container spacing={4}>
          {projects.map((project, index) => (
            <Grid key={project.title} size={{ xs: 12, md: 6, lg: 3 }}>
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
                  delay: index * 0.15,
                }}
                viewport={{ once: true }}
              >
                <Card
                  sx={{
                    height: 420,
                    position: "relative",
                    overflow: "hidden",
                    borderRadius: "28px",
                    cursor: "pointer",

                    "&:hover .project-image": {
                      transform: "scale(1.08)",
                    },
                  }}
                >
                  <Box
                    component="img"
                    className="project-image"
                    src={project.image}
                    alt={project.title}
                    sx={{
                      position: "absolute",
                      inset: 0,
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      transition: "1s",
                    }}
                  />

                  <Box
                    sx={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(to top, rgba(0,0,0,.92), rgba(0,0,0,.2))",
                    }}
                  />

                  <Stack
                    sx={{
                      position: "relative",
                      zIndex: 2,
                      height: "100%",
                      p: 3,
                      justifyContent: "flex-end",
                    }}
                  >
                    <Chip
                      label={project.category}
                      sx={{
                        width: "fit-content",
                        mb: 2,
                        background: "rgba(165,204,57,.15)",
                        color: "#A5CC39",
                      }}
                    />

                    <Typography
                      sx={{
                        color: "white",
                        fontWeight: 700,
                        fontSize: "1.4rem",
                      }}
                    >
                      {project.title}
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

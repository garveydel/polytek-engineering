import { Box, Button, Chip, Container, Stack, Typography } from "@mui/material";
import ConstructionIcon from "@mui/icons-material/Construction";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { motion } from "framer-motion";

const stats = [
  { value: "10+", label: "Years Experience" },
  { value: "250+", label: "Completed Projects" },
  { value: "100%", label: "Client Satisfaction" },
];

export default function Hero() {
  return (
    <Box
      sx={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",

        backgroundImage: `
           linear-gradient(
            120deg,
            rgba(0,0,0,0.65),
            rgba(0,0,0,0.45),
            rgba(0,0,0,0.60)
          ),
          url("https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg")
        `,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* GLOW EFFECT */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at top right, rgba(165,204,57,0.18), transparent 40%)",
        }}
      />

      <Container maxWidth="xl" sx={{ position: "relative", zIndex: 2 }}>
        <Stack spacing={4} sx={{ maxWidth: 850 }}>
          {/* BADGE */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1 }}>
            <Chip
              icon={<ConstructionIcon />}
              label="German Engineering Quality • Industrial Construction"
              sx={{
                background: "rgba(255,255,255,0.08)",
                color: "white",
                fontWeight: 600,
                border: "1px solid rgba(255,255,255,0.15)",
                px: 1.5,
                py: 2.2,
                backdropFilter: "blur(10px)",
              }}
            />
          </motion.div>

          {/* TITLE */}
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1 }}>
            <Typography
              sx={{
                color: "white",
                fontWeight: 900,
                lineHeight: 1.05,
                letterSpacing: "-2px",
                fontSize: { xs: "2.8rem", sm: "4rem", md: "5.8rem" },
              }}
            >
              Building{" "}
              <Box component="span" sx={{ color: "#A5CC39" }}>
                Future
              </Box>{" "}
              Infrastructure
            </Typography>
          </motion.div>

          {/* DESCRIPTION */}
          <Typography
            sx={{
              color: "rgba(255,255,255,0.75)",
              fontSize: { xs: "1rem", md: "1.2rem" },
              lineHeight: 1.9,
              maxWidth: 700,
            }}
          >
            POLYTEK Engineering delivers modern, sustainable and
            high-performance construction solutions across industrial, civil
            engineering and infrastructure sectors in Europe and beyond.
          </Typography>

          {/* CTA */}
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <Button
              variant="contained"
              endIcon={<ArrowForwardIcon />}
              sx={{
                px: 5,
                py: 2,
                borderRadius: "14px",
                background: "linear-gradient(135deg,#A5CC39,#7FA828)",
                fontWeight: 700,
                textTransform: "none",
                boxShadow: "0 20px 50px rgba(165,204,57,0.25)",
                transition: "0.3s",
                "&:hover": {
                  transform: "translateY(-4px)",
                },
              }}
            >
              Explore Projects
            </Button>

            <Button
              variant="outlined"
              sx={{
                px: 5,
                py: 2,
                borderRadius: "14px",
                color: "white",
                borderColor: "rgba(255,255,255,0.25)",
                backdropFilter: "blur(10px)",
                textTransform: "none",
                fontWeight: 700,
                "&:hover": {
                  borderColor: "#A5CC39",
                  background: "rgba(165,204,57,0.08)",
                },
              }}
            >
              Request Quote
            </Button>
          </Stack>

          {/* STATS */}
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={6}
            sx={{ pt: 5 }}
          >
            {stats.map((item) => (
              <Box key={item.label}>
                <Typography
                  sx={{
                    color: "white",
                    fontWeight: 900,
                    fontSize: { xs: "2.2rem", md: "3rem" },
                  }}
                >
                  {item.value}
                </Typography>
                <Typography sx={{ color: "rgba(255,255,255,0.6)" }}>
                  {item.label}
                </Typography>
              </Box>
            ))}
          </Stack>
        </Stack>
      </Container>

      {/* BOTTOM FADE */}
      <Box
        sx={{
          position: "absolute",
          bottom: 0,
          width: "100%",
          height: 160,
          background: "linear-gradient(to top, #070B10, transparent)",
        }}
      />
    </Box>
  );
}

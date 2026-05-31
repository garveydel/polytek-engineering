import {
  Box,
  Button,
  Container,
  Divider,
  Grid,
  IconButton,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import FacebookIcon from "@mui/icons-material/Facebook";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";

import PlaceIcon from "@mui/icons-material/Place";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";

import logo from "../../assets/images/logo.png";

export default function Footer() {
  return (
    <Box
      sx={{
        background: "linear-gradient(180deg,#08131F 0%,#0F172A 100%)",

        pt: 10,
        pb: 4,

        borderTop: "1px solid rgba(255,255,255,.06)",
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={6}>
          {/* COMPANY */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Stack sx={{ alignItems: "center", mb: 3, flexDirection: "row" }}>
              <Box
                component="img"
                src={logo}
                alt="POLYTEK Logo"
                sx={{
                  height: 70,
                  width: "auto",
                  objectFit: "contain",
                  display: "block",
                  mr: 1.5,
                }}
              />

              <Box>
                <Typography
                  sx={{
                    color: "white",
                    fontWeight: 800,
                    fontSize: "1.4rem",
                    letterSpacing: 1.5,
                  }}
                >
                  POLYTEK
                </Typography>

                <Typography
                  sx={{
                    color: "#A5CC39",
                    fontSize: ".8rem",
                    fontWeight: 600,
                    letterSpacing: 1.5,
                    lineHeight: 1.1,
                  }}
                >
                  ENGINEERING SOLUTIONS
                </Typography>
              </Box>
            </Stack>

            <Typography
              sx={{
                color: "rgba(255,255,255,.7)",
                lineHeight: 1.9,
                mb: 4,
              }}
            >
              POLYTEK Engineering provides innovative engineering, industrial
              automation, infrastructure and technical consulting solutions
              designed to improve operational performance and business growth.
            </Typography>

            <Stack direction="row" spacing={2}>
              {[FacebookIcon, WhatsAppIcon, LinkedInIcon].map((Icon, index) => (
                <IconButton
                  key={index}
                  sx={{
                    width: 52,
                    height: 52,

                    background: "rgba(255,255,255,.05)",

                    color: "white",

                    transition: ".3s",

                    "&:hover": {
                      transform: "translateY(-5px)",

                      background: index === 2 ? "#0A66C2" : "#A5CC39",
                    },
                  }}
                >
                  <Icon />
                </IconButton>
              ))}
            </Stack>
          </Grid>

          {/* QUICK LINKS */}
          <Grid size={{ xs: 12, md: 2 }}>
            <Typography
              sx={{
                color: "white",
                fontWeight: 700,
                mb: 3,
                fontSize: "1.1rem",
              }}
            >
              Quick Links
            </Typography>

            <Stack spacing={2}>
              {[
                "Home",
                "About",
                "Services",
                "Industries",
                "Projects",
                "Contact",
              ].map((item) => (
                <Typography
                  key={item}
                  sx={{
                    color: "rgba(255,255,255,.7)",
                    cursor: "pointer",

                    transition: ".3s",

                    "&:hover": {
                      color: "#A5CC39",
                      pl: 1,
                    },
                  }}
                >
                  {item}
                </Typography>
              ))}
            </Stack>
          </Grid>

          {/* CONTACT */}
          <Grid size={{ xs: 12, md: 3 }}>
            <Typography
              sx={{
                color: "white",
                fontWeight: 700,
                mb: 3,
                fontSize: "1.1rem",
              }}
            >
              Contact Information
            </Typography>

            <Stack spacing={3}>
              <Stack direction="row" spacing={2}>
                <PlaceIcon sx={{ color: "#A5CC39" }} />
                <Typography sx={{ color: "rgba(255,255,255,.7)" }}>
                  Alexanderplatz 1, 10178 Berlin, Germany
                </Typography>
              </Stack>

              <Stack direction="row" spacing={2}>
                <PhoneIcon sx={{ color: "#004E8A" }} />
                <Typography sx={{ color: "rgba(255,255,255,.7)" }}>
                  +49 30 1234 5678
                </Typography>
              </Stack>

              <Stack direction="row" spacing={2}>
                <EmailIcon sx={{ color: "#A5CC39" }} />
                <Typography sx={{ color: "rgba(255,255,255,.7)" }}>
                  info@polytek-engineering.de
                </Typography>
              </Stack>

              {/* Business Hours */}
              <Box>
                <Typography
                  sx={{
                    color: "#A5CC39",
                    fontWeight: 600,
                    mb: 0.5,
                  }}
                >
                  Business Hours
                </Typography>

                <Typography
                  sx={{
                    color: "rgba(255,255,255,.7)",
                  }}
                >
                  Mon - Fri: 08:00 - 18:00 CET
                </Typography>
              </Box>

              {/* Service Area */}
              <Box>
                <Typography
                  sx={{
                    color: "#A5CC39",
                    fontWeight: 600,
                    mb: 0.5,
                  }}
                >
                  Service Area
                </Typography>

                <Typography
                  sx={{
                    color: "rgba(255,255,255,.7)",
                  }}
                >
                  Serving clients across Germany and Europe
                </Typography>
              </Box>
            </Stack>
          </Grid>

          {/* NEWSLETTER */}
          <Grid size={{ xs: 12, md: 3 }}>
            <Typography
              sx={{
                color: "white",
                fontWeight: 700,
                mb: 3,
                fontSize: "1.1rem",
              }}
            >
              Newsletter
            </Typography>

            <Typography
              sx={{
                color: "rgba(255,255,255,.7)",
                mb: 3,
                lineHeight: 1.8,
              }}
            >
              Subscribe to receive updates, engineering insights and our latest
              projects.
            </Typography>

            <Stack spacing={2}>
              <TextField
                fullWidth
                placeholder="Enter your email"
                variant="outlined"
                sx={{
                  "& .MuiOutlinedInput-root": {
                    background: "rgba(255,255,255,.05)",

                    color: "white",

                    borderRadius: "14px",

                    "& fieldset": {
                      borderColor: "rgba(255,255,255,.08)",
                    },

                    "&:hover fieldset": {
                      borderColor: "#A5CC39",
                    },
                  },
                }}
              />

              <Button
                variant="contained"
                sx={{
                  py: 1.5,

                  borderRadius: "14px",

                  background: "linear-gradient(135deg,#A5CC39,#8CB62F)",

                  fontWeight: 700,

                  textTransform: "none",

                  boxShadow: "0 10px 25px rgba(165,204,57,.25)",

                  "&:hover": {
                    background: "linear-gradient(135deg,#92BC31,#7CA227)",
                  },
                }}
              >
                Subscribe
              </Button>
            </Stack>
          </Grid>
        </Grid>

        <Divider
          sx={{
            my: 5,
            borderColor: "rgba(255,255,255,.08)",
          }}
        />

        <Stack
          sx={{
            flexDirection: {
              xs: "column",
              md: "row",
            },

            justifyContent: "space-between",

            gap: 2,
          }}
        >
          <Typography
            sx={{
              color: "rgba(255,255,255,.5)",
            }}
          >
            © 2026 POLYTEK Engineering. All rights reserved.
          </Typography>

          <Typography
            sx={{
              color: "rgba(255,255,255,.5)",
            }}
          >
            Designed & Developed by Veylas Digital
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}

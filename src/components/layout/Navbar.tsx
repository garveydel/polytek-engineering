import {
  AppBar,
  Box,
  Button,
  Container,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  Stack,
  Toolbar,
  Typography,
  Menu,
  MenuItem,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

import { useEffect, useState } from "react";

import { motion } from "framer-motion";

import AccountCircleIcon from "@mui/icons-material/AccountCircle";

import Avatar from "@mui/material/Avatar";
import Tooltip from "@mui/material/Tooltip";

import logo from "../../assets/images/logo.png";

const navLinks = [
  "Home",
  "About",
  "Services",
  "Industries",
  "Projects",
  "Contact",
];

const languages = [
  {
    code: "EN",
    name: "English",
    flag: "https://flagcdn.com/w40/gb.png",
  },
  {
    code: "FR",
    name: "Français",
    flag: "https://flagcdn.com/w40/fr.png",
  },
  {
    code: "DE",
    name: "Deutsch",
    flag: "https://flagcdn.com/w40/de.png",
  },
];

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const [languageAnchor, setLanguageAnchor] = useState<null | HTMLElement>(
    null,
  );

  const [language, setLanguage] = useState("EN");

  const handleLanguageChange = (lang: string) => {
    setLanguage(lang);

    setLanguageAnchor(null);

    // i18n.changeLanguage(...)
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AppBar
      elevation={0}
      sx={{
        background: scrolled ? "rgba(0, 25, 45, 0.90)" : "transparent",

        backdropFilter: scrolled ? "blur(16px)" : "none",

        transition: "all .4s ease",

        boxShadow: scrolled ? "0 15px 40px rgba(0,0,0,.15)" : "none",
      }}
    >
      <Container maxWidth="xl">
        <Toolbar
          sx={{
            display: "flex",
            justifyContent: "space-between",
            py: 1,
          }}
        >
          {/* LOGO */}
          <Stack
            sx={{
              flexDirection: "row",
              alignItems: "center",
              textAlign: "left",
            }}
          >
            <Box
              component="img"
              src={logo}
              alt="POLYTEK Logo"
              sx={{
                flexDirection: "row",
                height: {
                  xs: 55,
                  md: 70,
                },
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
                  fontSize: "1.15rem",
                  letterSpacing: 1.5,
                }}
              >
                POLYTEK
              </Typography>

              <Typography
                sx={{
                  color: "#A5CC39",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  letterSpacing: 1.5,
                  lineHeight: 1.1,
                }}
              >
                ENGINEERING SOLUTIONS
              </Typography>
            </Box>
          </Stack>

          {/* DESKTOP MENU */}
          <Stack
            direction="row"
            spacing={4}
            sx={{
              display: {
                xs: "none",
                md: "flex",
              },
              alignItems: "center",
            }}
          >
            {navLinks.map((link) => (
              <Typography
                key={link}
                sx={{
                  color: "white",
                  fontWeight: 500,
                  cursor: "pointer",
                  position: "relative",
                  transition: ".3s",

                  "&::after": {
                    content: '""',
                    position: "absolute",
                    width: 0,
                    height: "2px",
                    left: 0,
                    bottom: -6,
                    background: "#A5CC39",
                    transition: ".3s",
                  },

                  "&:hover::after": {
                    width: "100%",
                  },

                  "&:hover": {
                    color: "#A5CC39",
                  },
                }}
              >
                {link}
              </Typography>
            ))}

            <Tooltip title="Language">
              <Box>
                <Button
                  onClick={(e) => setLanguageAnchor(e.currentTarget)}
                  sx={{
                    color: "white",
                    textTransform: "none",
                    fontWeight: 600,
                    border: "1px solid rgba(255,255,255,.15)",
                    borderRadius: "12px",
                    px: 2,
                    minWidth: "unset",

                    "&:hover": {
                      borderColor: "#A5CC39",
                    },
                  }}
                >
                  <Stack
                    spacing={1}
                    sx={{ flexDirection: "row", alignItems: "center", gap: 1 }}
                  >
                    <Avatar
                      src={languages.find((l) => l.code === language)?.flag}
                      sx={{
                        width: 22,
                        height: 22,
                      }}
                    />

                    <Typography
                      sx={{
                        color: "white",
                        fontWeight: 700,
                        fontSize: "0.9rem",
                      }}
                    >
                      {language}
                    </Typography>
                  </Stack>
                </Button>

                <Menu
                  anchorEl={languageAnchor}
                  open={Boolean(languageAnchor)}
                  onClose={() => setLanguageAnchor(null)}
                  slotProps={{
                    paper: {
                      sx: {
                        mt: 1.2,
                        borderRadius: 2,
                        minWidth: 160,
                        overflow: "hidden",
                        boxShadow: "0 20px 50px rgba(0,0,0,0.25)",
                        border: "1px solid rgba(255,255,255,0.08)",
                        background: "#0B2236",
                      },
                    },
                  }}
                >
                  {languages.map((lang) => (
                    <MenuItem
                      key={lang.code}
                      onClick={() => handleLanguageChange(lang.code)}
                      sx={{
                        py: 1,
                        px: 2,
                        display: "flex",
                        alignItems: "center",
                        gap: 1.5,
                        color: "white",

                        "&:hover": {
                          backgroundColor: "rgba(165,204,57,0.12)",
                        },
                      }}
                    >
                      <Box
                        component="img"
                        src={lang.flag}
                        alt={lang.name}
                        sx={{
                          width: 18,
                          height: 18,
                          borderRadius: "50%",
                          objectFit: "cover",
                          display: "block",
                        }}
                      />

                      <Typography
                        sx={{
                          fontSize: "0.9rem",
                          fontWeight: 500,
                          lineHeight: 1,
                        }}
                      >
                        {lang.name}
                      </Typography>
                    </MenuItem>
                  ))}
                </Menu>
              </Box>
            </Tooltip>

            <Button
              startIcon={<AccountCircleIcon />}
              sx={{
                color: "white",
                border: "1px solid rgba(255,255,255,.15)",
                borderRadius: "12px",
                px: 2.5,
                textTransform: "none",
                fontWeight: 600,
              }}
            >
              Login
            </Button>

            <Button
              variant="contained"
              sx={{
                background: "linear-gradient(135deg,#A5CC39,#8CB62F)",

                color: "#fff",

                borderRadius: "12px",

                px: 3.5,
                py: 1.2,

                fontWeight: 700,

                textTransform: "none",
                
                boxShadow: "0 10px 30px rgba(165,204,57,.35)",

                "&:hover": {
                  background: "linear-gradient(135deg,#92BC31,#7CA227)",
                },
              }}
            >
              Request a Quote
            </Button>
          </Stack>

          {/* MOBILE BUTTON */}
          <IconButton
            onClick={() => setDrawerOpen(true)}
            sx={{
              display: {
                xs: "flex",
                md: "none",
              },
              color: "white",
            }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </Container>

      {/* MOBILE MENU */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        slotProps={{
          paper: {
            sx: {
              width: "100%",
              background: "linear-gradient(180deg,#00192D,#0B2236)",
            },
          },
        }}
      >
        <Box sx={{ p: 3 }}>
          <Stack
            direction="row"
            sx={{
              alignItems: "center",
              mb: 6,
              justifyContent: "space-between",
            }}
          >
            <Typography
              sx={{
                color: "white",
                fontWeight: 800,
                fontSize: "1.3rem",
              }}
            >
              POLYTEK
            </Typography>

            <IconButton onClick={() => setDrawerOpen(false)}>
              <CloseIcon
                sx={{
                  color: "white",
                }}
              />
            </IconButton>
          </Stack>

          <List>
            {navLinks.map((link, index) => (
              <motion.div
                key={link}
                initial={{
                  opacity: 0,
                  x: 40,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                }}
                transition={{
                  delay: index * 0.1,
                }}
              >
                <ListItemButton
                  sx={{
                    py: 2.5,

                    borderBottom: "1px solid rgba(255,255,255,.08)",
                  }}
                >
                  <Typography
                    sx={{
                      color: "white",
                      fontSize: "1.2rem",
                      fontWeight: 600,
                    }}
                  >
                    {link}
                  </Typography>
                </ListItemButton>
              </motion.div>
            ))}
          </List>

          <Stack spacing={2} sx={{ mt: 4 }}>
            <Button
              fullWidth
              startIcon={
                <Avatar
                  src={languages.find((l) => l.code === language)?.flag}
                  sx={{
                    width: 22,
                    height: 22,
                  }}
                />
              }
              onClick={(e) => setLanguageAnchor(e.currentTarget)}
              sx={{
                color: "white",
                borderColor: "rgba(255,255,255,.2)",
                py: 1.5,
              }}
            >
              {language}
            </Button>
          </Stack>

          <Button
            fullWidth
            variant="contained"
            sx={{
              mt: 5,

              py: 1.8,

              borderRadius: "14px",

              background: "linear-gradient(135deg,#A5CC39,#8CB62F)",

              fontWeight: 700,

              fontSize: "1rem",

              textTransform: "none",
            }}
          >
            Request a Quote
          </Button>
        </Box>
      </Drawer>
    </AppBar>
  );
}

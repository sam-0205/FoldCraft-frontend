"use client";
import {
  Box,
  Container,
  Grid,
  Typography,
  Link as MuiLink,
  Divider,
} from "@mui/material";
import Link from "next/link";
import { useAuthStore } from "@/lib/store";

const LINKS = {
  Learn: [
    { label: "Explore", href: "/explore" },
    { label: "Categories", href: "/categories" },
    { label: "Video Tutorials", href: "/tutorials" },
  ],
  Account: [
    { label: "Sign In", href: "/login" },
    { label: "Create Account", href: "/register" },
    { label: "My Profile", href: "/profile" },
  ],
  Difficulty: [
    { label: "Beginner", href: "/explore?difficulty=BEGINNER" },
    { label: "Intermediate", href: "/explore?difficulty=INTERMEDIATE" },
    { label: "Expert", href: "/explore?difficulty=EXPERT" },
  ],
};

export default function Footer() {
  const { isAuthenticated } = useAuthStore();
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "#1a1a2e",
        color: "rgba(255,255,255,0.7)",
        pt: 8,
        pb: 4,
        mt: "auto",
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={6}>
          {/* Brand */}
          <Grid item xs={12} md={4}>
            <Box display="flex" alignItems="center" gap={1} mb={2}>
              <Box
                sx={{
                  width: 28,
                  height: 28,
                  background: "linear-gradient(135deg, #c8873a, #e8a55a)",
                  clipPath:
                    "polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)",
                }}
              />
              <Typography
                fontFamily='"DM Serif Display", serif'
                color="white"
                fontSize="1.2rem"
              >
                FoldCraft
              </Typography>
            </Box>
            <Typography variant="body2" lineHeight={1.8} maxWidth={280}>
              The art of origami, brought to life. Learn to fold paper into
              beautiful creations — from simple cranes to complex masterpieces.
            </Typography>
          </Grid>

          {/* Links */}
          {Object.entries(LINKS)
            .filter(([section]) => section !== "Account" || !isAuthenticated)
            .map(([section, links]) => (
              <Grid item xs={6} sm={4} md={2.5} key={section}>
                <Typography
                  variant="caption"
                  color="white"
                  fontWeight={700}
                  sx={{
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    display: "block",
                    mb: 2,
                  }}
                >
                  {section}
                </Typography>
                <Box display="flex" flexDirection="column" gap={1}>
                  {links.map((link) => (
                    <MuiLink
                      key={link.href}
                      component={Link}
                      href={link.href}
                      sx={{
                        color: "rgba(255,255,255,0.6)",
                        textDecoration: "none",
                        fontSize: "0.875rem",
                        "&:hover": { color: "#c8873a" },
                        transition: "color 0.2s",
                      }}
                    >
                      {link.label}
                    </MuiLink>
                  ))}
                </Box>
              </Grid>
            ))}
        </Grid>

        <Divider sx={{ borderColor: "rgba(255,255,255,0.08)", my: 4 }} />

        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          flexWrap="wrap"
          gap={2}
        >
          <Typography variant="caption" color="rgba(255,255,255,0.4)">
            © {new Date().getFullYear()} FoldCraft. Built with ❤️ for paper
            folders everywhere.
          </Typography>
          <Typography variant="caption" color="rgba(255,255,255,0.4)">
            Made with Next.js · Spring Boot · Neon PostgreSQL
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

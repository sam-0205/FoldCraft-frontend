"use client";

import {
  Box,
  Typography,
  Button,
  Container,
  Grid,
  Chip,
  Skeleton,
  Card,
  CardContent,
} from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import Link from "next/link";
import { useQuery } from "react-query";
import { useAuthStore } from "@/lib/store";
import { origamiApi } from "@/lib/api";
import { Origami } from "@/types";
import OrigamiCard from "@/components/origami/OrigamiCard";
import { CATEGORY_CONFIG } from "@/lib/helpers";
import { OrigamiCategory } from "@/types";
import { motion } from "framer-motion";

const MotionBox = motion(Box);

const STATS = [
  { value: "200+", label: "Origami Models" },
  { value: "10", label: "Categories" },
  { value: "5", label: "Difficulty Levels" },
  { value: "100%", label: "Free to Learn" },
];

export default function HomePage() {
  const { isAuthenticated } = useAuthStore();
  const { data: featured, isLoading } = useQuery<Origami[]>(
    "featured",
    () => origamiApi.getFeatured().then((r) => r.data),
    { staleTime: 60_000 },
  );

  return (
    <Box>
      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <Box
        className="fold-line"
        sx={{
          minHeight: { xs: "90vh", md: "85vh" },
          display: "flex",
          alignItems: "center",
          background:
            "linear-gradient(135deg, #1a1a2e 0%, #2d2d4e 50%, #1a1a2e 100%)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Decorative folded paper shapes */}
        {[...Array(6)].map((_, i) => (
          <Box
            key={i}
            sx={{
              position: "absolute",
              width: 80 + i * 40,
              height: 80 + i * 40,
              border: "1px solid rgba(200,135,58,0.15)",
              transform: `rotate(${15 * i}deg) translate(${i % 2 === 0 ? "-" : ""}${50 + i * 30}px, ${i * 20}px)`,
              right: { xs: "-20%", md: "5%" },
              top: "50%",
              marginTop: -(40 + i * 20),
            }}
          />
        ))}

        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={7}>
              <MotionBox
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <Chip
                  icon={
                    <AutoAwesomeIcon sx={{ fontSize: "0.9rem !important" }} />
                  }
                  label="The Art of Paper Folding"
                  sx={{
                    bgcolor: "rgba(200,135,58,0.15)",
                    color: "#e8a55a",
                    fontWeight: 600,
                    mb: 3,
                    border: "1px solid rgba(200,135,58,0.3)",
                  }}
                />
                <Typography
                  variant="h1"
                  sx={{
                    fontSize: { xs: "3rem", md: "5rem" },
                    color: "white",
                    lineHeight: 1.1,
                    mb: 3,
                  }}
                >
                  Fold Your Way{" "}
                  <Box
                    component="span"
                    sx={{
                      background: "linear-gradient(135deg, #c8873a, #e8a55a)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    to Mastery
                  </Box>
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    color: "rgba(255,255,255,0.7)",
                    mb: 4,
                    maxWidth: 480,
                    fontSize: "1.1rem",
                  }}
                >
                  From simple cranes to complex dragons — explore hundreds of
                  origami tutorials across every skill level. Watch, learn, and
                  create.
                </Typography>
                <Box display="flex" gap={2} flexWrap="wrap">
                  <Button
                    component={Link}
                    href="/explore"
                    variant="contained"
                    size="large"
                    endIcon={<ArrowForwardIcon />}
                    sx={{
                      background: "linear-gradient(135deg, #c8873a, #e8a55a)",
                      color: "white",
                      px: 4,
                      py: 1.5,
                      fontSize: "1rem",
                      "&:hover": {
                        background: "linear-gradient(135deg, #a06820, #c8873a)",
                      },
                    }}
                  >
                    Start Exploring
                  </Button>
                  <Button
                    component={Link}
                    href="/categories"
                    variant="outlined"
                    size="large"
                    sx={{
                      borderColor: "rgba(255,255,255,0.3)",
                      color: "white",
                      px: 4,
                      py: 1.5,
                    }}
                  >
                    Browse Categories
                  </Button>
                </Box>
              </MotionBox>
            </Grid>

            {/* Stats */}
            <Grid item xs={12} md={5}>
              <MotionBox
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              >
                <Grid container spacing={2}>
                  {STATS.map((s, i) => (
                    <Grid item xs={6} key={i}>
                      <Box
                        sx={{
                          p: 3,
                          borderRadius: 3,
                          border: "1px solid rgba(255,255,255,0.1)",
                          background: "rgba(255,255,255,0.05)",
                          backdropFilter: "blur(10px)",
                          textAlign: "center",
                        }}
                      >
                        <Typography
                          variant="h3"
                          sx={{
                            color: "#e8a55a",
                            fontFamily: '"DM Serif Display", serif',
                            fontSize: "2.5rem",
                          }}
                        >
                          {s.value}
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{ color: "rgba(255,255,255,0.6)" }}
                        >
                          {s.label}
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </MotionBox>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ── Categories Grid ───────────────────────────────────────────── */}
      <Box sx={{ py: 10, bgcolor: "#faf8f5" }}>
        <Container maxWidth="lg">
          <Box textAlign="center" mb={6}>
            <Typography
              variant="h2"
              sx={{ fontSize: { xs: "2rem", md: "3rem" }, mb: 2 }}
            >
              Explore by Category
            </Typography>
            <Typography color="text.secondary" variant="body1">
              Find the perfect origami for your interests
            </Typography>
          </Box>
          <Grid container spacing={2}>
            {Object.entries(CATEGORY_CONFIG).map(([key, val]) => (
              <Grid item xs={6} sm={4} md={2.4} key={key}>
                <Card
                  component={Link}
                  href={`/explore?category=${key}`}
                  sx={{
                    textDecoration: "none",
                    textAlign: "center",
                    p: 2,
                    cursor: "pointer",
                    border: "2px solid transparent",
                    "&:hover": {
                      borderColor: "secondary.main",
                      transform: "translateY(-6px)",
                    },
                  }}
                >
                  <Typography fontSize="2rem" mb={1}>
                    {val.emoji}
                  </Typography>
                  <Typography variant="body2" fontWeight={600}>
                    {val.label}
                  </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ── Featured Origamis ─────────────────────────────────────────── */}
      <Box sx={{ py: 10, bgcolor: "white" }}>
        <Container maxWidth="lg">
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="flex-end"
            mb={6}
          >
            <Box>
              <Typography
                variant="h2"
                sx={{ fontSize: { xs: "2rem", md: "3rem" }, mb: 1 }}
              >
                Featured Designs
              </Typography>
              <Typography color="text.secondary">
                Handpicked favourites to get you started
              </Typography>
            </Box>
            <Button
              component={Link}
              href="/explore"
              endIcon={<ArrowForwardIcon />}
              sx={{ display: { xs: "none", md: "flex" } }}
            >
              View All
            </Button>
          </Box>

          <Grid container spacing={3}>
            {isLoading
              ? [...Array(4)].map((_, i) => (
                  <Grid item xs={12} sm={6} md={3} key={i}>
                    <Skeleton
                      variant="rounded"
                      height={340}
                      sx={{ borderRadius: 4 }}
                    />
                  </Grid>
                ))
              : featured?.slice(0, 4).map((origami) => (
                  <Grid item xs={12} sm={6} md={3} key={origami.id}>
                    <OrigamiCard origami={origami} />
                  </Grid>
                ))}
          </Grid>

          <Box textAlign="center" mt={4} display={{ xs: "block", md: "none" }}>
            <Button
              component={Link}
              href="/explore"
              variant="outlined"
              endIcon={<ArrowForwardIcon />}
            >
              View All Origamis
            </Button>
          </Box>
        </Container>
      </Box>

      {/* ── CTA Banner ────────────────────────────────────────────────── */}

      {!isAuthenticated && (
        <Box
          sx={{
            py: 10,
            background: "linear-gradient(135deg, #c8873a 0%, #e8a55a 100%)",
            textAlign: "center",
          }}
        >
          <Container maxWidth="sm">
            <Typography
              variant="h2"
              sx={{
                color: "white",
                mb: 2,
                fontSize: { xs: "2rem", md: "3rem" },
              }}
            >
              Ready to Start Folding?
            </Typography>
            <Typography
              sx={{
                color: "rgba(255,255,255,0.85)",
                mb: 4,
                fontSize: "1.1rem",
              }}
            >
              Join thousands of origami enthusiasts. Track your progress, save
              favourites, and unlock tutorials from beginner to expert.
            </Typography>
            <Box display="flex" gap={2} justifyContent="center" flexWrap="wrap">
              <Button
                component={Link}
                href="/register"
                variant="contained"
                size="large"
                sx={{
                  bgcolor: "white",
                  color: "#c8873a",
                  px: 4,
                  "&:hover": { bgcolor: "#f5f5f5" },
                }}
              >
                Create Free Account
              </Button>
              <Button
                component={Link}
                href="/explore"
                variant="outlined"
                size="large"
                sx={{ borderColor: "white", color: "white", px: 4 }}
              >
                Browse Without Signing In
              </Button>
            </Box>
          </Container>
        </Box>
      )}
    </Box>
  );
}

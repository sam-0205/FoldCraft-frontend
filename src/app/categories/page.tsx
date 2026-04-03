'use client';

import {
  Box, Container, Grid, Typography, Card,
  CardContent, Button,
} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Link from 'next/link';
import { CATEGORY_CONFIG, DIFFICULTY_CONFIG } from '@/lib/helpers';
import { OrigamiCategory, DifficultyLevel } from '@/types';

export default function CategoriesPage() {
  return (
    <Box sx={{ bgcolor: '#faf8f5', minHeight: '100vh', py: 8 }}>
      <Container maxWidth="lg">
        <Box mb={8} textAlign="center">
          <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '3.5rem' }, mb: 2 }}>
            Browse by Category
          </Typography>
          <Typography color="text.secondary" variant="body1" sx={{ maxWidth: 500, mx: 'auto' }}>
            Whether you love animals, geometry, or seasonal designs — there's something for everyone.
          </Typography>
        </Box>

        {/* Category Cards */}
        <Typography variant="h4" mb={3} sx={{ fontSize: '1.6rem' }}>
          By Style
        </Typography>
        <Grid container spacing={3} mb={8}>
          {(Object.entries(CATEGORY_CONFIG) as [OrigamiCategory, { label: string; emoji: string }][]).map(
            ([key, val]) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={key}>
                <Card
                  component={Link}
                  href={`/explore?category=${key}`}
                  sx={{
                    textDecoration: 'none', p: 1, cursor: 'pointer',
                    border: '2px solid transparent',
                    '&:hover': { borderColor: 'secondary.main' },
                  }}
                >
                  <CardContent sx={{ textAlign: 'center', py: 3 }}>
                    <Typography fontSize="3rem" mb={1.5}>{val.emoji}</Typography>
                    <Typography variant="h6" fontWeight={700} mb={0.5}>
                      {val.label}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" mb={2}>
                      Explore all {val.label.toLowerCase()} origami
                    </Typography>
                    <Button
                      size="small"
                      variant="outlined"
                      endIcon={<ArrowForwardIcon fontSize="small" />}
                      sx={{ borderRadius: 50 }}
                    >
                      Browse
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            )
          )}
        </Grid>

        {/* Difficulty Section */}
        <Typography variant="h4" mb={3} sx={{ fontSize: '1.6rem' }}>
          By Difficulty
        </Typography>
        <Grid container spacing={3}>
          {(Object.entries(DIFFICULTY_CONFIG) as [DifficultyLevel, { label: string; color: string; bg: string }][]).map(
            ([key, val]) => (
              <Grid item xs={12} sm={6} md={4} key={key}>
                <Card
                  component={Link}
                  href={`/explore?difficulty=${key}`}
                  sx={{
                    textDecoration: 'none',
                    border: `2px solid ${val.color}22`,
                    '&:hover': { borderColor: val.color },
                  }}
                >
                  <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2, p: 3 }}>
                    <Box
                      sx={{
                        width: 56, height: 56, borderRadius: '50%',
                        bgcolor: val.bg,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Typography fontWeight={700} color={val.color} fontSize="0.85rem">
                        {key.slice(0, 3)}
                      </Typography>
                    </Box>
                    <Box flexGrow={1}>
                      <Typography variant="h6" fontWeight={700} color={val.color}>
                        {val.label}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {key === 'BEGINNER' && 'Perfect for first-timers'}
                        {key === 'EASY' && 'Simple folds, great results'}
                        {key === 'INTERMEDIATE' && 'A satisfying challenge'}
                        {key === 'ADVANCED' && 'Complex and rewarding'}
                        {key === 'EXPERT' && 'Master-level creations'}
                      </Typography>
                    </Box>
                    <ArrowForwardIcon sx={{ color: val.color, flexShrink: 0 }} />
                  </CardContent>
                </Card>
              </Grid>
            )
          )}
        </Grid>
      </Container>
    </Box>
  );
}

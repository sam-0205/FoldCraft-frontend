'use client';

import {
  Box, Container, Grid, Typography, Avatar, Paper,
  Tabs, Tab, Chip, Button, Skeleton, Divider,
} from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PersonIcon from '@mui/icons-material/Person';
import EditIcon from '@mui/icons-material/Edit';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { useQuery } from 'react-query';
import { useAuthStore } from '@/lib/store';
import { userApi } from '@/lib/api';
import { Origami } from '@/types';
import OrigamiCard from '@/components/origami/OrigamiCard';

export default function ProfilePage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAuthStore();
  const [tab, setTab] = useState(0);

  useEffect(() => {
    if (!isAuthenticated) router.push('/login');
  }, [isAuthenticated, router]);

  const { data: favorites, isLoading: favLoading } = useQuery<Origami[]>(
    'favorites',
    () => userApi.getFavorites().then((r) => r.data),
    { enabled: isAuthenticated && tab === 0 }
  );

  const { data: completed, isLoading: compLoading } = useQuery<Origami[]>(
    'completed',
    () => userApi.getCompleted().then((r) => r.data),
    { enabled: isAuthenticated && tab === 1 }
  );

  if (!user) return null;

  return (
    <Box sx={{ bgcolor: '#faf8f5', minHeight: '100vh' }}>
      {/* Hero banner */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #1a1a2e 0%, #2d2d4e 100%)',
          py: 8,
        }}
      >
        <Container maxWidth="lg">
          <Box display="flex" alignItems="center" gap={3} flexWrap="wrap">
            <Avatar
              src={user.avatarUrl}
              sx={{
                width: 100, height: 100,
                bgcolor: 'secondary.main',
                fontSize: '2.5rem',
                border: '4px solid rgba(255,255,255,0.2)',
              }}
            >
              {user.displayName?.[0]?.toUpperCase()}
            </Avatar>
            <Box>
              <Typography variant="h2" sx={{ color: 'white', fontSize: { xs: '1.8rem', md: '2.5rem' }, mb: 0.5 }}>
                {user.displayName}
              </Typography>
              <Typography sx={{ color: 'rgba(255,255,255,0.6)' }}>@{user.username}</Typography>
              <Box display="flex" gap={1} mt={1}>
                <Chip
                  label={user.role}
                  size="small"
                  sx={{ bgcolor: 'rgba(200,135,58,0.3)', color: '#e8a55a', fontWeight: 700 }}
                />
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Grid container spacing={4}>
          {/* Sidebar */}
          <Grid item xs={12} md={3}>
            <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: '1px solid', borderColor: 'divider' }}>
              <Typography variant="subtitle2" color="text.secondary" mb={2}
                sx={{ textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Account Info
              </Typography>
              <Box display="flex" flexDirection="column" gap={1.5}>
                <Box>
                  <Typography variant="caption" color="text.secondary">Email</Typography>
                  <Typography variant="body2" fontWeight={500}>{user.email}</Typography>
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary">Member Since</Typography>
                  <Typography variant="body2" fontWeight={500}>
                    {new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                  </Typography>
                </Box>
              </Box>
              <Divider sx={{ my: 2 }} />
              <Box display="flex" gap={2} textAlign="center">
                <Box flex={1}>
                  <Typography variant="h5" color="secondary.main" fontFamily='"DM Serif Display", serif'>
                    {favorites?.length ?? '—'}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">Saved</Typography>
                </Box>
                <Box flex={1}>
                  <Typography variant="h5" color="success.main" fontFamily='"DM Serif Display", serif'>
                    {completed?.length ?? '—'}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">Completed</Typography>
                </Box>
              </Box>
            </Paper>
          </Grid>

          {/* Main content */}
          <Grid item xs={12} md={9}>
            <Tabs
              value={tab}
              onChange={(_, v) => setTab(v)}
              sx={{ mb: 4, borderBottom: '1px solid', borderColor: 'divider' }}
            >
              <Tab
                icon={<FavoriteIcon fontSize="small" />}
                iconPosition="start"
                label={`Favorites ${favorites ? `(${favorites.length})` : ''}`}
              />
              <Tab
                icon={<CheckCircleIcon fontSize="small" />}
                iconPosition="start"
                label={`Completed ${completed ? `(${completed.length})` : ''}`}
              />
            </Tabs>

            {/* Favorites Tab */}
            {tab === 0 && (
              <Grid container spacing={3}>
                {favLoading
                  ? [...Array(6)].map((_, i) => (
                      <Grid item xs={12} sm={6} md={4} key={i}>
                        <Skeleton variant="rounded" height={320} sx={{ borderRadius: 3 }} />
                      </Grid>
                    ))
                  : favorites?.length === 0
                  ? (
                      <Grid item xs={12}>
                        <Box textAlign="center" py={8}>
                          <Typography fontSize="3rem">❤️</Typography>
                          <Typography variant="h6" mt={2} mb={1}>No favorites yet</Typography>
                          <Typography color="text.secondary" mb={3}>
                            Save origamis you love while browsing
                          </Typography>
                          <Button component={Link} href="/explore" variant="contained">
                            Explore Origamis
                          </Button>
                        </Box>
                      </Grid>
                    )
                  : favorites?.map((origami) => (
                      <Grid item xs={12} sm={6} md={4} key={origami.id}>
                        <OrigamiCard origami={origami} />
                      </Grid>
                    ))}
              </Grid>
            )}

            {/* Completed Tab */}
            {tab === 1 && (
              <Grid container spacing={3}>
                {compLoading
                  ? [...Array(6)].map((_, i) => (
                      <Grid item xs={12} sm={6} md={4} key={i}>
                        <Skeleton variant="rounded" height={320} sx={{ borderRadius: 3 }} />
                      </Grid>
                    ))
                  : completed?.length === 0
                  ? (
                      <Grid item xs={12}>
                        <Box textAlign="center" py={8}>
                          <Typography fontSize="3rem">✅</Typography>
                          <Typography variant="h6" mt={2} mb={1}>Nothing completed yet</Typography>
                          <Typography color="text.secondary" mb={3}>
                            Mark origamis as done to track your progress
                          </Typography>
                          <Button component={Link} href="/explore" variant="contained">
                            Start Learning
                          </Button>
                        </Box>
                      </Grid>
                    )
                  : completed?.map((origami) => (
                      <Grid item xs={12} sm={6} md={4} key={origami.id}>
                        <OrigamiCard origami={{ ...origami, isCompleted: true }} />
                      </Grid>
                    ))}
              </Grid>
            )}
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

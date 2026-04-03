'use client';

import {
  Box, Container, Grid, Typography, Chip, Button,
  Divider, Skeleton, Avatar, Tabs, Tab, Paper,
  IconButton, Tooltip, Breadcrumbs,
} from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import LayersIcon from '@mui/icons-material/Layers';
import VisibilityIcon from '@mui/icons-material/Visibility';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import PlayCircleIcon from '@mui/icons-material/PlayCircle';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useQuery } from 'react-query';
import { useState } from 'react';
import { origamiApi } from '@/lib/api';
import { Origami } from '@/types';
import { DIFFICULTY_CONFIG, CATEGORY_CONFIG, formatTime } from '@/lib/helpers';
import { useAuthStore } from '@/lib/store';
import toast from 'react-hot-toast';
import dynamic from 'next/dynamic';

const ReactPlayer = dynamic(() => import('react-player/youtube'), { ssr: false });

export default function OrigamiDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  const [tab, setTab] = useState(0);
  const [isFav, setIsFav] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [favLoading, setFavLoading] = useState(false);

  const { data: origami, isLoading } = useQuery<Origami>(
    ['origami', id],
    () => origamiApi.getById(Number(id)).then((r) => {
      setIsFav(r.data.isFavorited ?? false);
      setIsDone(r.data.isCompleted ?? false);
      return r.data;
    }),
    { enabled: !!id }
  );

  const handleFavorite = async () => {
    if (!isAuthenticated) { toast.error('Sign in to save favorites'); return; }
    setFavLoading(true);
    try {
      await origamiApi.toggleFavorite(Number(id));
      setIsFav(!isFav);
      toast.success(isFav ? 'Removed from favorites' : '❤️ Added to favorites');
    } catch { toast.error('Something went wrong'); }
    finally { setFavLoading(false); }
  };

  const handleComplete = async () => {
    if (!isAuthenticated) { toast.error('Sign in to track progress'); return; }
    try {
      await origamiApi.toggleCompleted(Number(id));
      setIsDone(!isDone);
      toast.success(isDone ? 'Marked as incomplete' : '🎉 Marked as completed!');
    } catch { toast.error('Something went wrong'); }
  };

  if (isLoading) return <DetailSkeleton />;
  if (!origami) return null;

  const diff = DIFFICULTY_CONFIG[origami.difficulty];
  const cat = CATEGORY_CONFIG[origami.category];

  return (
    <Box sx={{ bgcolor: '#faf8f5', minHeight: '100vh' }}>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        {/* Breadcrumb */}
        <Breadcrumbs sx={{ mb: 3 }}>
          <Link href="/" style={{ color: 'inherit', textDecoration: 'none' }}>Home</Link>
          <Link href="/explore" style={{ color: 'inherit', textDecoration: 'none' }}>Explore</Link>
          <Typography color="text.primary" noWrap sx={{ maxWidth: 200 }}>{origami.title}</Typography>
        </Breadcrumbs>

        <Grid container spacing={5}>
          {/* LEFT: Image + Video */}
          <Grid item xs={12} md={6}>
            {/* Hero Image */}
            <Box
              sx={{
                borderRadius: 4, overflow: 'hidden',
                aspectRatio: '4/3', mb: 2,
                boxShadow: '0 8px 40px rgba(26,26,46,0.15)',
                position: 'relative',
                bgcolor: '#e0ddd8',
              }}
            >
              {origami.imageUrl ? (
                <Box
                  component="img"
                  src={origami.imageUrl}
                  alt={origami.title}
                  sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              ) : (
                <Box
                  display="flex" alignItems="center" justifyContent="center"
                  height="100%" fontSize="6rem"
                >
                  {cat.emoji}
                </Box>
              )}
            </Box>

            {/* YouTube Video */}
            {origami.youtubeUrl && (
              <Box>
                <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 2 }}>
                  <Tab label="Image" />
                  <Tab label="Video Tutorial" icon={<PlayCircleIcon />} iconPosition="start" />
                </Tabs>
                {tab === 1 && (
                  <Box sx={{ borderRadius: 3, overflow: 'hidden', aspectRatio: '16/9' }}>
                    <ReactPlayer
                      url={origami.youtubeUrl}
                      width="100%"
                      height="100%"
                      controls
                    />
                  </Box>
                )}
              </Box>
            )}
          </Grid>

          {/* RIGHT: Details */}
          <Grid item xs={12} md={6}>
            {/* Category + Difficulty */}
            <Box display="flex" gap={1} mb={2} flexWrap="wrap">
              <Chip
                label={`${cat.emoji} ${cat.label}`}
                sx={{ bgcolor: 'primary.main', color: 'white', fontWeight: 600 }}
              />
              <Chip
                label={diff.label}
                sx={{ bgcolor: diff.bg, color: diff.color, fontWeight: 700 }}
              />
              {origami.isFeatured && (
                <Chip label="⭐ Featured" sx={{ bgcolor: '#fff8e1', color: '#f57f17', fontWeight: 700 }} />
              )}
            </Box>

            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: '2rem', md: '2.8rem' },
                lineHeight: 1.15, mb: 2,
              }}
            >
              {origami.title}
            </Typography>

            <Typography variant="body1" color="text.secondary" sx={{ mb: 3, lineHeight: 1.8 }}>
              {origami.description}
            </Typography>

            {/* Meta info */}
            <Paper
              elevation={0}
              sx={{
                display: 'flex', gap: 3, p: 2, mb: 3,
                bgcolor: 'rgba(26,26,46,0.04)', borderRadius: 3,
                flexWrap: 'wrap',
              }}
            >
              {origami.estimatedTimeMinutes && (
                <Box display="flex" alignItems="center" gap={1}>
                  <AccessTimeIcon sx={{ color: 'secondary.main' }} />
                  <Box>
                    <Typography variant="caption" color="text.secondary">Time</Typography>
                    <Typography variant="body2" fontWeight={600}>{formatTime(origami.estimatedTimeMinutes)}</Typography>
                  </Box>
                </Box>
              )}
              {origami.stepsCount && (
                <Box display="flex" alignItems="center" gap={1}>
                  <LayersIcon sx={{ color: 'secondary.main' }} />
                  <Box>
                    <Typography variant="caption" color="text.secondary">Steps</Typography>
                    <Typography variant="body2" fontWeight={600}>{origami.stepsCount}</Typography>
                  </Box>
                </Box>
              )}
              <Box display="flex" alignItems="center" gap={1}>
                <VisibilityIcon sx={{ color: 'secondary.main' }} />
                <Box>
                  <Typography variant="caption" color="text.secondary">Views</Typography>
                  <Typography variant="body2" fontWeight={600}>{origami.viewCount?.toLocaleString()}</Typography>
                </Box>
              </Box>
            </Paper>

            {/* Paper info */}
            {(origami.paperSize || origami.paperType) && (
              <Box mb={3}>
                <Typography variant="caption" color="text.secondary" fontWeight={600}
                  sx={{ textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  Paper Requirements
                </Typography>
                <Box display="flex" gap={1} mt={0.5}>
                  {origami.paperSize && <Chip label={`📄 ${origami.paperSize}`} size="small" variant="outlined" />}
                  {origami.paperType && <Chip label={`✨ ${origami.paperType}`} size="small" variant="outlined" />}
                </Box>
              </Box>
            )}

            {/* Tags */}
            {origami.tags && origami.tags.length > 0 && (
              <Box mb={3}>
                <Typography variant="caption" color="text.secondary" fontWeight={600}
                  sx={{ textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  Tags
                </Typography>
                <Box display="flex" gap={0.8} mt={0.5} flexWrap="wrap">
                  {origami.tags.map((tag) => (
                    <Chip
                      key={tag}
                      label={`#${tag}`}
                      size="small"
                      component={Link}
                      href={`/explore?q=${tag}`}
                      clickable
                      sx={{ fontSize: '0.72rem' }}
                    />
                  ))}
                </Box>
              </Box>
            )}

            <Divider sx={{ mb: 3 }} />

            {/* Action buttons */}
            <Box display="flex" gap={2} flexWrap="wrap">
              <Button
                variant="contained"
                size="large"
                startIcon={isDone ? <CheckCircleIcon /> : <CheckCircleOutlineIcon />}
                onClick={handleComplete}
                sx={{
                  flex: 1,
                  bgcolor: isDone ? 'success.main' : 'primary.main',
                  '&:hover': { bgcolor: isDone ? 'success.dark' : 'primary.dark' },
                }}
              >
                {isDone ? 'Completed!' : 'Mark as Done'}
              </Button>
              <Button
                variant="outlined"
                size="large"
                startIcon={isFav ? <FavoriteIcon sx={{ color: 'secondary.main' }} /> : <FavoriteBorderIcon />}
                onClick={handleFavorite}
                disabled={favLoading}
                sx={{
                  flex: 1,
                  borderColor: isFav ? 'secondary.main' : 'divider',
                  color: isFav ? 'secondary.main' : 'text.primary',
                }}
              >
                {isFav ? 'Saved' : 'Save'}
              </Button>
            </Box>

            {origami.youtubeUrl && (
              <Button
                variant="text"
                startIcon={<PlayCircleIcon />}
                href={origami.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                sx={{ mt: 1, color: 'secondary.main' }}
              >
                Watch on YouTube
              </Button>
            )}
          </Grid>
        </Grid>

        {/* Steps Section */}
        {origami.steps && origami.steps.length > 0 && (
          <Box mt={8}>
            <Typography variant="h3" mb={4} sx={{ fontSize: { xs: '1.8rem', md: '2.4rem' } }}>
              Step-by-Step Instructions
            </Typography>
            <Grid container spacing={3}>
              {origami.steps.map((step, index) => (
                <Grid item xs={12} sm={6} md={4} key={index}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 3, borderRadius: 3,
                      border: '1px solid', borderColor: 'divider',
                      height: '100%',
                      transition: 'all 0.2s',
                      '&:hover': { borderColor: 'secondary.main', boxShadow: '0 4px 20px rgba(200,135,58,0.1)' },
                    }}
                  >
                    <Box
                      sx={{
                        width: 36, height: 36, borderRadius: '50%',
                        bgcolor: 'primary.main', color: 'white',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontWeight: 700, fontSize: '0.9rem', mb: 2,
                      }}
                    >
                      {index + 1}
                    </Box>
                    {step.imageUrl && (
                      <Box
                        component="img"
                        src={step.imageUrl}
                        alt={step.title}
                        sx={{ width: '100%', borderRadius: 2, mb: 2, aspectRatio: '4/3', objectFit: 'cover' }}
                      />
                    )}
                    <Typography variant="subtitle1" fontWeight={700} mb={1}>{step.title}</Typography>
                    <Typography variant="body2" color="text.secondary" lineHeight={1.7}>
                      {step.description}
                    </Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Box>
        )}
      </Container>
    </Box>
  );
}

function DetailSkeleton() {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Grid container spacing={5}>
        <Grid item xs={12} md={6}>
          <Skeleton variant="rounded" height={400} sx={{ borderRadius: 4, mb: 2 }} />
        </Grid>
        <Grid item xs={12} md={6}>
          <Skeleton width={120} height={32} sx={{ mb: 1 }} />
          <Skeleton height={60} sx={{ mb: 1 }} />
          <Skeleton height={40} sx={{ mb: 2 }} />
          <Skeleton height={100} sx={{ mb: 2 }} />
          <Skeleton height={80} sx={{ borderRadius: 3 }} />
        </Grid>
      </Grid>
    </Container>
  );
}

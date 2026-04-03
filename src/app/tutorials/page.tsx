'use client';

import {
  Box, Container, Grid, Typography, Card, CardContent,
  CardMedia, Chip, Skeleton,
} from '@mui/material';
import PlayCircleIcon from '@mui/icons-material/PlayCircle';
import Link from 'next/link';
import { useQuery } from 'react-query';
import { origamiApi } from '@/lib/api';
import { PaginatedResponse, Origami } from '@/types';
import { DIFFICULTY_CONFIG, CATEGORY_CONFIG, getYouTubeThumbnail, formatTime } from '@/lib/helpers';

export default function TutorialsPage() {
  const { data, isLoading } = useQuery<PaginatedResponse<Origami>>(
    ['tutorials'],
    () => origamiApi.getAll({ page: 0, size: 24 }).then((r) => r.data)
  );

  const withVideo = data?.content?.filter((o) => o.youtubeUrl || o.youtubeEmbedId) ?? [];

  return (
    <Box sx={{ bgcolor: '#faf8f5', minHeight: '100vh', py: 8 }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Box mb={8} textAlign="center">
          <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '3.5rem' }, mb: 2 }}>
            Video Tutorials
          </Typography>
          <Typography color="text.secondary" sx={{ maxWidth: 500, mx: 'auto', fontSize: '1.05rem' }}>
            Learn by watching. Every tutorial comes with a curated YouTube video so you can
            follow along at your own pace.
          </Typography>
        </Box>

        {/* Count badge */}
        {!isLoading && (
          <Box mb={4}>
            <Chip
              icon={<PlayCircleIcon />}
              label={`${withVideo.length} video tutorials available`}
              sx={{ bgcolor: 'primary.main', color: 'white', fontWeight: 600, fontSize: '0.9rem', py: 0.5, px: 1 }}
            />
          </Box>
        )}

        <Grid container spacing={3}>
          {isLoading
            ? [...Array(8)].map((_, i) => (
                <Grid item xs={12} sm={6} md={4} lg={3} key={i}>
                  <Skeleton variant="rounded" height={300} sx={{ borderRadius: 3 }} />
                </Grid>
              ))
            : withVideo.map((origami) => (
                <Grid item xs={12} sm={6} md={4} lg={3} key={origami.id}>
                  <TutorialCard origami={origami} />
                </Grid>
              ))}

          {!isLoading && withVideo.length === 0 && (
            <Grid item xs={12}>
              <Box textAlign="center" py={10}>
                <Typography fontSize="4rem">🎬</Typography>
                <Typography variant="h5" mt={2}>No video tutorials yet</Typography>
                <Typography color="text.secondary">Check back soon — tutorials are being added regularly.</Typography>
              </Box>
            </Grid>
          )}
        </Grid>
      </Container>
    </Box>
  );
}

function TutorialCard({ origami }: { origami: Origami }) {
  const diff = DIFFICULTY_CONFIG[origami.difficulty];
  const cat = CATEGORY_CONFIG[origami.category];
  const thumbnail =
    origami.thumbnailUrl ||
    (origami.youtubeEmbedId ? getYouTubeThumbnail(origami.youtubeEmbedId) : null) ||
    `https://picsum.photos/seed/${origami.id}/400/225`;

  return (
    <Card
      component={Link}
      href={`/origami/${origami.id}`}
      sx={{
        textDecoration: 'none', height: '100%', display: 'flex', flexDirection: 'column',
        '&:hover .play-overlay': { opacity: 1 },
      }}
    >
      {/* Thumbnail with play overlay */}
      <Box sx={{ position: 'relative', paddingTop: '56.25%', overflow: 'hidden' }}>
        <CardMedia
          component="img"
          image={thumbnail}
          alt={origami.title}
          sx={{
            position: 'absolute', inset: 0, width: '100%', height: '100%',
            objectFit: 'cover', transition: 'transform 0.4s ease',
            '&:hover': { transform: 'scale(1.05)' },
          }}
        />
        {/* Play button overlay */}
        <Box
          className="play-overlay"
          sx={{
            position: 'absolute', inset: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'rgba(26,26,46,0.5)',
            opacity: 0, transition: 'opacity 0.3s',
          }}
        >
          <PlayCircleIcon sx={{ fontSize: 64, color: 'white', filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.5))' }} />
        </Box>

        {/* Duration chip */}
        {origami.estimatedTimeMinutes && (
          <Chip
            label={formatTime(origami.estimatedTimeMinutes)}
            size="small"
            sx={{
              position: 'absolute', bottom: 8, right: 8,
              bgcolor: 'rgba(0,0,0,0.75)', color: 'white',
              fontWeight: 700, fontSize: '0.72rem',
            }}
          />
        )}
      </Box>

      <CardContent sx={{ flexGrow: 1, pt: 2 }}>
        <Box display="flex" gap={0.8} mb={1} flexWrap="wrap">
          <Chip label={cat.emoji + ' ' + cat.label} size="small" sx={{ fontSize: '0.68rem', height: 20 }} />
          <Chip
            label={diff.label}
            size="small"
            sx={{ bgcolor: diff.bg, color: diff.color, fontSize: '0.68rem', height: 20, fontWeight: 700 }}
          />
        </Box>
        <Typography
          variant="subtitle1"
          fontWeight={700}
          sx={{
            lineHeight: 1.3, display: '-webkit-box',
            WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
          }}
        >
          {origami.title}
        </Typography>
        {origami.stepsCount && (
          <Typography variant="caption" color="text.secondary" mt={0.5} display="block">
            {origami.stepsCount} steps
          </Typography>
        )}
      </CardContent>
    </Card>
  );
}

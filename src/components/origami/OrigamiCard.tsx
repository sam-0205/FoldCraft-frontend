'use client';

import {
  Card, CardMedia, CardContent, CardActions,
  Typography, Chip, Box, IconButton, Tooltip,
} from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PlayCircleOutlineIcon from '@mui/icons-material/PlayCircleOutline';
import LayersIcon from '@mui/icons-material/Layers';
import Link from 'next/link';
import { Origami } from '@/types';
import { DIFFICULTY_CONFIG, CATEGORY_CONFIG, formatTime, getYouTubeThumbnail } from '@/lib/helpers';
import { origamiApi } from '@/lib/api';
import { useAuthStore } from '@/lib/store';
import { useState } from 'react';
import toast from 'react-hot-toast';

interface Props {
  origami: Origami;
  onUpdate?: (updated: Origami) => void;
}

export default function OrigamiCard({ origami, onUpdate }: Props) {
  const { isAuthenticated } = useAuthStore();
  const [isFav, setIsFav] = useState(origami.isFavorited ?? false);
  const [isDone, setIsDone] = useState(origami.isCompleted ?? false);

  const diff = DIFFICULTY_CONFIG[origami.difficulty];
  const cat = CATEGORY_CONFIG[origami.category];

  const thumbnail =
    origami.thumbnailUrl ||
    (origami.youtubeEmbedId ? getYouTubeThumbnail(origami.youtubeEmbedId) : null) ||
    `https://picsum.photos/seed/${origami.id}/400/300`;

  const handleFavorite = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!isAuthenticated) { toast.error('Sign in to save favorites'); return; }
    try {
      await origamiApi.toggleFavorite(origami.id);
      setIsFav(!isFav);
      toast.success(isFav ? 'Removed from favorites' : 'Added to favorites');
      onUpdate?.({ ...origami, isFavorited: !isFav });
    } catch {
      toast.error('Something went wrong');
    }
  };

  const handleComplete = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!isAuthenticated) { toast.error('Sign in to track progress'); return; }
    try {
      await origamiApi.toggleCompleted(origami.id);
      setIsDone(!isDone);
      toast.success(isDone ? 'Marked as incomplete' : '🎉 Marked as completed!');
    } catch {
      toast.error('Something went wrong');
    }
  };

  return (
    <Card
      component={Link}
      href={`/origami/${origami.id}`}
      sx={{
        textDecoration: 'none', display: 'flex', flexDirection: 'column',
        height: '100%', position: 'relative',
        '&:hover .card-overlay': { opacity: 1 },
      }}
    >
      {/* Thumbnail */}
      <Box sx={{ position: 'relative', overflow: 'hidden', paddingTop: '66%' }}>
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
        {/* Overlay */}
        <Box
          className="card-overlay"
          sx={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to top, rgba(26,26,46,0.7) 0%, transparent 60%)',
            opacity: 0, transition: 'opacity 0.3s ease',
            display: 'flex', alignItems: 'flex-end', p: 2,
          }}
        >
          {origami.youtubeEmbedId && (
            <Box display="flex" alignItems="center" gap={0.5} color="white">
              <PlayCircleOutlineIcon />
              <Typography variant="caption" fontWeight={600}>Watch Tutorial</Typography>
            </Box>
          )}
        </Box>

        {/* Difficulty badge */}
        <Box sx={{ position: 'absolute', top: 10, left: 10 }}>
          <Chip
            label={diff.label}
            size="small"
            sx={{ bgcolor: diff.bg, color: diff.color, fontWeight: 700, fontSize: '0.7rem' }}
          />
        </Box>

        {/* Featured star */}
        {origami.isFeatured && (
          <Box sx={{ position: 'absolute', top: 10, right: 10 }}>
            <Chip label="⭐ Featured" size="small"
              sx={{ bgcolor: '#fff8e1', color: '#f57f17', fontWeight: 700, fontSize: '0.7rem' }} />
          </Box>
        )}

        {/* Done badge */}
        {isDone && (
          <Box sx={{ position: 'absolute', bottom: 10, right: 10 }}>
            <CheckCircleIcon sx={{ color: '#4caf50', fontSize: 28, filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))' }} />
          </Box>
        )}
      </Box>

      {/* Content */}
      <CardContent sx={{ flexGrow: 1, pb: 0 }}>
        <Box display="flex" alignItems="center" gap={0.5} mb={0.5}>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            {cat.emoji} {cat.label}
          </Typography>
        </Box>
        <Typography
          variant="h6"
          sx={{
            fontFamily: '"DM Serif Display", serif',
            fontSize: '1.05rem',
            lineHeight: 1.3,
            mb: 0.5,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {origami.title}
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            lineHeight: 1.5,
          }}
        >
          {origami.description}
        </Typography>
      </CardContent>

      {/* Meta + Actions */}
      <CardActions sx={{ px: 2, pb: 2, pt: 1, justifyContent: 'space-between' }}>
        <Box display="flex" gap={2} color="text.secondary">
          {origami.estimatedTimeMinutes && (
            <Box display="flex" alignItems="center" gap={0.4}>
              <AccessTimeIcon sx={{ fontSize: 14 }} />
              <Typography variant="caption">{formatTime(origami.estimatedTimeMinutes)}</Typography>
            </Box>
          )}
          {origami.stepsCount && (
            <Box display="flex" alignItems="center" gap={0.4}>
              <LayersIcon sx={{ fontSize: 14 }} />
              <Typography variant="caption">{origami.stepsCount} steps</Typography>
            </Box>
          )}
        </Box>

        <Box display="flex" gap={0.5}>
          <Tooltip title={isDone ? 'Mark incomplete' : 'Mark complete'}>
            <IconButton size="small" onClick={handleComplete} sx={{ color: isDone ? 'success.main' : 'action.disabled' }}>
              <CheckCircleIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title={isFav ? 'Remove from favorites' : 'Add to favorites'}>
            <IconButton size="small" onClick={handleFavorite} sx={{ color: isFav ? 'secondary.main' : 'action.disabled' }}>
              {isFav ? <FavoriteIcon fontSize="small" /> : <FavoriteBorderIcon fontSize="small" />}
            </IconButton>
          </Tooltip>
        </Box>
      </CardActions>
    </Card>
  );
}

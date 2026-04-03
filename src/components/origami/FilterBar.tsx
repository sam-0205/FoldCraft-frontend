'use client';

import { Box, Chip, Typography } from '@mui/material';
import { DifficultyLevel, OrigamiCategory } from '@/types';
import { DIFFICULTY_CONFIG, CATEGORY_CONFIG } from '@/lib/helpers';

interface FilterBarProps {
  selectedCategory: string;
  selectedDifficulty: string;
  selectedSort: string;
  onCategoryChange: (val: string) => void;
  onDifficultyChange: (val: string) => void;
  onSortChange: (val: string) => void;
}

const DIFFICULTIES = ['ALL', ...Object.keys(DIFFICULTY_CONFIG)] as const;
const CATEGORIES = ['ALL', ...Object.keys(CATEGORY_CONFIG)] as const;
const SORTS = [
  { value: 'newest', label: 'Newest' },
  { value: 'oldest', label: 'Oldest' },
  { value: 'popular', label: 'Popular' },
];

export default function FilterBar({
  selectedCategory,
  selectedDifficulty,
  selectedSort,
  onCategoryChange,
  onDifficultyChange,
  onSortChange,
}: FilterBarProps) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      {/* Categories */}
      <Box>
        <Typography variant="caption" color="text.secondary" fontWeight={600}
          sx={{ textTransform: 'uppercase', letterSpacing: '0.08em', mb: 1, display: 'block' }}>
          Category
        </Typography>
        <Box display="flex" flexWrap="wrap" gap={0.8}>
          {CATEGORIES.map((cat) => {
            const isAll = cat === 'ALL';
            const config = isAll ? null : CATEGORY_CONFIG[cat as OrigamiCategory];
            const isActive = selectedCategory === (isAll ? '' : cat);
            return (
              <Chip
                key={cat}
                label={isAll ? '🗂 All' : `${config!.emoji} ${config!.label}`}
                onClick={() => onCategoryChange(isAll ? '' : cat)}
                variant={isActive ? 'filled' : 'outlined'}
                sx={{
                  fontWeight: isActive ? 700 : 500,
                  bgcolor: isActive ? 'primary.main' : 'transparent',
                  color: isActive ? 'white' : 'text.primary',
                  borderColor: isActive ? 'primary.main' : 'divider',
                  '&:hover': { bgcolor: isActive ? 'primary.dark' : 'action.hover' },
                  transition: 'all 0.2s ease',
                }}
              />
            );
          })}
        </Box>
      </Box>

      {/* Difficulty */}
      <Box>
        <Typography variant="caption" color="text.secondary" fontWeight={600}
          sx={{ textTransform: 'uppercase', letterSpacing: '0.08em', mb: 1, display: 'block' }}>
          Difficulty
        </Typography>
        <Box display="flex" flexWrap="wrap" gap={0.8}>
          {DIFFICULTIES.map((diff) => {
            const isAll = diff === 'ALL';
            const config = isAll ? null : DIFFICULTY_CONFIG[diff as DifficultyLevel];
            const isActive = selectedDifficulty === (isAll ? '' : diff);
            return (
              <Chip
                key={diff}
                label={isAll ? 'All Levels' : config!.label}
                onClick={() => onDifficultyChange(isAll ? '' : diff)}
                variant={isActive ? 'filled' : 'outlined'}
                sx={{
                  fontWeight: isActive ? 700 : 500,
                  bgcolor: isActive ? (isAll ? 'primary.main' : config!.bg) : 'transparent',
                  color: isActive ? (isAll ? 'white' : config!.color) : 'text.secondary',
                  borderColor: isActive ? (isAll ? 'primary.main' : config!.color) : 'divider',
                  '&:hover': { opacity: 0.85 },
                  transition: 'all 0.2s ease',
                }}
              />
            );
          })}
        </Box>
      </Box>

      {/* Sort */}
      <Box>
        <Typography variant="caption" color="text.secondary" fontWeight={600}
          sx={{ textTransform: 'uppercase', letterSpacing: '0.08em', mb: 1, display: 'block' }}>
          Sort By
        </Typography>
        <Box display="flex" gap={0.8}>
          {SORTS.map((s) => {
            const isActive = selectedSort === s.value;
            return (
              <Chip
                key={s.value}
                label={s.label}
                onClick={() => onSortChange(s.value)}
                variant={isActive ? 'filled' : 'outlined'}
                sx={{
                  fontWeight: isActive ? 700 : 500,
                  bgcolor: isActive ? 'secondary.main' : 'transparent',
                  color: isActive ? 'white' : 'text.primary',
                  borderColor: isActive ? 'secondary.main' : 'divider',
                  '&:hover': { opacity: 0.85 },
                }}
              />
            );
          })}
        </Box>
      </Box>
    </Box>
  );
}

'use client';

import {
  Box, Container, Grid, Typography, Pagination,
  InputBase, Paper, Skeleton, Select, MenuItem,
  FormControl, InputLabel,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useQuery } from 'react-query';
import { origamiApi } from '@/lib/api';
import { PaginatedResponse, Origami } from '@/types';
import OrigamiCard from '@/components/origami/OrigamiCard';
import FilterBar from '@/components/origami/FilterBar';

function ExploreContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [page, setPage] = useState(0);
  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [searchInput, setSearchInput] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [difficulty, setDifficulty] = useState('');
  const [sort, setSort] = useState('newest');

  const queryKey = ['origamis', page, category, difficulty, sort, search];

  const { data, isLoading } = useQuery<PaginatedResponse<Origami>>(
    queryKey,
    () => {
      if (search) {
        return origamiApi.search(search, page, 12).then((r) => r.data);
      }
      return origamiApi
        .getAll({ page, size: 12, sort, category: category || undefined, difficulty: difficulty || undefined })
        .then((r) => r.data);
    },
    { keepPreviousData: true }
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearch(searchInput);
    setPage(0);
  };

  return (
    <Container maxWidth="xl" sx={{ py: 6 }}>
      {/* Header */}
      <Box mb={4}>
        <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '3rem' }, mb: 1 }}>
          Explore Origami
        </Typography>
        <Typography color="text.secondary">
          {data ? `${data.totalElements.toLocaleString()} designs to discover` : 'Discover hundreds of origami designs'}
        </Typography>
      </Box>

      {/* Search bar */}
      <Paper
        component="form"
        onSubmit={handleSearch}
        sx={{
          display: 'flex', alignItems: 'center',
          border: '2px solid', borderColor: 'divider',
          borderRadius: 50, px: 3, py: 1, mb: 4, maxWidth: 600,
          boxShadow: 'none',
          '&:focus-within': { borderColor: 'primary.main' },
          transition: 'border-color 0.2s',
        }}
      >
        <SearchIcon sx={{ color: 'text.secondary', mr: 1 }} />
        <InputBase
          fullWidth
          placeholder="Search by name, style, or theme…"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          sx={{ fontSize: '1rem' }}
        />
      </Paper>

      <Grid container spacing={4}>
        {/* Filters Sidebar */}
        <Grid item xs={12} md={3}>
          <Box
            sx={{
              position: { md: 'sticky' },
              top: 90,
              p: 3,
              borderRadius: 3,
              border: '1px solid',
              borderColor: 'divider',
              bgcolor: 'white',
            }}
          >
            <Typography variant="h6" mb={2} fontFamily='"DM Serif Display", serif'>
              Filter & Sort
            </Typography>
            <FilterBar
              selectedCategory={category}
              selectedDifficulty={difficulty}
              selectedSort={sort}
              onCategoryChange={(v) => { setCategory(v); setPage(0); }}
              onDifficultyChange={(v) => { setDifficulty(v); setPage(0); }}
              onSortChange={(v) => { setSort(v); setPage(0); }}
            />
          </Box>
        </Grid>

        {/* Cards Grid */}
        <Grid item xs={12} md={9}>
          {search && (
            <Box mb={2}>
              <Typography variant="body2" color="text.secondary">
                Showing results for{' '}
                <Box component="span" fontWeight={700} color="primary.main">
                  "{search}"
                </Box>
              </Typography>
            </Box>
          )}

          <Grid container spacing={3}>
            {isLoading
              ? [...Array(12)].map((_, i) => (
                  <Grid item xs={12} sm={6} lg={4} key={i}>
                    <Skeleton variant="rounded" height={340} sx={{ borderRadius: 4 }} />
                  </Grid>
                ))
              : data?.content?.length === 0
              ? (
                  <Grid item xs={12}>
                    <Box textAlign="center" py={10}>
                      <Typography fontSize="4rem">🔍</Typography>
                      <Typography variant="h5" mt={2}>No origamis found</Typography>
                      <Typography color="text.secondary">Try adjusting your filters or search terms</Typography>
                    </Box>
                  </Grid>
                )
              : data?.content?.map((origami) => (
                  <Grid item xs={12} sm={6} lg={4} key={origami.id}>
                    <OrigamiCard origami={origami} />
                  </Grid>
                ))}
          </Grid>

          {/* Pagination */}
          {data && data.totalPages > 1 && (
            <Box display="flex" justifyContent="center" mt={6}>
              <Pagination
                count={data.totalPages}
                page={page + 1}
                onChange={(_, val) => { setPage(val - 1); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                color="primary"
                shape="rounded"
                size="large"
              />
            </Box>
          )}
        </Grid>
      </Grid>
    </Container>
  );
}

export default function ExplorePage() {
  return (
    <Suspense>
      <ExploreContent />
    </Suspense>
  );
}

'use client';

import {
  AppBar, Toolbar, Typography, Button, IconButton,
  Box, Avatar, Menu, MenuItem, InputBase, Drawer,
  List, ListItem, ListItemText, Divider, useScrollTrigger,
  Slide, Badge,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import MenuIcon from '@mui/icons-material/Menu';
import FavoriteIcon from '@mui/icons-material/Favorite';
import CloseIcon from '@mui/icons-material/Close';
import { useState, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/lib/store';
import toast from 'react-hot-toast';

const NAV_LINKS = [
  { label: 'Explore', href: '/explore' },
  { label: 'Categories', href: '/categories' },
  { label: 'Tutorials', href: '/tutorials' },
];

export default function Navbar() {
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuthStore();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchVal, setSearchVal] = useState('');
  const searchRef = useRef<HTMLInputElement>(null);

  const trigger = useScrollTrigger({ threshold: 10 });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchVal.trim()) {
      router.push(`/explore?q=${encodeURIComponent(searchVal.trim())}`);
      setSearchOpen(false);
      setSearchVal('');
    }
  };

  const handleLogout = () => {
    logout();
    setAnchorEl(null);
    toast.success('Logged out successfully');
    router.push('/');
  };

  return (
    <>
      <Slide appear={false} direction="down" in={!trigger}>
        <AppBar position="sticky" color="transparent" elevation={0}>
          <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 2, md: 4 }, minHeight: 68 }}>
            {/* Logo */}
            <Link href="/" style={{ textDecoration: 'none' }}>
              <Box display="flex" alignItems="center" gap={1}>
                <Box
                  sx={{
                    width: 32, height: 32,
                    background: 'linear-gradient(135deg, #1a1a2e, #c8873a)',
                    clipPath: 'polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)',
                  }}
                />
                <Typography
                  variant="h6"
                  sx={{
                    fontFamily: '"DM Serif Display", serif',
                    color: 'primary.main',
                    fontSize: '1.3rem',
                    letterSpacing: '-0.02em',
                  }}
                >
                  FoldCraft
                </Typography>
              </Box>
            </Link>

            {/* Desktop nav */}
            <Box display={{ xs: 'none', md: 'flex' }} alignItems="center" gap={1}>
              {NAV_LINKS.map((link) => (
                <Button
                  key={link.href}
                  component={Link}
                  href={link.href}
                  sx={{ color: 'text.primary', fontWeight: 500, borderRadius: 2, px: 2 }}
                >
                  {link.label}
                </Button>
              ))}
            </Box>

            {/* Right actions */}
            <Box display="flex" alignItems="center" gap={1}>
              {/* Search */}
              {searchOpen ? (
                <Box
                  component="form"
                  onSubmit={handleSearch}
                  sx={{
                    display: 'flex', alignItems: 'center',
                    border: '1.5px solid', borderColor: 'primary.main',
                    borderRadius: 50, px: 2, py: 0.5, gap: 1,
                    background: 'white',
                  }}
                >
                  <InputBase
                    inputRef={searchRef}
                    autoFocus
                    placeholder="Search origamis…"
                    value={searchVal}
                    onChange={(e) => setSearchVal(e.target.value)}
                    sx={{ fontSize: '0.9rem', minWidth: 180 }}
                  />
                  <IconButton size="small" type="submit"><SearchIcon fontSize="small" /></IconButton>
                  <IconButton size="small" onClick={() => setSearchOpen(false)}>
                    <CloseIcon fontSize="small" />
                  </IconButton>
                </Box>
              ) : (
                <IconButton onClick={() => setSearchOpen(true)} size="small">
                  <SearchIcon />
                </IconButton>
              )}

              {isAuthenticated ? (
                <>
                  <IconButton component={Link} href="/profile/favorites" size="small">
                    <FavoriteIcon sx={{ color: 'secondary.main' }} />
                  </IconButton>
                  <Avatar
                    src={user?.avatarUrl}
                    sx={{ width: 36, height: 36, cursor: 'pointer', bgcolor: 'primary.main', fontSize: '0.9rem' }}
                    onClick={(e) => setAnchorEl(e.currentTarget)}
                  >
                    {user?.displayName?.[0]?.toUpperCase()}
                  </Avatar>
                  <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}
                    PaperProps={{ sx: { borderRadius: 3, mt: 1, minWidth: 160 } }}
                  >
                    <MenuItem component={Link} href="/profile" onClick={() => setAnchorEl(null)}>My Profile</MenuItem>
                    <MenuItem component={Link} href="/profile/favorites" onClick={() => setAnchorEl(null)}>Favorites</MenuItem>
                    <MenuItem component={Link} href="/profile/completed" onClick={() => setAnchorEl(null)}>Completed</MenuItem>
                    <Divider />
                    <MenuItem onClick={handleLogout} sx={{ color: 'error.main' }}>Logout</MenuItem>
                  </Menu>
                </>
              ) : (
                <Box display={{ xs: 'none', md: 'flex' }} gap={1}>
                  <Button component={Link} href="/login" variant="outlined" color="primary" size="small">
                    Sign In
                  </Button>
                  <Button component={Link} href="/register" variant="contained" color="primary" size="small">
                    Join Free
                  </Button>
                </Box>
              )}

              {/* Mobile hamburger */}
              <IconButton
                onClick={() => setDrawerOpen(true)}
                sx={{ display: { md: 'none' } }}
              >
                <MenuIcon />
              </IconButton>
            </Box>
          </Toolbar>
        </AppBar>
      </Slide>

      {/* Mobile Drawer */}
      <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}
        PaperProps={{ sx: { width: 280, borderRadius: '16px 0 0 16px', pt: 2 } }}
      >
        <Box px={3} pb={2} display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="h6" fontFamily='"DM Serif Display", serif'>FoldCraft</Typography>
          <IconButton onClick={() => setDrawerOpen(false)}><CloseIcon /></IconButton>
        </Box>
        <Divider />
        <List>
          {NAV_LINKS.map((link) => (
            <ListItem key={link.href} component={Link} href={link.href}
              onClick={() => setDrawerOpen(false)}
              sx={{ borderRadius: 2, mx: 1, cursor: 'pointer' }}
            >
              <ListItemText primary={link.label} />
            </ListItem>
          ))}
        </List>
        <Divider />
        <Box px={2} pt={2} display="flex" flexDirection="column" gap={1}>
          {isAuthenticated ? (
            <Button onClick={handleLogout} variant="outlined" color="error" fullWidth>Logout</Button>
          ) : (
            <>
              <Button component={Link} href="/login" variant="outlined" fullWidth onClick={() => setDrawerOpen(false)}>Sign In</Button>
              <Button component={Link} href="/register" variant="contained" fullWidth onClick={() => setDrawerOpen(false)}>Join Free</Button>
            </>
          )}
        </Box>
      </Drawer>
    </>
  );
}

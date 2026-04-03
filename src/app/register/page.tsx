'use client';

import {
  Box, Container, Typography, TextField, Button,
  Paper, Divider, InputAdornment, IconButton, Alert,
  LinearProgress, Tooltip,
} from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';
import BadgeIcon from '@mui/icons-material/Badge';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import CheckIcon from '@mui/icons-material/Check';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useAuthStore } from '@/lib/store';
import { authApi } from '@/lib/api';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

const MotionPaper = motion(Paper);

function getPasswordStrength(password: string) {
  let score = 0;
  if (password.length >= 6) score++;
  if (password.length >= 10) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  return score;
}

const STRENGTH_LABELS = ['', 'Weak', 'Fair', 'Good', 'Strong', 'Very Strong'];
const STRENGTH_COLORS = ['', '#e53935', '#fb8c00', '#fdd835', '#43a047', '#1b5e20'];

export default function RegisterPage() {
  const router = useRouter();
  const { setUser, setTokens } = useAuthStore();
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    username: '', email: '', password: '', displayName: '',
  });

  const strength = getPasswordStrength(form.password);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    if (error) setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.username || !form.email || !form.password) {
      setError('Please fill in all required fields');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    setLoading(true);
    try {
      const { data } = await authApi.register(form);
      setTokens(data.accessToken, data.refreshToken);
      setUser(data.user);
      toast.success('Account created! Welcome to FoldCraft 🎉');
      router.push('/');
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Registration failed. Please try again.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #faf8f5 0%, #f0ece6 100%)',
        display: 'flex', alignItems: 'center', py: 8,
      }}
    >
      <Container maxWidth="sm">
        <Box textAlign="center" mb={5}>
          <Box
            sx={{
              width: 56, height: 56, mx: 'auto', mb: 2,
              background: 'linear-gradient(135deg, #1a1a2e, #c8873a)',
              clipPath: 'polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)',
            }}
          />
          <Typography variant="h3" sx={{ fontSize: '2.2rem', mb: 1 }}>
            Join FoldCraft
          </Typography>
          <Typography color="text.secondary">
            Start your origami journey today — it's free
          </Typography>
        </Box>

        <MotionPaper
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          elevation={0}
          sx={{ p: { xs: 3, sm: 5 }, borderRadius: 4, border: '1px solid', borderColor: 'divider' }}
        >
          {error && (
            <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>{error}</Alert>
          )}

          <Box component="form" onSubmit={handleSubmit} display="flex" flexDirection="column" gap={2.5}>
            <TextField
              name="displayName"
              label="Display Name (optional)"
              value={form.displayName}
              onChange={handleChange}
              fullWidth
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <BadgeIcon sx={{ color: 'text.secondary' }} />
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              name="username"
              label="Username *"
              value={form.username}
              onChange={handleChange}
              fullWidth
              helperText="3–20 characters, no spaces"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <PersonIcon sx={{ color: 'text.secondary' }} />
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              name="email"
              label="Email *"
              type="email"
              value={form.email}
              onChange={handleChange}
              fullWidth
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <EmailIcon sx={{ color: 'text.secondary' }} />
                  </InputAdornment>
                ),
              }}
            />

            <Box>
              <TextField
                name="password"
                label="Password *"
                type={showPass ? 'text' : 'password'}
                value={form.password}
                onChange={handleChange}
                fullWidth
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockIcon sx={{ color: 'text.secondary' }} />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowPass(!showPass)} edge="end" size="small">
                        {showPass ? <VisibilityOffIcon /> : <VisibilityIcon />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
              {form.password && (
                <Box mt={1}>
                  <LinearProgress
                    variant="determinate"
                    value={(strength / 5) * 100}
                    sx={{
                      height: 4, borderRadius: 2,
                      bgcolor: '#e0e0e0',
                      '& .MuiLinearProgress-bar': { bgcolor: STRENGTH_COLORS[strength] },
                    }}
                  />
                  <Typography variant="caption" sx={{ color: STRENGTH_COLORS[strength], fontWeight: 600 }}>
                    {STRENGTH_LABELS[strength]}
                  </Typography>
                </Box>
              )}
            </Box>

            <Button
              type="submit"
              variant="contained"
              size="large"
              disabled={loading}
              fullWidth
              sx={{ py: 1.5, fontSize: '1rem', mt: 1 }}
            >
              {loading ? 'Creating account…' : 'Create Free Account'}
            </Button>
          </Box>

          <Divider sx={{ my: 3 }}>
            <Typography variant="caption" color="text.secondary">or</Typography>
          </Divider>

          <Box textAlign="center">
            <Typography variant="body2" color="text.secondary">
              Already have an account?{' '}
              <Link href="/login" style={{ color: '#c8873a', fontWeight: 700, textDecoration: 'none' }}>
                Sign in
              </Link>
            </Typography>
          </Box>
        </MotionPaper>

        {/* Perks */}
        <Box
          sx={{
            mt: 3, p: 3, borderRadius: 3,
            bgcolor: 'rgba(26,26,46,0.04)',
            display: 'flex', flexDirection: 'column', gap: 1,
          }}
        >
          {['Save unlimited favorites', 'Track your completed origamis', 'Access all tutorials for free'].map((perk) => (
            <Box key={perk} display="flex" alignItems="center" gap={1}>
              <CheckIcon sx={{ color: 'success.main', fontSize: 18 }} />
              <Typography variant="body2">{perk}</Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}

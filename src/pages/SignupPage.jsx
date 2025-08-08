import React from 'react';
import { Box, Button, Container, Divider, TextField, Typography, Link, Paper } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

// Icon Google svg nhỏ gọn
function GoogleIcon(props) {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" {...props}>
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.6 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.7 1.1 7.8 3l5.7-5.7C34.3 6.1 29.4 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.2-.1-2.3-.4-3.5z"/>
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.4 16.6 18.8 14 24 14c3 0 5.7 1.1 7.8 3l5.7-5.7C34.3 6.1 29.4 4 24 4 16.1 4 9.3 8.4 6.3 14.7z"/>
      <path fill="#4CAF50" d="M24 44c5.2 0 10.1-2 13.7-5.3l-6.3-5.2C29.3 36.1 26.8 37 24 37c-5.2 0-9.6-3.5-11.2-8.2l-6.5 5C9.3 39.6 16.1 44 24 44z"/>
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-1.1 3.2-3.6 5.7-6.6 7.3l.1.1 6.3 5.2c-.4.3 7.9-4.6 7.9-16.6 0-1.2-.1-2.3-.4-3.5z"/>
    </svg>
  );
}

export default function SignupPage() {
  const handleGoogle = () => {
    // TODO: thay bằng URL backend OAuth của bạn, ví dụ http://localhost:3000/auth/google
    window.location.href = '/auth/google';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const email = form.get('email');
    const password = form.get('password');
    // TODO: gọi API signup
    console.log('signup', { email, password });
  };

  return (
    <Container
      maxWidth="sm"
      sx={{
        minHeight: 'calc(100svh - 120px)',
        display: 'grid',
        placeItems: 'center',
        position: 'relative',
        zIndex: 1, 
        py: { xs: 6, md: 8 },
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: '100%',
          maxWidth: 520,
          p: { xs: 3, sm: 4.5 },
          borderRadius: 4,
          bgcolor: 'rgba(255,255,255,0.78)',
          border: '1px solid rgba(255,255,255,0.7)',
          boxShadow: '0 24px 80px rgba(16,24,40,0.15)',
          backdropFilter: 'blur(14px) saturate(160%)',
        }}
      >
        <Box sx={{ textAlign: 'center', mb: 2 }}>
          <Typography variant="h4" fontWeight={800} sx={{ letterSpacing: -0.3 }}>
            Tạo tài khoản
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Bắt đầu quản lý tài chính thông minh cùng CashinCheck
          </Typography>
        </Box>

        <Button
          variant="outlined"
          fullWidth
          onClick={handleGoogle}
          startIcon={<GoogleIcon />}
          sx={{
            textTransform: 'none',
            fontWeight: 700,
            mb: 2,
            py: 1.2,
            borderRadius: 2,
          }}
        >
          Tiếp tục với Google
        </Button>

        <Divider sx={{ my: 2 }}>hoặc</Divider>

        <Box component="form" onSubmit={handleSubmit} sx={{ display: 'grid', gap: 2 }}>
          <TextField
            name="email"
            label="Email"
            type="email"
            required
            fullWidth
          />
          <TextField
            name="password"
            label="Mật khẩu"
            type="password"
            required
            fullWidth
            helperText="Tối thiểu 6 ký tự"
          />
          <Button
            type="submit"
            variant="contained"
            size="large"
            sx={{
              fontWeight: 800,
              py: 1.3,
              borderRadius: 2,
              background: 'black',
            }}
          >
            Đăng ký
          </Button>
        </Box>

        <Box sx={{ textAlign: 'center', mt: 2.5 }}>
          <Typography variant="body2" color="text.secondary">
            Đã có tài khoản?{' '}
            <Link component={RouterLink} to="/login" underline="hover" fontWeight={700}>
              Đăng nhập
            </Link>
          </Typography>
        </Box>

        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 2, textAlign: 'center' }}>
          Khi tiếp tục, bạn đồng ý với <Link href="#" underline="hover">Điều khoản</Link> và <Link href="#" underline="hover">Chính sách bảo mật</Link>.
        </Typography>
      </Paper>
    </Container>
  );
}

import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import { Link as RouterLink } from 'react-router-dom';

function Header() {
  return (
    <AppBar
      position="fixed"
      elevation={3}
      sx={{ backgroundColor: '#ffffff', color: '#333', borderBottomLeftRadius: '5px', borderBottomRightRadius: '5px', fontFamily: 'Roboto, sans-serif', fontSize: '20px' }}
    >
      <Toolbar sx={{ justifyContent: 'flex-end', gap: 3 }}>
        <Link component={RouterLink} to="/" underline="hover" color="inherit" fontWeight="medium">
          Trang chủ
        </Link>
        <Link href="/connect" underline="hover" color="inherit" fontWeight="medium">
          Kết nối
        </Link>
        <Link href="/login" underline="hover" color="inherit" fontWeight="medium">
          Đăng nhập
        </Link>
        <Link component={RouterLink} to="/signup" underline="hover" fontWeight="medium" backgroundColor="black" color="white" padding={1} borderRadius={3}>
          Đăng kí
        </Link>
      </Toolbar>
    </AppBar>
  );
}

export default Header;

import React from 'react';
import Box from '@mui/material/Box';
import Section from '../components/Section';
import BackgroundFX from '../components/BackgroundFX';

const sections = [
  {
    title: 'Giới thiệu',
    content: 'CashinCheck giúp bạn theo dõi chi tiêu và đạt mục tiêu tài chính.',
    bg: 'transparent',
    chips: ['Theo dõi chi tiêu', 'Mục tiêu tiết kiệm', 'Đồng bộ đa thiết bị'],
  },
  {
    title: 'Tính năng nổi bật',
    content: 'Quản lý thu chi, thống kê, ngân sách, nhắc nhở thông minh...',
    bg: 'transparent',
    chips: ['Ngân sách linh hoạt', 'Báo cáo trực quan', 'Nhắc nhở hoá đơn'],
  },
  {
    title: 'Bắt đầu ngay',
    content: 'Đăng ký miễn phí và bắt đầu quản lý tài chính hiệu quả hơn!',
    bg: 'transparent',
    chips: ['Miễn phí', 'Không cần thẻ', 'Dùng ngay'],
  },
];

function HomePage() {
  return (
    <>
      <BackgroundFX />
      <Box
        component="main"
        sx={{
          position: 'relative',
          height: '100svh',
          overflowY: 'auto',
          scrollSnapType: 'y mandatory',
          scrollBehavior: 'smooth',
          background: 'transparent',
          zIndex: 1,
          textAlign: 'center',
        }}
      >
        {sections.map((section, index) => (
          <Section key={index} section={section} index={index} />
        ))}
      </Box>
    </>
  );
}

export default HomePage;

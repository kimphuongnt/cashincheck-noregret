import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import { motion } from 'framer-motion';
import { Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const MotionBox = motion(Box);
const fadeUp = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } } };
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } } };

function Section({ section, index }) {
  const navigate = useNavigate();

  const handleStartNow = () => {
    navigate('/signup');
  };

  return (
    <MotionBox
      component={motion.section}
      key={index}
      variants={stagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.35 }}
      sx={{
        minHeight: '100svh',
        display: 'grid',
        placeItems: 'center',
        scrollSnapAlign: 'start',
        backgroundColor: section.bg,
        px: { xs: 2, sm: 3 },
        position: 'relative',
      }}
    >
      <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1 }}>
        <MotionBox
          variants={fadeUp}
          sx={{
            p: { xs: 3, sm: 5 },
            borderRadius: 4,
            bgcolor: 'rgba(255,255,255,0.7)',
            boxShadow: '0 18px 60px rgba(16, 24, 40, 0.15)',
            backdropFilter: 'blur(14px) saturate(160%)',
            border: '1px solid rgba(255,255,255,0.7)'
          }}
        >
          <MotionBox variants={fadeUp}>
            <Typography variant="h2" fontWeight={800} gutterBottom>
              {section.title}
            </Typography>
          </MotionBox>
          <MotionBox variants={fadeUp}>
            <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
              {section.content}
            </Typography>
          </MotionBox>
          {section.chips && (
            <MotionBox variants={fadeUp}>
              <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" justifyContent="center" sx={{ mb: 3 }}>
                {section.chips.map((c, i) => (
                  <motion.div key={i} variants={fadeUp}>
                    <Chip label={c} variant="outlined" />
                  </motion.div>
                ))}
              </Stack>
            </MotionBox>
          )}
          {section.title === 'Bắt đầu' && (
            <MotionBox variants={fadeUp}>
              <motion.div whileHover={{ scale: 1.045 }} whileTap={{ scale: 0.97 }}>
                <Button
                  size="large"
                  onClick={handleStartNow}
                  sx={{
                    px: 3.8,
                    py: 1.6,
                    borderRadius: 3,
                    fontWeight: 800,
                    background: 'black',
                    color: '#fff',
                  }}
                >
                  Bắt đầu
                </Button>
              </motion.div>
            </MotionBox>
          )}
        </MotionBox>
      </Container>
    </MotionBox>
  );
}

export default Section;
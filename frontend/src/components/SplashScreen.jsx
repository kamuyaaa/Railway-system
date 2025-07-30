import { useEffect, useRef, useState } from 'react';
import { Box, Typography } from '@mui/material';

const SplashScreen = ({ onFinish }) => {
  const [progress, setProgress] = useState(0);
  const requestRef = useRef();
  const startTime = useRef(null);
  const duration = 3000; // 3 seconds

  const animate = (timestamp) => {
    if (!startTime.current) startTime.current = timestamp;
    const elapsed = timestamp - startTime.current;
    const newProgress = Math.min(elapsed / duration, 1);
    setProgress(newProgress);
    
    if (newProgress < 1) {
      requestRef.current = requestAnimationFrame(animate);
    } else {
      onFinish();
    }
  };

  useEffect(() => {
    requestRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(requestRef.current);
  }, [onFinish]);

  // Calculate train position (0 to 100%)
  const trainPosition = progress * 100;

  return (
    <Box
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: '#1a237e', // Madaraka blue
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden'
      }}
    >
      {/* Track */}
      <Box
        sx={{
          width: '100%',
          height: '4px',
          backgroundColor: 'rgba(255, 255, 255, 0.2)',
          position: 'relative',
          mx: 4
        }}
      >
        {/* Moving train */}
        <Box
          sx={{
            position: 'absolute',
            left: `${trainPosition}%`,
            top: '-18px',
            transform: 'translateX(-50%)',
            width: '40px',
            height: '40px',
            backgroundColor: '#e65100', // Madaraka orange
            borderRadius: '8px',
            '&::before': {
              content: '""',
              position: 'absolute',
              width: '12px',
              height: '12px',
              backgroundColor: 'rgba(255, 255, 255, 0.7)',
              borderRadius: '50%',
              top: '8px',
              left: '8px'
            },
            '&::after': {
              content: '""',
              position: 'absolute',
              width: '60px',
              height: '10px',
              backgroundColor: '#e65100',
              borderRadius: '4px',
              top: '15px',
              left: '40px'
            }
          }}
        />
      </Box>

      {/* Progress indicator */}
      <Box
        sx={{
          width: '80%',
          height: '4px',
          backgroundColor: 'rgba(255, 255, 255, 0.1)',
          mt: 4,
          borderRadius: '2px',
          overflow: 'hidden'
        }}
      >
        <Box
          sx={{
            width: `${progress * 100}%`,
            height: '100%',
            backgroundColor: '#fff',
            transition: 'width 0.1s linear'
          }}
        />
      </Box>

      {/* App name */}
      <Typography
        variant="h4"
        sx={{
          mt: 4,
          color: 'white',
          fontWeight: 'bold',
          opacity: progress * 1.5, // Fade in effect
          transform: `translateY(${20 - progress * 20}px)`,
          transition: 'all 0.5s ease-out'
        }}
      >
        Madaraka Express
      </Typography>
    </Box>
  );
};

export default SplashScreen;
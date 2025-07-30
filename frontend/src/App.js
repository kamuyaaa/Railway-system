import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import { useEffect, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import BookTicket from './pages/BookTicket';
import MyTickets from './pages/MyTickets';
import Admin from './pages/Admin';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1a237e', // Madaraka Express blue
    },
    secondary: {
      main: '#e65100', // Madaraka Express orange
    },
  },
});

const SplashScreen = ({ onFinish }) => {
  const [progress, setProgress] = useState(0);
  const animationRef = useRef();

  useEffect(() => {
    let startTime;
    const duration = 3000; // 3 seconds

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const newProgress = Math.min(elapsed / duration, 1);
      setProgress(newProgress);
      
      if (newProgress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      } else {
        onFinish();
      }
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [onFinish]);

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      backgroundColor: '#1a237e',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 9999
    }}>
      {/* Train Track */}
      <div style={{
        width: '80%',
        height: '4px',
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        position: 'relative',
        margin: '20px 0'
      }}>
        {/* Animated Train */}
        <div style={{
          position: 'absolute',
          left: `${progress * 100}%`,
          top: '-18px',
          transform: 'translateX(-50%)',
          width: '40px',
          height: '40px',
          backgroundColor: '#e65100',
          borderRadius: '8px',
        }}>
          {/* Train windows */}
          <div style={{
            position: 'absolute',
            width: '12px',
            height: '12px',
            backgroundColor: 'rgba(255, 255, 255, 0.7)',
            borderRadius: '50%',
            top: '8px',
            left: '8px'
          }}></div>
        </div>
      </div>

      {/* Progress Bar */}
      <div style={{
        width: '80%',
        height: '4px',
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        marginTop: '40px',
        borderRadius: '2px',
        overflow: 'hidden'
      }}>
        <div style={{
          width: `${progress * 100}%`,
          height: '100%',
          backgroundColor: '#fff',
          transition: 'width 0.1s linear'
        }}></div>
      </div>

      {/* App Title */}
      <h1 style={{
        marginTop: '40px',
        color: 'white',
        opacity: progress * 1.5,
        transform: `translateY(${20 - progress * 20}px)`,
        transition: 'all 0.5s ease-out'
      }}>
        Madaraka Express
      </h1>
    </div>
  );
};

function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {showSplash ? (
        <SplashScreen onFinish={() => setShowSplash(false)} />
      ) : (
        <Router>
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/book" element={<BookTicket />} />
            <Route path="/my-tickets" element={<MyTickets />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
          <Footer />
        </Router>
      )}
    </ThemeProvider>
  );
}

export default App;
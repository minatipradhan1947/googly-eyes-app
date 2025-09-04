import React, { useState, useEffect } from 'react';
import Eye from './components/Eye.js';
import CustomCursor from './components/CustomCursor.js';

const App = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [clickCount, setClickCount] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (event) => {
      setMousePosition({ x: event.clientX, y: event.clientY });

      const target = event.target;
      if (
        target.closest(
          'button, a, [role="button"], input, textarea, select'
        )
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    const handleClick = () => {
      setClickCount((prev) => prev + 1);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleClick);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleClick);
    };
  }, []);

  return React.createElement(
    'div',
    {
      className: 'flex justify-center items-center min-h-screen w-full select-none bg-gradient-radial from-gray-50 to-gray-200',
    },
    React.createElement(CustomCursor, { position: mousePosition, isHovering: isHovering }),
    React.createElement(
      'div',
      { className: 'flex gap-10' },
      React.createElement(Eye, { mousePosition: mousePosition, clickCount: clickCount }),
      React.createElement(Eye, { mousePosition: mousePosition, clickCount: clickCount })
    )
  );
};

export default App;
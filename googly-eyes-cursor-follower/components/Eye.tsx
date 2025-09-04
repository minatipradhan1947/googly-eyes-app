import React, { useRef, useEffect, useState } from 'react';

interface EyeProps {
  mousePosition: { x: number; y: number };
  clickCount: number;
}

const Eye: React.FC<EyeProps> = ({ mousePosition, clickCount }) => {
  const eyeRef = useRef<HTMLDivElement>(null);
  const pupilRef = useRef<HTMLDivElement>(null);
  const [isBlinking, setIsBlinking] = useState(false);
  const prevClickCountRef = useRef(clickCount);
  const blinkAnimationTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    if (!eyeRef.current || !pupilRef.current) {
      return;
    }

    const eyeRect = eyeRef.current.getBoundingClientRect();
    const eyeCenterX = eyeRect.left + eyeRect.width / 2;
    const eyeCenterY = eyeRect.top + eyeRect.height / 2;

    const deltaX = mousePosition.x - eyeCenterX;
    const deltaY = mousePosition.y - eyeCenterY;

    const angle = Math.atan2(deltaY, deltaX);

    const eyeballRadius = eyeRect.width / 2;
    const pupilRadius = pupilRef.current.getBoundingClientRect().width / 2;
    const maxPupilMovement = eyeballRadius - pupilRadius - 10;

    const pupilX = Math.cos(angle) * maxPupilMovement;
    const pupilY = Math.sin(angle) * maxPupilMovement;

    pupilRef.current.style.transform = `translate(${pupilX}px, ${pupilY}px)`;
    pupilRef.current.style.transition = 'transform 0.1s ease-out';
  }, [mousePosition]);

  const triggerBlink = () => {
    if (blinkAnimationTimeoutRef.current) {
      clearTimeout(blinkAnimationTimeoutRef.current);
    }
    setIsBlinking(true);
    blinkAnimationTimeoutRef.current = window.setTimeout(() => {
      setIsBlinking(false);
    }, 300); // Animation duration
  };

  // Trigger blink on click
  useEffect(() => {
    if (prevClickCountRef.current !== clickCount) {
      triggerBlink();
      prevClickCountRef.current = clickCount;
    }
  }, [clickCount]);

  // Trigger random blinks
  useEffect(() => {
    let randomBlinkIntervalId: number;

    const scheduleNextBlink = () => {
      const randomDelay = Math.random() * 5000 + 2000; // Blink every 2-7 seconds
      randomBlinkIntervalId = window.setTimeout(() => {
        triggerBlink();
        scheduleNextBlink();
      }, randomDelay);
    };
    scheduleNextBlink();

    return () => {
      clearTimeout(randomBlinkIntervalId);
      if (blinkAnimationTimeoutRef.current) {
        clearTimeout(blinkAnimationTimeoutRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={eyeRef}
      className={`w-64 h-64 bg-white rounded-full flex items-center justify-center relative shadow-xl shadow-[inset_0_4px_15px_rgba(0,0,0,0.15)] border-2 border-white ${
        isBlinking ? 'blinking' : ''
      }`}
    >
      <div
        ref={pupilRef}
        className="w-28 h-28 bg-black rounded-full absolute"
      >
        {/* Pupil is now solid black */}
      </div>
    </div>
  );
};

export default Eye;
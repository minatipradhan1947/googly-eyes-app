import React from 'react';

interface CustomCursorProps {
  position: { x: number; y: number };
  isHovering: boolean;
}

const CustomCursor: React.FC<CustomCursorProps> = ({
  position,
  isHovering,
}) => {
  const scale = isHovering ? 1.5 : 1;

  // Parent div for positioning. It has no transition, so it moves instantly.
  return (
    <div
      className="fixed pointer-events-none z-50"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
      }}
    >
      {/* Child div for visual representation and animation. */}
      {/* This ensures the scaling animation never interferes with positioning. */}
      <div
        className="w-3 h-3 rounded-full bg-black/40"
        style={{
          transform: `translate(-50%, -50%) scale(${scale})`,
          transition: 'transform 0.2s ease-in-out',
        }}
      />
    </div>
  );
};

export default CustomCursor;

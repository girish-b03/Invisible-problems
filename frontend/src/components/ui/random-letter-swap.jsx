import React, { useState, useEffect, useRef, useCallback } from 'react';

const DEFAULT_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%&*';

/**
 * RandomLetterSwap Component
 * Replaces characters with rapid randomized substitutions before settling on the original text.
 */
export function RandomLetterSwap({
  label = '',
  className = '',
  staggerDuration = 0.025,
  characters = DEFAULT_CHARS,
  transition = { duration: 0.6, type: 'spring' },
  triggerOnHover = true,
  ...props
}) {
  const [displayText, setDisplayText] = useState(label);
  const [isHovered, setIsHovered] = useState(false);
  const animationRef = useRef(null);
  const iterationRef = useRef(0);

  const startAnimation = useCallback(() => {
    if (!label) return;
    if (animationRef.current) cancelAnimationFrame(animationRef.current);

    iterationRef.current = 0;
    const totalSteps = label.length * 4;
    const charsArray = label.split('');

    const animate = () => {
      iterationRef.current += 0.35;

      const newText = charsArray
        .map((char, index) => {
          if (char === ' ') return ' ';
          if (index < iterationRef.current / 3) {
            return char;
          }
          return characters[Math.floor(Math.random() * characters.length)];
        })
        .join('');

      setDisplayText(newText);

      if (iterationRef.current < totalSteps) {
        animationRef.current = requestAnimationFrame(animate);
      } else {
        setDisplayText(label);
      }
    };

    animationRef.current = requestAnimationFrame(animate);
  }, [label, characters]);

  useEffect(() => {
    setDisplayText(label);
  }, [label]);

  useEffect(() => {
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, []);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (triggerOnHover) {
      startAnimation();
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  return (
    <span
      className={`inline-block select-none transition-colors duration-200 ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      {displayText}
    </span>
  );
}

export default RandomLetterSwap;

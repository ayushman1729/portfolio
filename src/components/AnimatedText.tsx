import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';

interface AnimatedCharProps {
  char: string;
  range: [number, number];
  progress: MotionValue<number>;
}

const AnimatedChar: React.FC<AnimatedCharProps> = ({ char, range, progress }) => {
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <span className="relative inline-block whitespace-pre">
      <span className="opacity-20">{char}</span>
      <motion.span
        aria-hidden="true"
        style={{ opacity }}
        className="absolute inset-0"
      >
        {char}
      </motion.span>
    </span>
  );
};

interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  className = '',
  style,
}) => {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  const words = text.split(' ');
  const totalChars = text.length;
  let charCursor = 0;

  return (
    <p ref={containerRef} className={className} style={style}>
      {words.map((word, wIdx) => {
        const wordChars = word.split('');
        const wordStart = charCursor;
        charCursor += word.length + (wIdx < words.length - 1 ? 1 : 0);

        return (
          <React.Fragment key={wIdx}>
            <span className="inline-block whitespace-nowrap">
              {wordChars.map((char, cIdx) => {
                const idx = wordStart + cIdx;
                const start = idx / totalChars;
                const end = Math.min(1, (idx + 1) / totalChars);
                return (
                  <AnimatedChar
                    key={cIdx}
                    char={char}
                    range={[start, end]}
                    progress={scrollYProgress}
                  />
                );
              })}
            </span>
            {wIdx < words.length - 1 && ' '}
          </React.Fragment>
        );
      })}
    </p>
  );
};

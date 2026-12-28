import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

export default function MagneticButton({
  children,
  className = '',
  fillClassName = 'bg-cobalt',
  href,
  target,
  rel,
  download,
  onClick,
  type = 'button',
  disabled = false,
  strength = 0.28,
  ariaLabel,
}) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setPos({ x, y });
  };

  const handleLeave = () => {
    setHovered(false);
    setPos({ x: 0, y: 0 });
  };

  const inner = (
    <>
      <span
        className={`pointer-events-none absolute inset-0 rounded-[inherit] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${fillClassName} ${
          hovered ? 'translate-y-0 scale-110' : 'translate-y-[108%] scale-100'
        }`}
      />
      <span className="relative z-10 flex items-center justify-center gap-2 transition-colors duration-300">
        {children}
      </span>
    </>
  );

  const baseClass = `relative inline-flex items-center justify-center overflow-hidden cursor-pointer select-none ${className}`;

  if (href) {
    return (
      <motion.a
        ref={ref}
        href={href}
        target={target}
        rel={rel}
        download={download}
        aria-label={ariaLabel}
        onClick={onClick}
        onMouseMove={handleMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleLeave}
        animate={{ x: pos.x, y: pos.y }}
        transition={{ type: 'spring', stiffness: 260, damping: 18, mass: 0.4 }}
        className={baseClass}
      >
        {inner}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref}
      type={type}
      disabled={disabled}
      aria-label={ariaLabel}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleLeave}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 260, damping: 18, mass: 0.4 }}
      className={baseClass}
    >
      {inner}
    </motion.button>
  );
}

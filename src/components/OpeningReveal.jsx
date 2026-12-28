import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const GREETINGS = [
  'Hello',
  'வணக்கம்',
  'नमस्ते',
  'مرحباً',
  'السلام علیکم',
  'Bonjour',
  'Hola',
  'こんにちは',
  'Irfan.',
];

export default function OpeningReveal() {
  const [idx, setIdx] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (idx < GREETINGS.length - 1) {
      const delay = idx === 0 ? 520 : 190;
      const t = setTimeout(() => setIdx((i) => i + 1), delay);
      return () => clearTimeout(t);
    }

    const done = setTimeout(() => setVisible(false), 480);
    return () => clearTimeout(done);
  }, [idx]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{
            y: '-105%',
            transition: { duration: 0.78, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink text-white"
        >
          <div className="flex items-center gap-3 px-6">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-cobalt" />
            <motion.p
              key={GREETINGS[idx]}
              dir="auto"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.16 }}
              className="text-4xl font-normal tracking-tight sm:text-6xl"
            >
              {GREETINGS[idx]}
            </motion.p>
          </div>
          <div className="pointer-events-none absolute -bottom-16 left-[-5%] h-32 w-[110%] rounded-b-[100%] bg-ink" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

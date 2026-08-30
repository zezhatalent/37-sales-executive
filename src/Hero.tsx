import { motion, useMotionValue, useTransform } from 'framer-motion';
import { content } from './content';
import { useTheme } from './components/ThemeProvider';
import { useInView } from './hooks/useMotion';

const bars = [
  { name: 'Q1', pct: 108 },
  { name: 'Q2', pct: 121 },
  { name: 'Q3', pct: 132 },
  { name: 'Q4', pct: 128 },
];

function HandshakeSVG({ theme }: { theme: any }) {
  return (
    <motion.svg
      viewBox="0 0 220 180"
      className="absolute -right-5 -top-5 h-72 w-72 opacity-10"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <motion.path
        d="M20 90 L60 50 L100 70 L130 40 L160 70 L200 60"
        stroke={theme.accent}
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 2, ease: "easeInOut" }}
      />
      <motion.path
        d="M60 50 L80 80 L100 70"
        stroke={theme.accent}
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.6 }}
        transition={{ duration: 1.5, delay: 0.8, ease: "easeInOut" }}
      />
      <motion.path
        d="M130 40 L120 80 L100 70"
        stroke={theme.accent}
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.6 }}
        transition={{ duration: 1.5, delay: 1.2, ease: "easeInOut" }}
      />
      <motion.circle
        cx="100" cy="70" r="20"
        stroke={theme.accent}
        strokeWidth="1.5"
        fill="none"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.3 }}
        transition={{ duration: 2, delay: 1.5, ease: "easeInOut" }}
      />
      <motion.path
        d="M20 120 L60 110 L100 120 L140 110 L200 115"
        stroke={theme.accent}
        strokeWidth="1"
        strokeDasharray="4 4"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.2 }}
        transition={{ duration: 2.5, delay: 2, ease: "easeInOut" }}
      />
    </motion.svg>
  );
}

function FloatingElement({ delay, x, y, size, theme }: { delay: number; x: string; y: string; size: number; theme: any }) {
  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        left: x,
        top: y,
        width: size,
        height: size,
        background: `${theme.accent}20`,
        boxShadow: `0 0 ${size * 2}px ${theme.accent}15`,
      }}
      animate={{
        y: [0, -25, 0],
        x: [0, 10, 0],
        opacity: [0.3, 0.7, 0.3],
      }}
      transition={{
        duration: 6 + Math.random() * 4,
        repeat: Infinity,
        delay,
        ease: "easeInOut",
      }}
    />
  );
}

function BarChart() {
  const { theme } = useTheme();
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.4 });
  return (
    <motion.div
      ref={ref}
      className="w-full max-w-sm"
      initial={{ opacity: 0, y: 40, rotateY: -15 }}
      animate={{ opacity: 1, y: 0, rotateY: 0 }}
      transition={{ duration: 0.9, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="rounded-2xl border p-5" style={{ borderColor: theme.border, background: theme.surface, boxShadow: '0 20px 50px rgba(0,0,0,0.45)' }}>
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold" style={{ color: theme.muted }}>vs quota (100%)</span>
          <span className="rounded-full px-2.5 py-1 text-[10px] font-bold" style={{ background: `${theme.accent}22`, color: theme.accent }}>
            #1 this year
          </span>
        </div>
        <div className="relative mt-5 flex h-40 items-end gap-4">
          <div className="absolute inset-x-0 top-1/2 border-t border-dashed" style={{ borderColor: theme.accent }} />
          {bars.map((b, i) => (
            <div key={b.name} className="flex h-full w-14 flex-col items-center justify-end">
              <span className="mb-1 font-mono text-xs font-bold" style={{ color: theme.text }}>{b.pct}%</span>
              <motion.div
                className="w-full rounded-t"
                style={{ background: `linear-gradient(180deg, ${theme.accent}, #fbbf24)` }}
                initial={{ height: 0 }}
                animate={inView ? { height: `${b.pct}%` } : {}}
                transition={{ delay: 0.2 + i * 0.15, duration: 0.6, ease: 'easeOut' }}
              />
              <span className="mt-1 font-mono text-[10px]" style={{ color: theme.muted }}>{b.name}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  const { theme } = useTheme();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const parallaxX = useTransform(mouseX, [0, window.innerWidth], [-15, 15]);
  const parallaxY = useTransform(mouseY, [0, window.innerHeight], [-15, 15]);

  const handleMouseMove = (e: React.MouseEvent) => {
    mouseX.set(e.clientX);
    mouseY.set(e.clientY);
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden"
      style={{ background: `linear-gradient(135deg, #1a120b, #2b1c10)` }}
      onMouseMove={handleMouseMove}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{ backgroundImage: `radial-gradient(${theme.accent}30 1px, transparent 1px)`, backgroundSize: '30px 30px' }}
      />

      <HandshakeSVG theme={theme} />

      <FloatingElement delay={0} x="10%" y="20%" size={6} theme={theme} />
      <FloatingElement delay={1} x="80%" y="15%" size={8} theme={theme} />
      <FloatingElement delay={2} x="60%" y="70%" size={5} theme={theme} />
      <FloatingElement delay={0.5} x="25%" y="75%" size={7} theme={theme} />
      <FloatingElement delay={1.5} x="90%" y="60%" size={4} theme={theme} />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 md:grid-cols-2">
        <motion.div style={{ x: parallaxX, y: parallaxY }}>
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="font-mono text-sm"
            style={{ color: theme.accent }}
          >
            132% quota · ranked #1
          </motion.p>

          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl font-extrabold md:text-6xl"
              style={{ color: theme.text }}
            >
              {content.name}
            </motion.h1>
          </div>

          <div className="overflow-hidden">
            <motion.p
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 text-xl font-light"
              style={{ color: theme.muted }}
            >
              {content.role} · {content.tagline}
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <a
              href="#skills"
              className="rounded-full px-7 py-3 font-semibold text-white"
              style={{ background: theme.accent }}
            >
              See my sales
            </a>
            <a
              href="#contact"
              className="rounded-full border px-7 py-3 font-semibold"
              style={{ borderColor: theme.accent, color: theme.accent }}
            >
              Let&apos;s talk
            </a>
          </motion.div>
        </motion.div>
        <div className="flex justify-center">
          <BarChart />
        </div>
      </div>
    </section>
  );
}

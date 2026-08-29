import { motion } from 'framer-motion';
import { content } from './content';
import { useTheme } from './components/ThemeProvider';
import { useInView } from './hooks/useMotion';

const bars = [
  { name: 'Q1', pct: 108 },
  { name: 'Q2', pct: 121 },
  { name: 'Q3', pct: 132 },
  { name: 'Q4', pct: 128 },
];

function BarChart() {
  const { theme } = useTheme();
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.4 });
  return (
    <div ref={ref} className="w-full max-w-sm">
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
    </div>
  );
}

export default function Hero() {
  const { theme } = useTheme();
  return (
    <section id="hero" className="relative flex min-h-screen items-center" style={{ background: `linear-gradient(135deg, #1a120b, #2b1c10)` }}>
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{ backgroundImage: `radial-gradient(${theme.accent}30 1px, transparent 1px)`, backgroundSize: '30px 30px' }}
      />
      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 md:grid-cols-2">
        <div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="font-mono text-sm"
            style={{ color: theme.accent }}
          >
            132% quota · ranked #1
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-5xl font-extrabold md:text-6xl"
            style={{ color: theme.text }}
          >
            {content.name}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-3 text-xl font-light"
            style={{ color: theme.muted }}
          >
            {content.role} · {content.tagline}
          </motion.p>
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
        </div>
        <div className="flex justify-center">
          <BarChart />
        </div>
      </div>
    </section>
  );
}

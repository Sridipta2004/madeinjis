import { motion } from 'framer-motion';

const BLOBS = [
  { color: 'bg-violet-300/40', size: 'h-72 w-72', x: '10%', y: '15%', duration: 18 },
  { color: 'bg-sky-300/35', size: 'h-96 w-96', x: '70%', y: '10%', duration: 22 },
  { color: 'bg-emerald-300/30', size: 'h-64 w-64', x: '55%', y: '60%', duration: 20 },
  { color: 'bg-amber-200/35', size: 'h-56 w-56', x: '5%', y: '65%', duration: 16 },
  { color: 'bg-rose-200/30', size: 'h-48 w-48', x: '85%', y: '75%', duration: 24 },
  { color: 'bg-cyan-200/35', size: 'h-80 w-80', x: '35%', y: '40%', duration: 26 },
];

export default function ColorfulBackground({ variant = 'page' }) {
  const opacity = variant === 'hero' ? 0.9 : 0.6;

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-sky-50/80" />

      {BLOBS.map((blob, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full blur-3xl ${blob.color} ${blob.size}`}
          style={{ left: blob.x, top: blob.y, opacity }}
          animate={{
            x: [0, 30, -20, 15, 0],
            y: [0, -25, 20, -10, 0],
            scale: [1, 1.1, 0.95, 1.05, 1],
          }}
          transition={{
            duration: blob.duration,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.06),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(34,211,238,0.08),transparent_50%)]" />
    </div>
  );
}

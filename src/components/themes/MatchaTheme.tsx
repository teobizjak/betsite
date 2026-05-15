import { motion, useTransform } from 'framer-motion';
import { useCursor3D } from '@/hooks/useCursor3D';

export function MatchaTheme() {
  const { containerRef, smoothX, smoothY } = useCursor3D(1.5);

  const orb1X = useTransform(smoothX, (v) => v * -30);
  const orb1Y = useTransform(smoothY, (v) => v * -20);
  const orb2X = useTransform(smoothX, (v) => v * 25);
  const orb2Y = useTransform(smoothY, (v) => v * 30);
  const orb3X = useTransform(smoothX, (v) => v * -15);
  const orb3Y = useTransform(smoothY, (v) => v * 25);
  const orb4X = useTransform(smoothX, (v) => v * 20);
  const orb4Y = useTransform(smoothY, (v) => v * -15);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-auto -z-10"
      style={{
        background: 'linear-gradient(135deg, #030a0a 0%, #071a14 20%, #0a1a0f 45%, #061520 70%, #030d1a 100%)',
        backgroundSize: '400% 400%',
        animation: 'bgShift 14s ease infinite',
      }}
    >
      <style>{`
        @keyframes bgShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes orb1Anim {
          0%, 100% { transform: translate(0,0) scale(1); }
          33% { transform: translate(30px,-20px) scale(1.05); }
          66% { transform: translate(-20px,15px) scale(0.97); }
        }
        @keyframes orb2Anim {
          0%, 100% { transform: translate(0,0) scale(1); }
          33% { transform: translate(-25px,30px) scale(1.03); }
          66% { transform: translate(20px,-10px) scale(0.98); }
        }
        @keyframes orb3Anim {
          0%, 100% { transform: translate(0,0) scale(1); }
          50% { transform: translate(15px,25px) scale(1.04); }
        }
      `}</style>
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 520, height: 520, top: -120, left: -120,
          background: 'radial-gradient(circle, rgba(34,197,94,0.2) 0%, rgba(16,185,129,0.07) 55%, transparent 100%)',
          x: orb1X, y: orb1Y,
          animation: 'orb1Anim 15s ease-in-out infinite',
        }}
      />
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 420, height: 420, bottom: -100, right: -100,
          background: 'radial-gradient(circle, rgba(6,182,212,0.2) 0%, rgba(14,165,233,0.08) 55%, transparent 100%)',
          x: orb2X, y: orb2Y,
          animation: 'orb2Anim 18s ease-in-out infinite',
        }}
      />
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 340, height: 340, top: '40%', left: '50%',
          transform: 'translate(-50%,-50%)',
          background: 'radial-gradient(circle, rgba(34,197,94,0.08) 0%, rgba(20,184,166,0.06) 50%, transparent 100%)',
          x: orb3X, y: orb3Y,
          animation: 'orb3Anim 20s ease-in-out infinite',
        }}
      />
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 300, height: 300, top: -60, right: 80,
          background: 'radial-gradient(circle, rgba(14,165,233,0.18) 0%, rgba(6,182,212,0.06) 60%, transparent 100%)',
          x: orb4X, y: orb4Y,
          animation: 'orb2Anim 22s ease-in-out infinite reverse',
        }}
      />
    </div>
  );
}

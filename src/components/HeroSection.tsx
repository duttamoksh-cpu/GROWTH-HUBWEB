"use client"

import { Canvas } from "@react-three/fiber"
import { ShaderPlane, EnergyRing } from "./ui/background-paper-shaders"
import { FallingPattern } from "./ui/falling-pattern"
import { motion } from "framer-motion"
import { Button } from "./ui-core"
import { Rocket, Zap, ChevronRight } from "lucide-react"

export function HeroSection({ onExplore }: { onExplore: () => void }) {
  return (
    <section className="relative w-full h-[100vh] flex items-center justify-center overflow-hidden bg-slate-950">
      {/* Three.js Background Shader */}
      <div className="absolute inset-0 z-0 opacity-40">
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
          <ShaderPlane position={[0, 0, 0]} />
          <EnergyRing radius={2} position={[2, 1, 0]} />
          <EnergyRing radius={1.5} position={[-3, -2, 0]} />
        </Canvas>
      </div>

      {/* Falling Pattern Overlay */}
      <div className="absolute inset-0 z-10 opacity-20 pointer-events-none">
        <FallingPattern 
          color="#00C2FF" 
          backgroundColor="transparent" 
          blurIntensity="2px" 
        />
      </div>

      {/* Content */}
      <div className="relative z-20 container mx-auto px-6 text-center">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, ease: "easeOut" }}
           className="max-w-4xl mx-auto"
        >
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-6 py-2 rounded-full glass-card border border-white/10 text-white font-bold text-sm mb-8 backdrop-blur-xl"
          >
            <Zap size={16} fill="#FFC107" className="text-brand-yellow" />
            <span className="tracking-wide uppercase">AI-Powered Excellence</span>
          </motion.div>

          <h1 className="text-6xl md:text-8xl font-black text-white leading-[1] mb-8 tracking-tighter">
            Fuel Your <br />
            <span className="text-transparent bg-clip-text gradient-purple bg-gradient-to-r from-brand-purple to-brand-cyan">
              Performance
            </span> <br />
            Every Day
          </h1>

          <p className="text-xl md:text-2xl text-slate-300 mb-12 max-w-2xl mx-auto leading-relaxed">
            The ultimate visual learning engine. Transforming complex concepts 
            into interactive masterpieces for the thinkers of tomorrow.
          </p>

          <div className="flex flex-col sm:row items-center justify-center gap-6">
            <Button 
                size="lg" 
                className="w-full sm:w-auto h-16 px-10 text-xl"
                onClick={onExplore}
            >
              Start Your Journey <ChevronRight />
            </Button>
            <Button 
                variant="outline" 
                size="lg" 
                className="w-full sm:w-auto h-16 px-10 text-xl border-white/20 text-white hover:bg-white/10"
            >
              Learn More
            </Button>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500"
        >
          <span className="text-[10px] uppercase font-bold tracking-widest">Scroll to explore</span>
          <div className="w-1 h-12 bg-slate-800 rounded-full overflow-hidden">
            <motion.div 
              animate={{ y: [-48, 48] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="w-full h-1/2 bg-brand-cyan"
            />
          </div>
        </motion.div>
      </div>

      {/* Decorative Gradients */}
      <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-slate-950 to-transparent z-10" />
      <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-slate-950 to-transparent z-10" />
    </section>
  )
}

'use client'

import { SplineScene } from "@/src/components/ui/spline";
import { Card } from "@/src/components/ui/card"
import { Spotlight } from "@/src/components/ui/spotlight"
 
export function SplineSceneBasic() {
  return (
    <Card className="w-full h-[500px] bg-slate-950 relative overflow-hidden border-0 shadow-2xl rounded-3xl">
      <Spotlight
        className="-top-40 left-0 md:left-60 md:-top-20"
        fill="white"
      />
      
      <div className="flex h-full flex-col md:flex-row">
        {/* Left content */}
        <div className="flex-1 p-8 md:p-12 relative z-10 flex flex-col justify-center">
          <h2 className="text-4xl md:text-6xl font-black bg-clip-text text-transparent bg-gradient-to-b from-white to-white/40 leading-tight">
            Interactive <br /> Visual Learning
          </h2>
          <p className="mt-6 text-slate-400 max-w-lg text-lg leading-relaxed">
            Bring abstract concepts to life with beautiful 3D scenes. Our interactive
            visualizations help students understand complex physics and chemistry 
            models in real-time.
          </p>
          <div className="mt-8 flex gap-4">
            <div className="px-4 py-2 rounded-full bg-white/10 border border-white/10 text-white text-sm font-bold backdrop-blur-sm">
               3D Prototypes
            </div>
            <div className="px-4 py-2 rounded-full bg-brand-cyan/20 border border-brand-cyan/20 text-brand-cyan text-sm font-bold backdrop-blur-sm">
               Real-time Simulation
            </div>
          </div>
        </div>

        {/* Right content */}
        <div className="flex-1 relative min-h-[300px] md:min-h-full">
          <SplineScene 
            scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
            className="w-full h-full"
          />
        </div>
      </div>
    </Card>
  )
}

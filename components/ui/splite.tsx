'use client'
import { Suspense, lazy, useCallback } from 'react'
const Spline = lazy(() => import('@splinetool/react-spline'))
interface SplineSceneProps {
  scene: string
  className?: string
}
export function SplineScene({ scene, className }: SplineSceneProps) {
  const handleLoad = useCallback((splineApp: any) => {
    // Log all object names to find the logo object
    const allObjects = splineApp.getAllObjects()
    console.log('Spline objects:', allObjects.map((o: any) => o.name))
  }, [])

  return (
    <Suspense fallback={<div className="w-full h-full flex items-center justify-center"><span className="loader"></span></div>}>
      <Spline scene={scene} className={className} onLoad={handleLoad} />
    </Suspense>
  )
}

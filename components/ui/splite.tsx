'use client'
import { Suspense, lazy, useCallback } from 'react'
const Spline = lazy(() => import('@splinetool/react-spline'))
interface SplineSceneProps {
  scene: string
  className?: string
}
export function SplineScene({ scene, className }: SplineSceneProps) {
  const handleLoad = useCallback((splineApp: any) => {
    // Names to try hiding — check your Spline scene for the exact object name
    const logoNames = ['Logo', 'logo', 'E', 'Enhanccee', 'ENHANCCEE', 'chest_logo', 'ChestLogo', 'Text']
    for (const name of logoNames) {
      const obj = splineApp.findObjectByName(name)
      if (obj) {
        obj.visible = false
      }
    }
  }, [])

  return (
    <Suspense fallback={<div className="w-full h-full flex items-center justify-center"><span className="loader"></span></div>}>
      <Spline scene={scene} className={className} onLoad={handleLoad} />
    </Suspense>
  )
}

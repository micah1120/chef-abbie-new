import { EraserIcon } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type SignaturePadProps = {
  onChange: (dataUrl: string | null) => void
  className?: string
}

export function SignaturePad({ onChange, className }: SignaturePadProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const drawingRef = useRef(false)
  const hasInkRef = useRef(false)
  const [hasInk, setHasInk] = useState(false)

  const exportImage = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas || !hasInkRef.current) {
      onChange(null)
      return
    }
    onChange(canvas.toDataURL('image/png'))
  }, [onChange])

  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    const dpr = window.devicePixelRatio || 1
    canvas.width = Math.floor(rect.width * dpr)
    canvas.height = Math.floor(rect.height * dpr)
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.lineWidth = 2.25
    ctx.strokeStyle = '#171717'
  }, [])

  useEffect(() => {
    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)
    return () => window.removeEventListener('resize', resizeCanvas)
  }, [resizeCanvas])

  const pointFromEvent = (
    event: React.PointerEvent<HTMLCanvasElement>,
  ): { x: number; y: number } => {
    const canvas = canvasRef.current!
    const rect = canvas.getBoundingClientRect()
    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    }
  }

  const startStroke = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!ctx) return
    canvas?.setPointerCapture(event.pointerId)
    drawingRef.current = true
    const { x, y } = pointFromEvent(event)
    ctx.beginPath()
    ctx.moveTo(x, y)
  }

  const continueStroke = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return
    const ctx = canvasRef.current?.getContext('2d')
    if (!ctx) return
    const { x, y } = pointFromEvent(event)
    ctx.lineTo(x, y)
    ctx.stroke()
    if (!hasInkRef.current) {
      hasInkRef.current = true
      setHasInk(true)
    }
  }

  const endStroke = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return
    drawingRef.current = false
    canvasRef.current?.releasePointerCapture(event.pointerId)
    exportImage()
  }

  const clear = () => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const dpr = window.devicePixelRatio || 1
    ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr)
    hasInkRef.current = false
    setHasInk(false)
    onChange(null)
  }

  return (
    <div className={cn('space-y-2', className)}>
      <span className="text-sm text-neutral-500">Draw your signature</span>
      <div className="relative overflow-hidden rounded-xl bg-neutral-50 shadow-inner">
        <canvas
          ref={canvasRef}
          className="block h-36 w-full touch-none cursor-crosshair"
          aria-label="Signature drawing area"
          onPointerDown={startStroke}
          onPointerMove={continueStroke}
          onPointerUp={endStroke}
          onPointerLeave={endStroke}
          onPointerCancel={endStroke}
        />
        {!hasInk ? (
          <p
            className="pointer-events-none absolute inset-0 flex items-center justify-center text-sm font-light text-neutral-400"
            aria-hidden
          >
            Sign here with finger or mouse
          </p>
        ) : null}
      </div>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className="gap-1.5 text-neutral-500"
        onClick={clear}
      >
        <EraserIcon className="size-3.5" aria-hidden />
        Clear signature
      </Button>
    </div>
  )
}
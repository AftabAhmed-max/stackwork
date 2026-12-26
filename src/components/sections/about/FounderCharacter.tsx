/* ============================================
   FOUNDER CHARACTER
   The animated character, looping with a see-through
   background. Transparent video is not supported the
   same way in every browser, so the file holds two
   pictures: colour on top, cut-out shape below. This
   component joins them on a canvas, which works in all
   of them.
   The still picture shows first, and stays if the video
   cannot play or the visitor prefers reduced motion.
   ============================================ */
'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'

const VERTEX = `
  attribute vec2 p;
  varying vec2 uv;
  void main() { uv = vec2(p.x * 0.5 + 0.5, 0.5 - p.y * 0.5); gl_Position = vec4(p, 0.0, 1.0); }`

const FRAGMENT = `
  precision mediump float;
  varying vec2 uv;
  uniform sampler2D frame;
  void main() {
    float y = clamp(uv.y, 0.002, 0.998) * 0.5;
    vec3  colour = texture2D(frame, vec2(uv.x, y)).rgb;
    float shape  = smoothstep(0.03, 0.97, texture2D(frame, vec2(uv.x, y + 0.5)).r);
    gl_FragColor = vec4(colour * shape, shape);
  }`

/* Prepares the canvas and returns a function that draws one video frame. */
function createPainter(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false })
  const program = gl?.createProgram()
  if (!gl || !program) return null

  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)
    if (!shader) return null
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null
  gl.useProgram(program)

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
  const position = gl.getAttribLocation(program, 'p')
  gl.enableVertexAttribArray(position)
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)

  return (video: HTMLVideoElement) => {
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, video)
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
  }
}

export default function FounderCharacter() {
  const boxRef    = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const videoRef  = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const box = boxRef.current, canvas = canvasRef.current, video = videoRef.current
    if (!box || !canvas || !video) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const paint = createPainter(canvas)
    if (!paint) return

    let request = 0
    let lastTime = -1
    const draw = () => {
      if (video.readyState >= 2 && video.currentTime !== lastTime) {
        lastTime = video.currentTime
        paint(video)
        box.dataset.live = 'true'
      }
      request = requestAnimationFrame(draw)
    }

    /* Play only while the character is on screen. */
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(request)
      if (entry.isIntersecting) {
        video.play().catch(() => { /* Autoplay blocked: the still picture stays. */ })
        request = requestAnimationFrame(draw)
      } else {
        video.pause()
      }
    })
    observer.observe(box)

    /* If the graphics card drops the canvas, go back to the still picture. */
    const lost = () => {
      cancelAnimationFrame(request)
      observer.disconnect()
      video.pause()
      delete box.dataset.live
    }
    canvas.addEventListener('webglcontextlost', lost)

    return () => {
      canvas.removeEventListener('webglcontextlost', lost)
      lost()
    }
  }, [])

  return (
    <div className="me-character" ref={boxRef}>
      <Image
        src="/images/founder.webp"
        alt="Illustrated character of Aftab Ahmed, founder of Stackwork, smiling with folded arms"
        width={540}
        height={700}
        preload
        unoptimized
      />
      <canvas ref={canvasRef} width={540} height={700} aria-hidden="true" />
      <video ref={videoRef} src="/video/founder-loop.mp4" muted loop playsInline preload="metadata" aria-hidden="true" tabIndex={-1} />
    </div>
  )
}

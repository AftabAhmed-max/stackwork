/* Moves a highlight under one item of a row. The front edge leaves first and
   the back edge catches up, so it stretches while it glides (.glide in
   site.css). Pass null to hide it.
   Put the returned ref on the highlight, a direct child of the row. */
'use client'

import { useLayoutEffect, useRef } from 'react'

export function useGlide(items: string, index: number | null) {
  const mark = useRef<HTMLSpanElement>(null)
  const last = useRef<number | null>(null)

  useLayoutEffect(() => {
    const el = mark.current, box = el?.parentElement
    if (!box || !el) return
    const item = index === null ? null : box.querySelectorAll<HTMLElement>(items)[index]
    el.style.opacity = item ? '1' : '0'
    if (!item) { last.current = null; return }

    const place = () => {
      el.style.left  = `${item.offsetLeft}px`
      el.style.right = `${box.clientWidth - item.offsetLeft - item.offsetWidth}px`
    }
    /* Coming from nowhere: appear in place instead of flying in. */
    el.dataset.way = last.current === null ? 'none' : index! < last.current ? 'left' : 'right'
    last.current = index
    place()
    const observer = new ResizeObserver(place)
    observer.observe(box)
    observer.observe(item)
    return () => observer.disconnect()
  }, [items, index])

  return mark
}

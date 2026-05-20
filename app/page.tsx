'use client'

import { useCallback, useContext, useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { ViewerContext } from '@/features/vrmViewer/viewerContext'
import { buildUrl } from '@/lib/utils'

const VRM_FILES = ['/AvatarSample_B.vrm', '/AvatarSample_C.vrm', '/AvatarSample_D.vrm']

export default function Page() {
  const { viewer } = useContext(ViewerContext)
  const [currentIndex, setCurrentIndex] = useState(0)

  const currentVrm = VRM_FILES[currentIndex]

  useEffect(() => {
    if (!currentVrm) return
    viewer.loadVrm(buildUrl(currentVrm))
  }, [currentVrm, viewer])

  const showPrevious = useCallback(() => {
    setCurrentIndex(prev => (prev - 1 + VRM_FILES.length) % VRM_FILES.length)
  }, [])

  const showNext = useCallback(() => {
    setCurrentIndex(prev => (prev + 1) % VRM_FILES.length)
  }, [])

  if (VRM_FILES.length === 0) {
    return (
      <div className="flex h-[calc(100vh-theme(spacing.16))] items-center justify-center px-6 text-center">
        <div className="rounded-2xl bg-black/70 p-8 text-white">
          <p className="text-lg font-semibold">No VRM files configured.</p>
          <p className="mt-2 text-sm text-zinc-300">Add files in `app/page.tsx` inside `VRM_FILES`.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-[calc(100vh-theme(spacing.16))] items-end justify-center px-6 pb-8">
      <div className="flex items-center gap-4 rounded-2xl bg-black/70 px-6 py-4 text-white">
        <button
          onClick={showPrevious}
          className="rounded-full border border-white/40 p-2 hover:bg-white/10"
          aria-label="Show previous VRM"
        >
          <ChevronLeft className="size-5" />
        </button>
        <div className="min-w-[260px] text-center">
          <p className="text-sm text-zinc-300">Current VRM</p>
          <p className="font-semibold">{currentVrm.replace('/', '')}</p>
        </div>
        <button
          onClick={showNext}
          className="rounded-full border border-white/40 p-2 hover:bg-white/10"
          aria-label="Show next VRM"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>
    </div>
  )
}

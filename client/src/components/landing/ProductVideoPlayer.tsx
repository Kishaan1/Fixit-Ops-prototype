import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  Captions,
  Maximize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react'

function formatTime(sec: number) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00'
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${m}:${String(s).padStart(2, '0')}`
}

export default function ProductVideoPlayer() {
  const containerRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [captionsOn, setCaptionsOn] = useState(true)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(54)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const track = video.textTracks[0]
    if (track) {
      track.mode = captionsOn ? 'showing' : 'hidden'
    }
  }, [captionsOn])

  const togglePlay = () => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      video.play().catch(() => {})
      setPlaying(true)
    } else {
      video.pause()
      setPlaying(false)
    }
  }

  const toggleMute = () => {
    const video = videoRef.current
    if (!video) return
    video.muted = !video.muted
    setMuted(video.muted)
  }

  const toggleFullscreen = () => {
    const el = containerRef.current
    if (!el) return
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {})
    } else {
      el.requestFullscreen?.().catch(() => {})
    }
  }

  return (
    <section
      id="product-video"
      className="border-b border-slate-200/80 bg-[#081426] py-16 text-[#F7FAFF] dark:border-slate-800/80 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D8B66B]">
            Product Experience · 1920 × 1080
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#F7FAFF] sm:text-4xl">
            See FIXIT OPS in Action.
          </h2>
          <p className="mt-3 text-sm text-[#B9D8F5] sm:text-base">
            Discover how every part of your repair business connects through one intelligent
            platform.
          </p>
        </div>

        {/* 16:9 Widescreen Player */}
        <div
          ref={containerRef}
          className="relative mx-auto mt-10 overflow-hidden rounded-3xl border border-[#D8B66B]/25 bg-[#050B16] shadow-2xl shadow-black/60"
        >
          <div className="relative aspect-video w-full">
            <video
              ref={videoRef}
              src="/media/fixit-ops-showcase.webm"
              poster="/media/fixit-ops-poster.png"
              preload="metadata"
              playsInline
              onClick={togglePlay}
              onTimeUpdate={() => setCurrentTime(videoRef.current?.currentTime ?? 0)}
              onLoadedMetadata={() => {
                if (videoRef.current?.duration && Number.isFinite(videoRef.current.duration)) {
                  setDuration(videoRef.current.duration)
                }
              }}
              onEnded={() => setPlaying(false)}
              className="h-full w-full cursor-pointer object-cover"
            >
              <track
                kind="subtitles"
                src="/media/fixit-ops-subtitles.vtt"
                srcLang="en"
                label="English"
                default
              />
            </video>

            {/* Large Central Play Overlay */}
            {!playing && (
              <button
                type="button"
                onClick={togglePlay}
                aria-label="Play FIXIT OPS product showcase video"
                className="group absolute inset-0 flex items-center justify-center bg-black/30 transition-colors hover:bg-black/20"
              >
                <span className="flex h-20 w-20 items-center justify-center rounded-full border border-[#D8B66B]/50 bg-[#081426]/85 text-[#F7FAFF] shadow-2xl backdrop-blur-md transition-transform group-hover:scale-105">
                  <Play className="ml-1 h-8 w-8 fill-[#D8B66B] text-[#D8B66B]" />
                </span>
              </button>
            )}
          </div>

          {/* Custom Playback Controls */}
          <div className="flex flex-wrap items-center gap-3 border-t border-white/10 bg-[#081426]/95 px-4 py-3 text-xs text-[#F7FAFF]">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? 'Pause video' : 'Play video'}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 hover:bg-white/20"
            >
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>

            <span className="font-mono text-[11px] text-[#B9D8F5]">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>

            <input
              type="range"
              min={0}
              max={duration || 54}
              step={0.1}
              value={currentTime}
              onChange={(e) => {
                const t = Number(e.target.value)
                if (videoRef.current) videoRef.current.currentTime = t
                setCurrentTime(t)
              }}
              aria-label="Seek video"
              className="h-1.5 flex-1 cursor-pointer accent-[#D8B66B]"
            />

            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? 'Unmute' : 'Mute'}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 hover:bg-white/20"
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => setCaptionsOn((c) => !c)}
              aria-label="Toggle subtitles"
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold ${
                captionsOn
                  ? 'bg-[#D8B66B] text-[#081426]'
                  : 'bg-white/10 text-[#B9D8F5] hover:bg-white/20'
              }`}
            >
              <Captions className="h-3.5 w-3.5" /> CC
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label="Toggle fullscreen"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 hover:bg-white/20"
            >
              <Maximize2 className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Three Highlights Below Video */}
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {[
            {
              title: '1. Smart Repair Workflow.',
              text: '14 structured stages from intake and approvals to pickup and delivery.',
            },
            {
              title: '2. AI-Assisted Diagnostics.',
              text: 'Device photo insights and probable faults verified by your technician.',
            },
            {
              title: '3. Complete Business Visibility.',
              text: 'Live parts stock, payments, expenses and monthly profit analytics.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-white/10 bg-[#121E30]/75 p-5"
            >
              <div className="text-sm font-bold text-[#F7FAFF]">{item.title}</div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#B9D8F5]">{item.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <a
            href="#features"
            className="inline-flex items-center gap-2 rounded-xl bg-[#D8B66B] px-6 py-3 text-sm font-bold text-[#081426] shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-[#e3c57f]"
          >
            Explore All Features <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  )
}

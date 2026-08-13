"use client";

import { useEffect, useRef, useState } from "react";

interface YTPlayer {
  playVideo(): void;
  pauseVideo(): void;
  seekTo(seconds: number, allowSeekAhead: boolean): void;
  mute(): void;
  unMute(): void;
  isMuted(): boolean;
  setVolume(volume: number): void;
  unloadModule(module: string): void;
  destroy(): void;
}

/**
 * O YouTube liga as legendas sozinho quando o vídeo toca mudo, ignorando o
 * `cc_load_policy=0`. Descarregar os módulos de legenda desliga de vez.
 */
function disableCaptions(player: YTPlayer) {
  try {
    player.unloadModule("captions");
    player.unloadModule("cc");
  } catch {
    // módulo pode ainda não estar carregado — sem problema
  }
}

interface YTPlayerStateChangeEvent {
  data: number;
  target: YTPlayer;
}

const YT_ENDED = 0;
const YT_PLAYING = 1;
const YT_PAUSED = 2;

interface YTNamespace {
  Player: new (
    el: HTMLElement,
    opts: {
      videoId: string;
      playerVars: Record<string, number>;
      events: {
        onReady: (e: { target: YTPlayer }) => void;
        onStateChange: (e: YTPlayerStateChangeEvent) => void;
      };
    },
  ) => YTPlayer;
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let apiPromise: Promise<YTNamespace> | null = null;

function loadYouTubeApi(): Promise<YTNamespace> {
  if (apiPromise) return apiPromise;
  apiPromise = new Promise((resolve) => {
    if (window.YT?.Player) {
      resolve(window.YT);
      return;
    }
    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prevReady?.();
      resolve(window.YT as YTNamespace);
    };
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(tag);
  });
  return apiPromise;
}

/**
 * Player da VSL do hero. Começa sozinho ao carregar a página — mudo, porque é a
 * única forma de autoplay que os navegadores permitem — e o visitante ativa o som
 * no primeiro clique. Play/pause e volume são liberados; o resto da interface do
 * YouTube (barra de progresso, tela cheia, qualidade, legendas, vídeos
 * relacionados, atalhos de teclado) fica fora.
 */
export default function HeroVideoPlayer({
  videoId,
  title,
}: {
  videoId: string;
  title: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [ended, setEnded] = useState(false);
  const [muted, setMuted] = useState(true);
  const [volume, setVolume] = useState(100);

  useEffect(() => {
    let cancelled = false;

    loadYouTubeApi().then((YT) => {
      if (cancelled || !containerRef.current) return;

      playerRef.current = new YT.Player(containerRef.current, {
        videoId,
        playerVars: {
          autoplay: 1,
          mute: 1, // exigido pelos navegadores pra permitir autoplay
          controls: 0,
          disablekb: 1,
          fs: 0,
          rel: 0,
          iv_load_policy: 3,
          cc_load_policy: 0,
          modestbranding: 1,
          playsinline: 1,
        },
        events: {
          onReady: (e) => {
            disableCaptions(e.target);
            e.target.playVideo();
            setReady(true);
          },
          onStateChange: (e) => {
            disableCaptions(e.target);
            if (e.data === YT_PLAYING) {
              setPlaying(true);
              setEnded(false);
            } else if (e.data === YT_PAUSED) {
              setPlaying(false);
            } else if (e.data === YT_ENDED) {
              setPlaying(false);
              setEnded(true);
            }
          },
        },
      });
    });

    return () => {
      cancelled = true;
      playerRef.current?.destroy();
    };
  }, [videoId]);

  function unmute() {
    const player = playerRef.current;
    if (!player) return;
    player.unMute();
    player.setVolume(volume);
    setMuted(false);
    player.playVideo();
  }

  function togglePlay() {
    const player = playerRef.current;
    if (!player) return;
    if (ended) {
      player.seekTo(0, true);
      player.playVideo();
    } else if (playing) {
      player.pauseVideo();
    } else {
      player.playVideo();
    }
  }

  function toggleMute() {
    const player = playerRef.current;
    if (!player) return;
    if (player.isMuted()) {
      unmute();
    } else {
      player.mute();
      setMuted(true);
    }
  }

  function handleVolumeChange(v: number) {
    setVolume(v);
    const player = playerRef.current;
    if (!player) return;
    player.setVolume(v);
    if (v === 0) {
      player.mute();
      setMuted(true);
    } else if (muted) {
      player.unMute();
      setMuted(false);
    }
  }

  return (
    <div className="relative h-full w-full bg-ink-900" aria-label={title}>
      <div ref={containerRef} className="pointer-events-none h-full w-full" />

      {/* Camada de clique: enquanto mudo, o primeiro clique ativa o som;
          depois disso, clicar no vídeo alterna play/pause. Também bloqueia o
          menu de contexto e o duplo-clique (tela cheia) do YouTube.
          Pausado, o fundo escuro cobre a interface que o YouTube exibe por conta
          própria (título, canal, botão de compartilhar). */}
      <button
        type="button"
        onClick={muted && playing ? unmute : togglePlay}
        onContextMenu={(e) => e.preventDefault()}
        onDoubleClick={(e) => e.preventDefault()}
        aria-label={muted && playing ? "Ativar som" : playing ? "Pausar vídeo" : "Reproduzir vídeo"}
        className={`absolute inset-0 flex cursor-pointer items-center justify-center transition-colors ${
          ready && !playing ? "bg-black/75" : ""
        }`}
      >
        {ready && !playing ? (
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/95">
            <span className="ml-1 text-brand-500">
              <PlayIcon />
            </span>
          </span>
        ) : (
          ready &&
          muted && (
            <span className="flex items-center gap-2 rounded-full bg-black/70 px-5 py-3 text-[15px] font-semibold text-white backdrop-blur-sm">
              <SpeakerIcon />
              Clique para ativar o som
            </span>
          )
        )}
      </button>

      {/* Controles permitidos: play/pause e volume. */}
      {ready && (
        <div className="absolute right-3 bottom-3 flex items-center gap-3 rounded-full bg-black/55 px-3 py-2 backdrop-blur-sm">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? "Pausar" : "Reproduzir"}
            className="cursor-pointer text-white"
          >
            {playing ? <PauseIcon /> : <PlayIcon small />}
          </button>
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? "Ativar som" : "Silenciar"}
            className="cursor-pointer text-white"
          >
            {muted || volume === 0 ? <MutedIcon /> : <SpeakerIcon />}
          </button>
          <input
            type="range"
            min={0}
            max={100}
            value={muted ? 0 : volume}
            onChange={(e) => handleVolumeChange(Number(e.target.value))}
            aria-label="Volume"
            className="h-1 w-20 cursor-pointer accent-white"
          />
        </div>
      )}
    </div>
  );
}

function PlayIcon({ small = false }: { small?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={small ? "h-4 w-4" : "h-6 w-6"}
      aria-hidden="true"
    >
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M6 4h4v16H6zM14 4h4v16h-4z" />
    </svg>
  );
}

function SpeakerIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4.03v8.05A4.47 4.47 0 0 0 16.5 12zM14 3.23v2.06a6.99 6.99 0 0 1 0 13.42v2.06a9 9 0 0 0 0-17.54z" />
    </svg>
  );
}

function MutedIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M16.5 12A4.5 4.5 0 0 0 14 7.97v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51A8.8 8.8 0 0 0 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06a8.94 8.94 0 0 0 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
    </svg>
  );
}

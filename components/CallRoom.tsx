'use client'

import {
  LiveKitRoom,
  VideoConference,
  RoomAudioRenderer,
  GridLayout,
  ParticipantTile,
  useTracks,
} from '@livekit/components-react'
import { Track } from 'livekit-client'

type Props = {
  token: string
  roomName: string
  serverUrl: string
  type: 'Voice' | 'Video'
  onEnd: () => void
}

// Voice-only layout — no video tiles, just audio + participant names
function VoiceLayout({ onEnd }: { onEnd: () => void }) {
  const tracks = useTracks([{ source: Track.Source.Microphone, withPlaceholder: true }])

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      background: '#111',
      gap: '2rem',
    }}>
      <RoomAudioRenderer />

      <div style={{ fontSize: 5, opacity: .6 }}>🎙️</div>

      <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        {tracks.map(track => (
          <div key={track.participant.identity} style={{
            background: '#1a1a1a',
            borderRadius: 12,
            padding: '1.5rem 2rem',
            textAlign: 'center',
            color: '#fff',
            minWidth: 120,
          }}>
            <div style={{ fontSize: 2.5, marginBottom: '.5rem' }}>👤</div>
            <div style={{ fontSize: '.9rem', fontWeight: 600 }}>
              {track.participant.name ?? track.participant.identity}
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={onEnd}
        style={{
          background: '#e53e3e',
          color: '#fff',
          border: 'none',
          borderRadius: '50%',
          width: 64,
          height: 64,
          fontSize: 1.5,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
        title="End Call"
      >
        📵
      </button>
    </div>
  )
}

export default function CallRoom({ token, roomName, serverUrl, type, onEnd }: Props) {
  const isVoice = type === 'Voice'

  return (
    <LiveKitRoom
      token={token}
      serverUrl={serverUrl}
      connect
      video={!isVoice}  // video calls publish camera; voice calls don't
      audio              // always publish microphone
      style={{ height: '100vh' }}
    >
      {isVoice ? (
        <VoiceLayout onEnd={onEnd} />
      ) : (
        <>
          <VideoConference />
          {/* End call button layered over the VideoConference UI */}
          <div style={{ position: 'fixed', top: '1rem', right: '1rem', zIndex: 999 }}>
            <button
              onClick={onEnd}
              style={{
                background: '#e53e3e',
                color: '#fff',
                border: 'none',
                borderRadius: 8,
                padding: '.6rem 1.25rem',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              📵 End Call
            </button>
          </div>
        </>
      )}
    </LiveKitRoom>
  )
}

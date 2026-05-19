'use client'

import {
  LiveKitRoom,
  VideoConference,
  RoomAudioRenderer,
  GridLayout,
  ParticipantTile,
  ControlBar,
  useTracks,
} from '@livekit/components-react'
import { Track } from 'livekit-client'

type Props = {
  token: string
  roomName: string
  serverUrl: string
  isHost: boolean
  onEnd: () => void
  ending: boolean
}

// Viewer layout — shows all tracks in a grid, no controls to publish
function ViewerLayout() {
  const tracks = useTracks([{ source: Track.Source.Camera, withPlaceholder: true }])
  return (
    <GridLayout tracks={tracks} style={{ height: '100vh' }}>
      <ParticipantTile />
    </GridLayout>
  )
}

export default function StreamRoom({ token, roomName, serverUrl, isHost, onEnd, ending }: Props) {
  return (
    <LiveKitRoom
      token={token}
      serverUrl={serverUrl}
      connect
      video={isHost}   // host publishes video; viewers don't
      audio={isHost}   // host publishes audio; viewers don't
      style={{ height: '100vh' }}
    >
      <RoomAudioRenderer />

      {isHost ? (
        // Host sees full VideoConference UI (camera preview, controls)
        <VideoConference />
      ) : (
        // Viewers just see the grid — no publish controls
        <ViewerLayout />
      )}

      {/* End / Leave button */}
      <div style={{
        position: 'fixed',
        top: '1rem',
        right: '1rem',
        zIndex: 999,
      }}>
        <button
          onClick={onEnd}
          disabled={ending}
          style={{
            background: '#e53e3e',
            color: '#fff',
            border: 'none',
            borderRadius: 8,
            padding: '.6rem 1.25rem',
            fontWeight: 700,
            cursor: 'pointer',
            fontSize: '.9rem',
          }}
        >
          {isHost ? (ending ? 'Ending…' : '⏹ End Stream') : 'Leave'}
        </button>
      </div>
    </LiveKitRoom>
  )
}

'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import StreamRoom from '../../../components/StreamRoom'
import { streamsApi } from '../../../lib/api'

export default function StreamRoomPage() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  const [token, setToken] = useState<string | null>(null)
  const [roomName, setRoomName] = useState<string | null>(null)
  const [isHost, setIsHost] = useState(false)
  const [ending, setEnding] = useState(false)

  useEffect(() => {
    // Token was stored by the streams list page before routing here
    const t = sessionStorage.getItem(`stream_token_${id}`)
    const r = sessionStorage.getItem(`stream_roomName_${id}`)
    const h = sessionStorage.getItem(`stream_isHost_${id}`) === 'true'

    if (!t || !r) {
      router.replace('/streams')
      return
    }

    setToken(t)
    setRoomName(r)
    setIsHost(h)
  }, [id, router])

  async function handleEnd() {
    setEnding(true)
    try {
      await streamsApi.end(id)
    } finally {
      sessionStorage.removeItem(`stream_token_${id}`)
      sessionStorage.removeItem(`stream_roomName_${id}`)
      sessionStorage.removeItem(`stream_isHost_${id}`)
      router.replace('/streams')
    }
  }

  function handleLeave() {
    sessionStorage.removeItem(`stream_token_${id}`)
    sessionStorage.removeItem(`stream_roomName_${id}`)
    sessionStorage.removeItem(`stream_isHost_${id}`)
    router.replace('/streams')
  }

  if (!token || !roomName) return null

  return (
    <div className="room-wrap">
      <StreamRoom
        token={token}
        roomName={roomName}
        serverUrl={process.env.NEXT_PUBLIC_LIVEKIT_URL!}
        isHost={isHost}
        onEnd={isHost ? handleEnd : handleLeave}
        ending={ending}
      />
    </div>
  )
}

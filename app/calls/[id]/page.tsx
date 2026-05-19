'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter, useSearchParams } from 'next/navigation'
import CallRoom from '../../../components/CallRoom'
import { callsApi } from '../../../lib/api'

export default function CallRoomPage() {
  const { id } = useParams<{ id: string }>()
  const searchParams = useSearchParams()
  const router = useRouter()
  const [token, setToken] = useState<string | null>(null)
  const [roomName, setRoomName] = useState<string | null>(null)
  const [callType, setCallType] = useState<'Voice' | 'Video'>('Video')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check if token is already stored (initiator) or if we need to join (callee)
    const storedToken = sessionStorage.getItem(`call_token_${id}`)
    const storedRoom = sessionStorage.getItem(`call_roomName_${id}`)
    const storedType = sessionStorage.getItem(`call_type_${id}`) as 'Voice' | 'Video' | null

    if (storedToken && storedRoom) {
      setToken(storedToken)
      setRoomName(storedRoom)
      setCallType(storedType ?? 'Video')
      setLoading(false)
      return
    }

    // Callee: join the call
    callsApi.join(id)
      .then(({ token, roomName, type }) => {
        setToken(token)
        setRoomName(roomName)
        setCallType(type as 'Voice' | 'Video')
        sessionStorage.setItem(`call_token_${id}`, token)
        sessionStorage.setItem(`call_roomName_${id}`, roomName)
        sessionStorage.setItem(`call_type_${id}`, type)
      })
      .catch(e => {
        alert(e.message)
        router.replace('/')
      })
      .finally(() => setLoading(false))
  }, [id, router])

  async function handleEnd() {
    try {
      await callsApi.end(id)
    } finally {
      sessionStorage.removeItem(`call_token_${id}`)
      sessionStorage.removeItem(`call_roomName_${id}`)
      sessionStorage.removeItem(`call_type_${id}`)
      router.replace('/')
    }
  }

  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', background: '#000', color: '#fff' }}>
        Connecting…
      </div>
    )
  }

  if (!token || !roomName) return null

  return (
    <div className="room-wrap">
      <CallRoom
        token={token}
        roomName={roomName}
        serverUrl={process.env.NEXT_PUBLIC_LIVEKIT_URL!}
        type={callType}
        onEnd={handleEnd}
      />
    </div>
  )
}

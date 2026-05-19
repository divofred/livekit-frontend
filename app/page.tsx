import Link from 'next/link'

export default function Home() {
  return (
    <main className="page">
      <div className="page-header">
        <h1>LiveKit App</h1>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: 400 }}>
        <Link href="/streams">
          <div className="card" style={{ cursor: 'pointer' }}>
            <div className="card-body">
              <div className="card-title">📺 Live Streams</div>
              <div className="card-meta">Browse and join live streams</div>
            </div>
          </div>
        </Link>

        <div className="card" style={{ opacity: .6 }}>
          <div className="card-body">
            <div className="card-title">📞 Voice & Video Calls</div>
            <div className="card-meta">
              Initiated from the mobile app — this frontend is a reference implementation.
              Calls are triggered via POST /calls from the mobile client.
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

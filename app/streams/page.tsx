'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { streamsApi, type Stream } from '../../lib/api';

export default function StreamsPage() {
  const router = useRouter();
  const [streams, setStreams] = useState<Stream[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title: '', description: '' });

  useEffect(() => {
    streamsApi
      .list()
      .then((res: any) => setStreams((res && (res.payload ?? res)) || []))
      .finally(() => setLoading(false));
  }, []);

  async function handleCreate() {
    if (!form.title.trim()) return;
    setCreating(true);
    try {
      const { streamId, token, roomName } = await streamsApi.create(form);
      // Store token so the stream room page can pick it up
      sessionStorage.setItem(`stream_token_${streamId}`, token);
      sessionStorage.setItem(`stream_roomName_${streamId}`, roomName);
      sessionStorage.setItem(`stream_isHost_${streamId}`, 'true');
      router.push(`/streams/${streamId}`);
    } catch (e: any) {
      alert(e.message);
    } finally {
      setCreating(false);
    }
  }

  async function handleJoin(streamId: string) {
    try {
      const { token, roomName } = await streamsApi.join(streamId);
      sessionStorage.setItem(`stream_token_${streamId}`, token);
      sessionStorage.setItem(`stream_roomName_${streamId}`, roomName);
      sessionStorage.setItem(`stream_isHost_${streamId}`, 'false');
      router.push(`/streams/${streamId}`);
    } catch (e: any) {
      alert(e.message);
    }
  }

  return (
    <main className="page">
      <div className="page-header">
        <h1>Live Streams</h1>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          + Go Live
        </button>
      </div>

      {loading && <p style={{ color: '#888' }}>Loading streams…</p>}

      {!loading && streams.length === 0 && (
        <p style={{ color: '#888' }}>
          No live streams right now. Be the first!
        </p>
      )}

      <div className="grid">
        {streams.map(stream => {
          return (
            <div
              key={stream.id}
              className="card"
              onClick={() => handleJoin(stream.id)}
            >
              <div className="card-thumb">
                {stream.thumbnailUri ? (
                  <img
                    src={stream.thumbnailUri}
                    alt={stream.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover'
                    }}
                  />
                ) : (
                  '📺'
                )}
              </div>
              <div className="card-body">
                <div
                  style={{
                    display: 'flex',
                    gap: '.5rem',
                    alignItems: 'center',
                    marginBottom: '.4rem'
                  }}
                >
                  <span className="badge badge-live">LIVE</span>
                  {stream.viewerCount != null && (
                    <span style={{ fontSize: '.8rem', color: '#888' }}>
                      👁 {stream.viewerCount}
                    </span>
                  )}
                </div>
                <div className="card-title">{stream.title}</div>
                {stream.description && (
                  <div className="card-meta">{stream.description}</div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h2>Go Live</h2>
            <div className="form-group">
              <label>Title *</label>
              <input
                value={form.title}
                onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                placeholder="What are you streaming?"
              />
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea
                rows={3}
                value={form.description}
                onChange={e =>
                  setForm(f => ({ ...f, description: e.target.value }))
                }
                placeholder="Tell viewers what to expect…"
              />
            </div>
            <div className="form-actions">
              <button
                className="btn btn-ghost"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>
              <button
                className="btn btn-primary"
                onClick={handleCreate}
                disabled={creating}
              >
                {creating ? 'Starting…' : '🔴 Go Live'}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

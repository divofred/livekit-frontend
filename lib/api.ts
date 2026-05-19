const BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3000';

// Swap this for your real auth token storage

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'ngrok-skip-browser-warning': 'true',
      Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7InZhbHVlIjoiZWZjNDUyMWUtN2ZhMC00MWVmLTllOWItMzk5MjgyYjJmNWYzIn0sImlhdCI6MTc3OTA0NDkwMSwiZXhwIjoxNzgxNjM2OTAxLCJpc3MiOiJXZWRGdXNlIn0.Jj5NfOPjWCCCXyjbFZk76JaTSwJRIO7iLJPtJt2Fmo4`,
      ...options.headers
    }
  });

  const json = await res.json();
  if (!res.ok) throw new Error(json.message ?? 'Request failed');
  return json.payload ?? json;
}

// ── Streams ──────────────────────────────────────────────

export type Stream = {
  id: string;
  hostId: string;
  title: string;
  description: string | null;
  thumbnailUri: string | null;
  roomName: string;
  status: 'Live' | 'Ended';
  startedAt: string;
  viewerCount?: number;
};

export const streamsApi = {
  list: () => request<Stream[]>('/streams'),

  create: (data: { title: string; description?: string }) =>
    request<{ streamId: string; roomName: string; token: string }>('/streams', {
      method: 'POST',
      body: JSON.stringify(data)
    }),

  join: (streamId: string) =>
    request<{
      token: string;
      roomName: string;
      stream: {
        id: string;
        title: string;
        hostId: string;
        viewerCount: number;
      };
    }>(`/streams/${streamId}/join`, { method: 'POST' }),

  end: (streamId: string) =>
    request<void>(`/streams/${streamId}/end`, { method: 'POST' })
};

// ── Calls ────────────────────────────────────────────────

export const callsApi = {
  initiate: (data: { participantIds: string[]; type: 'Voice' | 'Video' }) =>
    request<{ callId: string; roomName: string; token: string; type: string }>(
      '/calls',
      {
        method: 'POST',
        body: JSON.stringify(data)
      }
    ),

  join: (callId: string) =>
    request<{ token: string; roomName: string; type: string }>(
      `/calls/${callId}/join`,
      {
        method: 'POST'
      }
    ),

  end: (callId: string) =>
    request<void>(`/calls/${callId}/end`, { method: 'POST' })
};

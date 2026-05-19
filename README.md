# LiveKit Frontend (Reference Implementation)

> **Note:** Your real frontend is a mobile app. This Next.js app is a reference/test
> implementation so you can verify the backend API works before the mobile app is ready.
> The mobile app uses the same API endpoints but with the LiveKit mobile SDKs
> (React Native / Swift / Kotlin) instead of `@livekit/components-react`.

## Setup

```bash
npm install
cp .env.example .env.local
# Fill in .env.local with your values
npm run dev
```

## Mobile app equivalent

When the mobile app calls the same endpoints, it uses the returned `token` + `roomName`
to connect via the LiveKit mobile SDK:

### React Native
```bash
npm install @livekit/react-native @livekit/react-native-webrtc
```

```tsx
import { LiveKitRoom, VideoView } from '@livekit/react-native'

<LiveKitRoom
  serverUrl={LIVEKIT_URL}
  token={token}          // from POST /streams/:id/join or POST /calls/:id/join
  connect
>
  {/* your custom UI */}
</LiveKitRoom>
```

### Swift (iOS)
```swift
let room = Room()
try await room.connect(LIVEKIT_URL, token: token)
```

### Kotlin (Android)
```kotlin
val room = LiveKit.create(applicationContext)
room.connect(LIVEKIT_URL, token)
```

## Flow

```
Mobile App
  └── POST /streams/:id/join  →  { token, roomName }
  └── LiveKit SDK.connect(serverUrl, token)  →  LiveKit Server directly
```

Your backend never touches media — it only issues tokens and manages DB state.

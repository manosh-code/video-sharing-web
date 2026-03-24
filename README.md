A scalable backend system for a YouTube-like video platform supporting authentication, video uploads, engagement features, and recommendations.

🚀 Features
🔐 Authentication
Signup
Signin (JWT-based auth)
👤 User & Channel
Every user automatically gets a channel
Channel includes:
Name
Banner
Profile Picture
Description
🎬 Video Upload
Upload video via:
URL (simple mode)
File upload (advanced mode)
Add:
Title
Description
Thumbnail
Visibility:
Public
Private
Unlisted
❤️ Engagement
Likes
Comments:
Flat comments OR
Nested comments (1-level / infinite)
📺 Feed & Recommendations
Basic:
Same feed for all users
Advanced:
Personalized recommendation system (future ML integration)
🔍 Search
Title-based search (SQL LIKE)
Future:
Semantic search
📜 Watch History
Tracks watched videos
Timestamped history
🔔 Subscriptions
Users can subscribe to channels
Feed influenced by subscriptions (future)
📝 Subtitles
Upload .srt file
Auto-generate using Whisper (future)
⚙️ Video Processing (Advanced)
Video transcoding (HLS/DASH)
Adaptive bitrate streaming (ABR)
🏗️ Architecture Overview
1. Backend Stack
Runtime: Bun
Framework: Express
ORM: Prisma
Database: PostgreSQL
2. Core Services
Auth Service
JWT-based authentication
Password hashing using bcrypt
Video Service
Upload handling
Metadata storage
Video visibility control
Engagement Service
Likes
Comments
Feed Service
Fetch videos
Ranking logic
🗄️ Database Schema
Users
id
email
password
firstName
lastName
gender
dob
Channels
id
channelName
banner
profilePicture
description
subscriberCount
userId (FK)
Uploads (Videos)
id
channelId (FK)
videoUrl
thumbnailUrl
title
description
type (public/private/unlisted)
likeCount
views
deleted
Subscriptions
id
channelId (FK)
userId (FK)
Likes
id
userId (FK)
uploadId (FK)
Comments
id
comment
userId (FK)
uploadId (FK)
parentId (for nested comments)
createdAt
Watch History
id
userId (FK)
uploadId (FK)
watchedAt
🔌 API Design
🌐 Public Routes
POST   /signup
POST   /signin
GET    /feed
GET    /video/:id
GET    /search?q=
🔒 Authenticated Routes
POST   /upload
GET    /my/uploads
POST   /like
POST   /comment
POST   /subscribe
GET    /history
🛠️ Setup Instructions
# Initialize project
bun init

# Install dependencies
bun add express jsonwebtoken zod bcrypt cors dotenv
bun add @prisma/client @prisma/adapter-pg pg

# Dev dependencies
bun add -d prisma @types/express @types/jsonwebtoken @types/bcrypt @types/cors

# Initialize prisma
bunx --bun prisma init

CDN integration (Cloudflare / AWS CloudFront)
Video processing pipeline (FFmpeg workers)
Redis caching (feed, trending videos)
Kafka / queue for async processing
AI recommendations
ElasticSearch for search

⚡ System Design Notes
Scalability
Stateless backend
Horizontal scaling possible
Storage
Videos → Object storage (S3)
Metadata → PostgreSQL
Performance
Caching feed responses
Precomputed recommendations



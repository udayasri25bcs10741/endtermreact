# [cite_start]GigBridge 🎓 [cite: 1]
### [cite_start]Hyperlocal Micro-Gig Marketplace for College Students [cite: 2]

[cite_start]**GigBridge** is a React-powered hyperlocal marketplace where college students can post or pick up micro-gigs that take minutes to a few hours within their campus or neighbourhood. [cite: 10]

---

## 🚀 The Concept
[cite_start]The platform solves the problem of not having a trusted, campus-scoped platform for instant micro-task exchange. [cite: 14] 

**Examples of Gigs:**
- [cite_start]"Take notes for my 9 AM lecture" [cite: 11]
- [cite_start]"Debug my Python assignment" [cite: 11]
- [cite_start]"Deliver my Amazon parcel to Room 214" [cite: 11]
- [cite_start]"Proofread my resume in the next 2 hours." [cite: 11]

---

## ✨ Unique Features
- [cite_start]**College-Only Trust Layer:** Sign up only with a .edu/institutional email so every user is verified. [cite: 18]
- [cite_start]**24-Hour Gig Expiry:** All gigs auto-expire after 24 hours, creating urgency and keeping the board clean. [cite: 18]
- [cite_start]**Reputation Escrow:** Payment is held in a 'promise' state until the poster marks it done, and star ratings are mandatory. [cite: 18]
- [cite_start]**Campus Map View:** Gigs appear on an interactive campus map (Leaflet.js) to find tasks locally. [cite: 18]
- [cite_start]**AI Gig-Matching:** Claude/OpenAI suggests relevant gigs to workers based on their skills profile. [cite: 18]

---

## [cite_start]🛠 Tech Stack [cite: 25]
- **Frontend:** React 18+ Vite (Fast HMR, modern defaults)
- **Styling:** Tailwind CSS (Utility-first, rapid UI)
- **Routing:** React Router v6 
- **State Management:** Context API + Zustand (optional) 
- **Backend/Auth:** Firebase (Auth + Firestore + Storage)
- **Maps:** Leaflet.js via react-leaflet (Open-source, free tiles)
- **AI:** OpenAI/Anthropic API (Gig-matching suggestions)
- **Deployment:** Vercel (Zero-config, free tier)

---

## 📁 Project Structure 
```text
src/ [cite: 27]
├── components/      # Reusable gig display card, ReviewStars, ChatBubble, Navbar [cite: 28, 29, 31, 32, 33]
├── pages/           # Home, GigFeed, GigDetail, PostGig, Chat, Profile [cite: 34, 35, 36, 37, 38, 39, 40]
├── hooks/           # useGigs, useChat, useAuth [cite: 41, 42, 43, 44]
├── context/         # AuthContext, GigContext [cite: 45, 46, 47]
├── services/        # firebase.js, gigService.js, aiService.js [cite: 48, 50, 51, 52]
└── utils/           # formatters.js [cite: 54, 55]

# LoveStat - Product Requirements Document

## Overview

**LoveStat** is a fun, entertainment-focused web application that calculates "love compatibility" between two people based on their names. The app provides an engaging, visually appealing experience with a modern UI design.

> [!NOTE]
> All compatibility results are for entertainment purposes only and should not be taken seriously.

---

## Goals

1. Provide a fun, engaging user experience for name-based compatibility calculation
2. Deliver a modern, premium aesthetic with smooth animations
3. Support future features like compatibility history and sharing

---

## Target Audience

- Couples curious about their "compatibility"
- Friends looking for entertainment
- Social media users seeking shareable content

---

## Features

### Phase 1: Core Functionality (MVP) ✅

| Feature | Description | Status |
|---------|-------------|--------|
| Name Input Form | Two input fields for entering names | ✅ Complete |
| Compatibility Calculation | Client-side algorithm using name hashing | ✅ Complete |
| Result Display | Animated circular progress with percentage | ✅ Complete |
| Responsive Design | Mobile-first, works on all devices | ✅ Complete |

### Phase 2: Enhanced Features (Planned)

| Feature | Description | Priority |
|---------|-------------|----------|
| Backend API | Node.js/Express server for calculations | High |
| Compatibility History | Save past calculations locally | Medium |
| Social Sharing | Share results on social media | Medium |
| Dark/Light Theme Toggle | User preference for theme | Low |

### Phase 3: Advanced Features (Future)

- User accounts and authentication
- Detailed compatibility breakdowns
- Daily horoscope integration
- Premium features

---

## Technical Architecture

### Frontend (Current)
- **Framework**: Angular 20
- **Styling**: Custom CSS with CSS variables
- **State Management**: Angular Signals
- **Build Tool**: Angular CLI / esbuild

### Backend (Planned)
- **Runtime**: Node.js
- **Framework**: Express.js
- **API**: RESTful endpoints

---

## User Flow

```mermaid
flowchart TD
    A[Home Page] --> B[Enter Names]
    B --> C[Click Calculate]
    C --> D[View Results]
    D --> E{User Action}
    E --> |Try Again| B
    E --> |Share| F[Share Modal]
```

---

## Compatibility Algorithm

The current algorithm uses a deterministic hash-based approach:

1. Combine both names (lowercase, sorted alphabetically)
2. Generate a hash value from the combined string
3. Calculate percentage (0-100) from hash
4. Assign emoji and message based on percentage ranges

### Percentage Ranges

| Range | Emoji | Message |
|-------|-------|---------|
| 0-20% | 💔 | "Not a great match..." |
| 21-40% | 😕 | "Could use some work!" |
| 41-60% | 😊 | "There's potential here!" |
| 61-80% | 💕 | "Great compatibility!" |
| 81-100% | 💖 | "Perfect match! Soulmates!" |

---

## Design Guidelines

### Color Palette

| Purpose | Color |
|---------|-------|
| Primary | `#ff4d6d` (Hot Pink) |
| Secondary | `#7c3aed` (Purple) |
| Background | `#0f0f23` (Dark Navy) |
| Card Background | `rgba(255, 255, 255, 0.05)` |
| Text | `#ffffff` |

### Typography
- **Font Family**: Inter, system-ui, sans-serif
- **Headings**: Bold weight
- **Body**: Regular weight

### Visual Effects
- Glassmorphism on cards
- Floating heart decorations
- Gradient accents
- Smooth hover transitions

---

## Success Metrics

1. **User Engagement**: Time spent on page
2. **Repeat Usage**: Users returning to try different names
3. **Social Shares**: Number of results shared
4. **Performance**: Page load time < 2 seconds

---

## Timeline

| Phase | Duration | Status |
|-------|----------|--------|
| Phase 1 (MVP) | 1 week | ✅ Complete |
| Phase 2 | 2 weeks | 📋 Planned |
| Phase 3 | 4 weeks | 📋 Future |

---

## Revision History

| Date | Version | Changes |
|------|---------|---------|
| 2026-01-14 | 1.0 | Initial PRD created |

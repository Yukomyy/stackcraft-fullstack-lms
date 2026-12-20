# Design System Specification — StackCraft LMS

Generated via **UI UX Pro Max** (`scripts/search.py --design-system --persist --tokens css`) and stored in `design-system/stackcraft/MASTER.md`, `tokens.css`, `tokens.json`, `pages/dashboard.md`, and `pages/admin.md`.

## 1. Visual Direction & Rationale
- **Selected Style:** *Minimalism & Swiss Style* (Variance `3/10`, Motion `2/10`, Density `6/10` public / `7–8/10` dashboard & admin).
- **Why:** Learners spend 1–4 hours daily reading code, technical explanations, and exercises. A crisp light-mode reading surface (`#F8FAFC` / `#FFFFFF`) with high-contrast slate typography (`#0F172A` / `#1E293B`), clean 1px structural borders (`#E2E8F0`), purposeful technical blue accent (`#2563EB`), and an optional low-glare dark mode (`#0F172A` / `#1B2336`) minimizes eye strain while keeping focus on learning content rather than decoration.
- **Anti-Patterns Explicitly Eliminated:** Zero neon gradients, zero glassmorphism blur clutter, zero oversized hero typography, zero emoji UI icons (strictly **Lucide React** SVGs), zero unstyled focus-removal (`outline-none` without visible ring), zero non-functional decorative buttons.

## 2. Semantic Design Tokens

| Token | Light Mode (Default) | Dark Mode (Night Coding) | Usage |
|---|---|---|---|
| `--color-background` | `#F8FAFC` | `#0B1120` | Page canvas |
| `--color-card` | `#FFFFFF` | `#131C31` | Cards, panels, modals |
| `--color-muted` | `#EAEFF3` | `#1E293B` | Subtle badges, secondary panels, table headers |
| `--color-foreground` | `#1E293B` | `#F8FAFC` | Primary text (>= 12:1 contrast) |
| `--color-muted-foreground` | `#475569` | `#94A3B8` | Secondary captions & metadata (>= 5.7:1 contrast) |
| `--color-border` | `#E2E8F0` | `#293548` | 1px structural dividers |
| `--color-primary` | `#0F172A` | `#F8FAFC` | High-contrast primary actions |
| `--color-accent` | `#2563EB` | `#3B82F6` | Active navigation, progress bars, links, primary CTAs |
| `--color-success` | `#15803D` | `#22C55E` | Completed lessons, passing quizzes, verified sources |
| `--color-warning` | `#B45309` | `#F59E0B` | Review status, AI-original draft disclosure |
| `--color-destructive` | `#DC2626` | `#EF4444` | Errors, delete actions |

## 3. Typography & Code Craft
- **UI & Reading Body:** `IBM Plex Sans` (`400`, `500`, `600`, `700`) — `16px` base, `1.65` line-height for lesson prose (`max-w-[72ch]`).
- **Code, Track IDs, Technical Badges:** `JetBrains Mono` (`400`, `500`, `600`) — tabular figures for progress metrics, durations, and code blocks.

## 4. Accessibility & Responsive Standards
- **Skip Link:** Hidden-until-focused "Langsung ke konten utama" link at top of layout.
- **Sticky Header Offset:** `scroll-padding-top: 76px` so keyboard focus is never obscured by the sticky header (WCAG 2.2 AA).
- **Focus States:** Consistent `2px` ring (`--color-accent`) on all interactive controls (`focus-visible`).
- **Reduced Motion:** Global `@media (prefers-reduced-motion: reduce)` disables non-essential transitions.
- **Responsive Targets:** Verified cleanly at `375px` (mobile), `768px` (tablet), `1024px` (laptop), and `1440px` (desktop) with zero unintended horizontal scroll.

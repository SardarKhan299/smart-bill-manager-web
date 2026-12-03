# DESIGN.md — Smart Bill Manager (Unified Web & Android Mobile Design System)

> **Format:** Adapted from the [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) (Google Stitch) 9-section AI-agent specification, extended with a **Dual-Platform Token Bridge** so AI coding agents generate visually identical, idiomatic UI across **Web (Next.js / CSS)** and **Native Mobile (Android Jetpack Compose / Material 3)**.

---

## 1. Visual Theme & Atmosphere

- **Archetype:** Calm, Privacy-First Consumer Fintech (inspired by **Mercury**'s dual Light/Midnight surface discipline, **Stripe**'s typographic clarity on numbers, and **Wise**'s approachable utility).
- **Mood & Tone:** Trustworthy, quiet, zero-anxiety financial clarity. Money apps fail when they feel like noisy casino dashboards; every screen should answer *"What is due, and how much can I safely spend today?"* in under **3 seconds**.
- **Surface Philosophy:** **Flat surfaces + `1px` / `1.dp` hairline borders** over heavy drop shadows or nested cards. Depth comes from crisp surface contrast (`background` → `surface` → `surfaceVariant`), not elevation clutter.
- **Brand Lock:** Disable OS wallpaper dynamic color (`dynamicColor = false` on Android 12+) so Financial Cobalt, Growth Teal, and Semantic Status colors remain unmistakable in both Light and Dark modes.

---

## 2. Color Palette & Semantic Roles

Never hardcode raw hex literals inside feature screens or pages. Reference semantic tokens (`MaterialTheme.appColors.*` on Android, `--color-*` CSS custom properties on Web).

### Light Mode ("Crisp Financial Slate")
| Semantic Role | Hex | Android Compose Token (`Color.kt`) | Web CSS Variable | Usage Rule |
|---|---|---|---|---|
| **Canvas Background** | `#F8FAFC` | `SlateBackgroundLight` (`appColors.background`) | `--bg-canvas` | Base page/screen background behind cards |
| **Elevated Surface** | `#FFFFFF` | `SlateSurfaceLight` (`appColors.surface`) | `--bg-surface` | Primary cards, sheets, calculator panels, dialogs |
| **Muted Surface** | `#F1F5F9` | `SlateSurfaceVariantLight` (`appColors.surfaceVariant`) | `--bg-muted` | Input backgrounds, inactive pills, subtle callouts |
| **Hairline Border** | `#E2E8F0` | `SlateBorderLight` (`appColors.border`) | `--border-subtle` | `1.dp` / `1px` card outlines and list dividers |
| **Primary Brand** | `#1565C0` | `FinancialBlueLight` (`appColors.primary`) | `--color-primary` | Primary CTAs (`Scan Receipt`, `Calculate`, active tab) — max 1 filled primary CTA per card |
| **Primary Container** | `#E8F0FE` | `FinancialBlueContainerLight` | `--color-primary-soft` | Quota badges, selected filter chips, info highlights |
| **Secondary Accent** | `#00796B` | `FinancialTealLight` (`appColors.secondary`) | `--color-secondary` | Savings goals, positive net-worth growth accents |
| **Primary Text** | `#0F172A` | `SlateOnSurfaceLight` (`appColors.primaryText`) | `--text-primary` | Headings, currency amounts, bill titles |
| **Secondary Text** | `#475569` | `SlateOnSurfaceVariantLight` (`appColors.secondaryText`) | `--text-secondary` | Subtitles, due-date captions, helper labels |
| **Disabled Text** | `#94A3B8` | `FinancialDisabledLight` (`appColors.disabled`) | `--text-disabled` | Disabled controls and placeholder hints |
| **Success / Safe** | `#059669` / `#D1FAE5` | `appColors.success` / `successContainer` | `--status-success` | Positive Safe-to-Spend, Paid badges, No-Spend streaks, PRO badge |
| **Warning / Due Soon** | `#D97706` / `#FEF3C7` | `appColors.warning` / `warningContainer` | `--status-warning` | Bills due within 3 days, expiring warranties, >80% budget cap |
| **Error / Overdue** | `#DC2626` / `#FEE2E2` | `appColors.error` / `errorContainer` | `--status-error` | Overdue bills, negative Safe-to-Spend (`Over Budget!`), destructive actions |

### Dark Mode ("Midnight Vault")
| Semantic Role | Hex | Android Compose Token (`Color.kt`) | Web CSS Variable |
|---|---|---|---|
| **Canvas Background** | `#0E1117` | `MidnightBackgroundDark` | `--bg-canvas` |
| **Elevated Surface** | `#161A22` | `MidnightSurfaceDark` | `--bg-surface` |
| **Muted Surface** | `#1F2430` | `MidnightSurfaceVariantDark` | `--bg-muted` |
| **Hairline Border** | `#282F3D` | `MidnightBorderDark` | `--border-subtle` |
| **Primary Brand** | `#82B1FF` (`#132847` container) | `FinancialBlueDark` | `--color-primary` |
| **Secondary Accent** | `#80CBC4` (`#00382E` container) | `FinancialTealDark` | `--color-secondary` |
| **Primary / Secondary Text** | `#F1F5F9` / `#94A3B8` | `MidnightOnSurfaceDark` / `VariantDark` | `--text-primary` / `--text-secondary` |
| **Success / Warning / Error** | `#34D399` / `#FFCA28` / `#F87171` | `FinancialSuccessDark` / `AmberDark` / `ErrorDark` | `--status-success` / `warning` / `error` |

---

## 3. Typography & Financial Numeral Rules

> **Critical Cross-Platform Rule:** Web marketing `DESIGN.md` files often use `64px–96px` hero titles. **Never copy web hero sizes onto mobile screens** — on a `360dp` viewport across 15 localized languages (e.g., German, Russian, Arabic, Urdu), oversized headings wrap or truncate. Follow the platform-specific columns below.

- **Font Families:**
  - **Android:** System `Roboto` / `Noto Sans` (`FontFamily.Default`) for 100% 15-locale glyph + RTL script coverage (`ar`, `ur`, `hi`, `bn`, `ja`, `zh`).
  - **Web:** `Inter, system-ui, -apple-system, sans-serif` for UI; `ui-monospace, SFMono-Regular, monospace` or `font-variant-numeric: tabular-nums` for currency figures.
- **Tabular Numerals (Mandatory for Money):** Every currency figure, calculator output, countdown day, and percentage MUST align vertically (`font-variant-numeric: tabular-nums` on Web; `fontFeatureSettings = "tnum"` on Compose KPI figures when stacked).

| Role | Android Compose (`Type.kt`) | Web CSS Equivalent | Usage |
|---|---|---|---|
| **Web Marketing Hero (Web Only)** | *Do not use on Mobile* | `clamp(2rem, 4vw, 3.25rem)` / `700` / `-0.03em` | Landing page & calculator H1s only |
| **Primary KPI / Hero Figure** | `displaySmall`: `28.sp` Bold (`34.sp` line, `-0.25.sp`) | `1.75rem–2.25rem` (`28–36px`) Bold `tabular-nums` | Total Upcoming Due, Safe-to-Spend result |
| **Screen / Section Headline** | `headlineMedium`: `22.sp` SemiBold (`28.sp` line) | `1.375rem–1.5rem` (`22–24px`) SemiBold | Dialog headers, Web H2 sections |
| **Card / TopAppBar Title** | `titleLarge`: `18.sp` SemiBold (`24.sp` line) | `1.125rem` (`18px`) SemiBold | TopAppBar title (`maxLines = 1`), Card headers |
| **Row Title / Item Name** | `titleMedium`: `16.sp` Medium (`22.sp` line) | `1rem` (`16px`) Medium | Bill title, Settings row title, FAQ question |
| **Primary Body** | `bodyLarge`: `15.sp` Normal (`22.sp` line) | `1rem` (`16px`) Normal (`1.6` line-height) | Blog prose, descriptions, form inputs (`>=16px` on mobile web prevents iOS/Android auto-zoom!) |
| **Secondary Body / Sub-caption** | `bodyMedium`: `13.sp` Normal (`18.sp` line) | `0.875rem` (`14px`) Normal | Safe-to-Spend subline, due-date metadata |
| **CTA & Chip Label** | `labelLarge`: `14.sp` SemiBold (`20.sp` line) | `0.875rem` (`14px`) SemiBold | Button text, Day-1 prompt links, active tabs |
| **Section Eyebrow / Pill** | `labelMedium`: `12.sp` • `labelSmall`: `11.sp` Medium | `0.75rem` (`12px`) Medium | Status badges (`PRO`, `3/20 Free`), axis labels |

---

## 4. Spacing, Radii & Touch-Target Grid (`4dp` / `4px` Base)

| Token | Android (`AppSpacing`) | Web CSS | Usage |
|---|---|---|---|
| `xs` | `4.dp` | `0.25rem` (`4px`) | Tight label-to-value gap |
| `sm` | `8.dp` | `0.5rem` (`8px`) | Chip gaps, icon-to-label spacing |
| `md` | `12.dp` | `0.75rem` (`12px`) | Vertical list item spacing, button vertical padding |
| `lg` | `16.dp` | `1rem` (`16px`) | Standard screen horizontal padding & card inner padding |
| `xl` / `xxl` | `20.dp` / `24.dp` | `1.25rem` / `1.5rem` | Bottom-sheet padding, Web card padding |
| `xxxl` | `32.dp` | `2rem` (`32px`) | Major web section separation |
| **Card Radius** | `16.dp` (`AppSpacing.cardRadius`) | `16px` | `AppGroupedCard`, calculator panels, widgets |
| **Button Radius** | `12.dp` (`AppSpacing.buttonRadius`) | `12px` | Primary & secondary buttons, inputs |
| **Chip / Badge Radius** | `10.dp` (`AppSpacing.chipRadius`) | `10px` (or `999px` pill) | Filter chips, status badges |
| **Minimum Touch Target** | **`48.dp`** (`56.dp` settings rows) | **`44px–48px`** min height | Mandatory on all tappable mobile & web controls |

---

## 5. Core Component Patterns

1. **Primary Card (`AppGroupedCard` / `.card-panel`):**
   - `surface` background + `1.dp` / `1px` solid `border` + `16.dp`/`16px` corner radius + **zero elevation shadow** on mobile (`0 1px 2px rgba(15,23,42,0.04)` max on Web light mode).
   - Group related settings/rows inside a single `AppGroupedCard` separated by `1.dp` hairline dividers instead of stacking 15 separate bordered boxes.
2. **Buttons (`AppPrimaryButton` / `AppSecondaryButton`):**
   - **Maximum 1 filled Primary Button per card/viewport fold** (e.g., `Scan Receipt / Bill` on Mobile Hero Card; `Download on Google Play` or `Open in App` on Web).
   - Pair secondary actions as `AppSecondaryButton` (`1.dp` border) or `TextButton` (`Quick Cash Entry`).
3. **Status & Streak Badges (`AppStatusBadge`):**
   - Soft semantic container fill (`successContainer`, `warningContainer`, `errorContainer`, `primaryContainer`) with high-contrast matching semantic text — never neon full-bleed backgrounds for metadata tags.
4. **Home-Screen Widgets (Android Jetpack Glance — `BillsAppWidget`, `QuickCashWidget`):**
   - `16.dp` outer corner radius, single-line `maxLines = 1` labels (`Safe to Spend` + `$X / day left`), privacy-masked (`$ ••••`) automatically when Biometric App Lock is active, and 1-tap action pill (`+ Log` / `✓ Paid`).
5. **Web Calculators & QR Install Bridge (`smart-bill-manager-web`):**
   - Instant client-side calculation (`aria-live="polite"`, `inputMode="decimal"`, `font-size >= 16px`), deterministic pure math, followed by a contextual `OpenInAppCta` (`intent://` on Android, static `play-qr.svg` QR bridge on desktop `> 820px`).

---

## 6. Information Hierarchy (The 3-Level Progressive Disclosure Rule)

Every complex financial screen (Mobile Home, Mobile Analytics, Web Calculator Landing) MUST follow a **3-Level Hierarchy**:
- **Level 1 (3-Second Answer — Always Pinned/Visible):** Primary KPI (`Upcoming` total + localized `Safe to Spend • $X / day left` or 1-tap `Set Monthly Budget →` prompt) + 1 Primary Action (`Scan Receipt / Bill`). Never hide Level 1 when lists are empty!
- **Level 2 (1-Tap Habit & Tool Strip):** Compact horizontal chip strip (`No-Spend Day` streak, `Net Worth`, `Savings Goals`, `Debt Tracker`) or `M-T-W-T-F-S-S` `DailyHabitCheckInBar`.
- **Level 3 (Actionable Feed / Expandable Deep Reports):** Immediate Bill/Expense/Warranty items, while secondary charts (*Multi-Currency*, *Annualized Subscriptions*, *Health Scorecard*) live behind progressive disclosure (`Show Detailed Financial Reports` / dialogs).

---

## 7. Platform-Specific Guardrails (Web vs. Native Mobile)

| Dimension | Native Android (`SmartBillManager`) | Companion Web (`smart-bill-manager-web`) |
|---|---|---|
| **System Insets** | Mandatory `enableEdgeToEdge()` + `statusBarsPadding()` / `navigationBarsPadding()` / `imePadding()`. Never use deprecated `setStatusBarColor`. | Safe-area CSS (`env(safe-area-inset-bottom)`) on sticky mobile CTAs. |
| **Scroll Safety** | Never nest `.verticalScroll(...)` inside a `LazyColumn` `item {}` (pass `scrollable = false` to embedded empty states). | Zero layout shift (`CLS = 0`): explicit `width`/`height` on SVGs, QR code, and `1600×900` blog hero art. |
| **Interaction States** | Material 3 ripple + `48.dp` touch bounds + AutoMirrored RTL icons (`Icons.AutoMirrored.*`). Never rely on hover. | `:hover` border/tint shift + visible `:focus-visible` `2px` outline for keyboard accessibility. |
| **Localization** | **15 locales** (`values` + 14 `values-*` including both `values-id` & `values-in`), verified by `LocaleParityTest`. Zero hardcoded UI strings; allow +35% text expansion without truncation. | Semantic English canonical URLs (`/tools/*/`, `/blog/*/`, `/compare/*/`) with localized route deep-link parity in `MainActivity`. |

---

## 8. Strict Do's and Don'ts

- **DO** keep TopAppBar and section titles clean and emoji-free (`Warranty Vault`, `Cash Log`, `Spending Analytics`) — reserve small icons/emojis strictly for optional quick-add preset chips.
- **DO** keep Day-1 setup flows (like `SetMonthlyBudgetDialog` and first OCR scan) 100% free of interstitial ads.
- **DON'T** stack >150dp of fixed non-scrolling headers above a `LazyColumn` on mobile — put summary cards inside the scrollable list so bills/expenses stay visible on compact screens.
- **DON'T** send any calculator or receipt numbers over the network — privacy (`100% Offline / Client-Only`) is part of the visual and product trust promise.

---

## 9. AI Agent Prompt Guide

When building or refactoring UI in either repository, instruct the AI coding agent:
> *"Follow `DESIGN.md` strictly. Use `AppSemanticColors` (`MaterialTheme.appColors`), `AppSpacing`, `Typography`, and `DesignSystem.kt` components (`AppGroupedCard`, `AppPrimaryButton`, `AppStatusBadge`) on Android — or the matching CSS variables and `tabular-nums` card patterns on Web. Preserve the 3-Level Progressive Disclosure hierarchy, 48dp minimum touch targets, edge-to-edge inset safety, and 15-locale `strings.xml` parity."*

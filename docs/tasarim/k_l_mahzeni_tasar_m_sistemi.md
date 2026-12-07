---
name: "Kül Mahzeni"
description: "Sooty stone, pale brass, and restrained dark turquoise design system for the dark-fantasy action RPG Kül Mahzeni."
---

## Overview

Kül Mahzeni is a dark-fantasy action RPG UI built around the weight of ash, soot, weathered stone, and tarnished brass. The interface avoids ornate templates, bloated frames, and neon glows in favor of sharp, breathable, 60 FPS layouts where every HUD element sits calmly in place. Complex item and mechanic details stay hidden until the player touches and holds to reveal a concise micro-tooltip note.

## Colors

The palette is anchored in deep sooty stone (`surface`) and ash-gray text (`on-surface`), accented with tarnished pale brass (`primary`) and a restrained dark turquoise (`secondary-container` / `secondary`) for arcane/soul states. Status hues (`vital-hp`, `vital-soul`, `error`) remain muted and earthy—never neon.

```yaml
colors:
  primary: "#A8916A"
  on-primary: "#1A150E"
  primary-container: "#8C7652"
  on-primary-container: "#0C0B0B"
  secondary: "#6B9494"
  on-secondary: "#0D1A1A"
  secondary-container: "#1A3B3B"
  on-secondary-container: "#D2CECA"
  tertiary: "#B87A6E"
  on-tertiary: "#1F120F"
  tertiary-container: "#592B22"
  on-tertiary-container: "#E8D5D1"
  error: "#C47D75"
  on-error: "#240C0A"
  error-container: "#61201B"
  on-error-container: "#E8D5D1"
  vital-hp: "#6E2420"
  on-vital-hp: "#E8DFD8"
  vital-soul: "#164242"
  on-vital-soul: "#D9D2CA"
  background: "#12100E"
  on-background: "#D9D2CA"
  surface: "#12100E"
  surface-dim: "#0D0B09"
  surface-bright: "#2E2925"
  surface-container-lowest: "#0D0B09"
  surface-container-low: "#171412"
  surface-container: "#1C1815"
  surface-container-high: "#24201C"
  surface-container-highest: "#2E2925"
  on-surface: "#D9D2CA"
  surface-variant: "#3D3731"
  on-surface-variant: "#A7A096"
  outline: "#7D756C"
  outline-variant: "#3D3731"
  inverse-surface: "#D9D2CA"
  inverse-on-surface: "#24201C"
  inverse-primary: "#5C4B30"
  shadow: "#000000"
  scrim: "#000000"
```

## Typography

**Cinzel** carries the engraved-stone weight of headings, class and ascension names, ancient titles, and scene names. **Inter** handles short labels, tabular numbers, material/cost indicators, and clean descriptions, with full support for Turkish characters (`Ğ, Ü, Ş, İ, Ö, Ç`) and English.

```yaml
typography:
  display-lg:
    fontFamily: "Cinzel"
    fontSize: 40px
    fontWeight: 600
    lineHeight: 48px
    letterSpacing: 1.5px
  display-lg-mobile:
    fontFamily: "Cinzel"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: 1px
  headline-lg:
    fontFamily: "Cinzel"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: 1px
  headline-md:
    fontFamily: "Cinzel"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0.75px
  title-md:
    fontFamily: "Cinzel"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0.5px
  title-sm:
    fontFamily: "Cinzel"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.5px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.25px
  label-md:
    fontFamily: "Inter"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "Inter"
    fontSize: 10px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.4px
```

## Layout & Spacing

A clean, open viewport-first layout on a strict 4px/8px grid. HUD clusters anchor to screen corners with generous safe margins so the center world remains unobstructed. Panels never stack or overlap unprompted.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

Depth is achieved through subtle tonal steps (`surface-container-lowest` to `surface-container-high`), 1px `outline-variant` hairline borders, and restrained scrims over the game world. Heavy drop shadows, thick outer frames, and glowing halos are avoided.

## Shapes

Architectural, carved-stone corners with minimal rounding (`2px` to `4px`) and crisp edges.

```yaml
rounded:
  none: 0px
  sm: 2px
  DEFAULT: 4px
  md: 6px
  lg: 8px
  full: 9999px
```

## Motion & Micro-interaction

All transitions animate only `transform` and `opacity` to preserve 60 FPS on both mobile and desktop. Health and soul bars remain steady and jitter-free; nothing pulses or loops decoratively. Hold-to-inspect tooltips and hold-to-skip controls use deliberate linear progress feedback.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

Copy is terse, atmospheric Turkish (with full English parity support). Action labels name outcomes clearly. Numerical values, costs, and timers use `tabular-nums`. Secondary lore and stat breakdowns are progressively disclosed via touch-and-hold micro-tooltips rather than persistent walls of text.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Tooltip** → `@components/tooltip.html` — `tooltip-standard`, `tooltip-dismissible`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`

## Do's and Don'ts

- **Do** use `Cinzel` for all headings, class/ascension names, ancient titles, and scene names, and `Inter` for labels, numbers, material costs, and descriptions.
- **Do** keep top-left HP/soul bars steady and calm, with fixed potion icons and a small, transparent quick-vault trigger directly above the HP bar.
- **Do** show the party name scaled down at 60% opacity when in a party.
- **Do** keep the drawer button icon-only without a "Menü" label, at reduced opacity.
- **Don't** use flashy/neon colors, thick glows, ornate seals, bloated frames, or system emojis anywhere in the UI.
- **Don't** overlap screens or pop up unrequested panels.

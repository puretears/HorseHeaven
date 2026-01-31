# Launch Screen Background

## Asset Overview

```
【Asset Name】: launch_screen_background
【Category】: UI / Environment
【Size】: 1920x1080 px (base), with 2x and 3x variants
【File Format】: PNG
【Description】: Full-screen background for the game's launch/title screen featuring a pastoral horse ranch scene with layered depth
```

## Visual Composition

### Layer Structure (Back to Front)

```
┌─────────────────────────────────────────────────────────────┐
│  LAYER 1: Sky Gradient                                      │
│  - Warm sunrise/golden hour colors                          │
│  - Soft clouds scattered                                    │
├─────────────────────────────────────────────────────────────┤
│  LAYER 2: Distant Mountains/Hills (optional)                │
│  - Soft blue-purple silhouettes                             │
│  - Very low opacity, atmospheric perspective                │
├─────────────────────────────────────────────────────────────┤
│  LAYER 3: Ranch Buildings (Middle Distance)                 │
│  - Red/brown wooden barn (main focal point)                 │
│  - White wooden fences stretching across                    │
│  - Small stable buildings                                   │
│  - Windmill or water tower                                  │
├─────────────────────────────────────────────────────────────┤
│  LAYER 4: Horses in Pasture                                 │
│  - 2-3 horses grazing in the field                          │
│  - Silhouette style, slightly stylized                      │
├─────────────────────────────────────────────────────────────┤
│  LAYER 5: Green Meadow                                      │
│  - Rolling grass field transitioning to foreground          │
│  - Scattered wildflowers (yellow, white, purple)            │
├─────────────────────────────────────────────────────────────┤
│  LAYER 6: Foreground Grass (PROVIDED ASSET)                 │
│  - Use existing grass strip asset                           │
│  - Position at bottom 10-15% of screen                      │
│  - May tile horizontally if needed                          │
└─────────────────────────────────────────────────────────────┘
```

## Color Palette

| Element | Color | Hex Code |
|---------|-------|----------|
| Sky (top) | Soft blue | #87CEEB |
| Sky (horizon) | Warm peach | #FFDAB9 |
| Clouds | Creamy white | #FFF8DC |
| Distant hills | Soft lavender | #B8A9C9 |
| Barn | Rustic red | #8B4513 |
| Fences | Cream white | #FFFEF0 |
| Meadow | Warm green | #7CB342 |
| Foreground grass | Match existing | #6B8E23 to #9ACD32 |

## Existing Asset Reference

**Foreground Grass Strip:**
- Source: `assets/grass-c45d4961-6d0a-49af-b504-68e1cc3aa31d.png`
- Style: Cartoon, vibrant multi-tone greens
- Usage: Tile horizontally at screen bottom
- The dark/black area will be hidden below screen edge

## AI Image Generation Prompts

### Full Background (without foreground grass)

```
A warm and inviting horse ranch scene at golden hour, cartoon illustration style, bright and cheerful colors. In the distance, a classic red wooden barn with white trim, white wooden fences stretching across green rolling hills. 2-3 horses grazing peacefully in the pasture. Soft gradient sky from light blue to warm peach at the horizon, fluffy white clouds. Green meadow with scattered wildflowers in foreground. Cozy, family-friendly game art style, no text, high detail, 1920x1080 aspect ratio
```

### Alternative - Sunset Variation

```
Idyllic horse ranch at sunset, cartoon game art style, warm golden lighting. Rustic barn silhouette against orange-pink sky, horses in pasture behind white picket fences. Rolling green hills, peaceful countryside atmosphere. Soft, inviting colors suitable for a casual simulation game. Studio Ghibli inspired warmth, no characters, landscape only, 16:9 aspect ratio
```

### Alternative - Morning Fresh

```
Fresh morning at a countryside horse ranch, cheerful cartoon illustration. Blue sky with fluffy clouds, red barn with windmill, white wooden fences, horses grazing on bright green grass. Dewdrops on meadow flowers, birds in the sky. Warm, welcoming, family-friendly mobile game aesthetic, clean vector-style art, 1920x1080
```

## Composition Guidelines

### Title Logo Placement
- **Safe Zone**: Upper 40% of screen for "HorseHeave" logo
- Keep this area visually simpler (sky/clouds)
- Avoid placing detailed elements where logo will overlay

### UI Button Area
- **Safe Zone**: Lower-center for "Play", "Settings" buttons
- The grass foreground frames this area nicely

```
┌────────────────────────────────────────┐
│                                        │
│         [LOGO SAFE ZONE]               │
│            "HorseHeave"                │
│                                        │
├────────────────────────────────────────┤
│                                        │
│      ~~~~ Ranch Scene ~~~~             │
│                                        │
├────────────────────────────────────────┤
│         [BUTTON SAFE ZONE]             │
│      [Play]  [Settings]  [Help]        │
│ 🌿🌿🌿🌿 GRASS FOREGROUND 🌿🌿🌿🌿      │
└────────────────────────────────────────┘
```

## File Outputs

| File Name | Size | Purpose |
|-----------|------|---------|
| `ui_launch_bg_1x.png` | 1920x1080 | Desktop / Base |
| `ui_launch_bg_2x.png` | 3840x2160 | High DPI displays |
| `ui_launch_bg_mobile.png` | 1080x1920 | Portrait mobile |
| `ui_launch_bg_tablet.png` | 2048x1536 | Tablet (4:3) |

## Implementation Notes

1. **Parallax Option**: Layers can be separated for subtle parallax scrolling effect on the launch screen
2. **Time of Day**: Consider creating day/evening/night variants for seasonal events
3. **Animation**: Add gentle animations - swaying grass, drifting clouds, horses occasionally moving

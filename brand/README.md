# saqmeze brand

The logo is a briefcase (_saqme_ means work, a job) with an **s** cut out of it, next to the name set in Space Grotesk. Every file is outlined vector artwork, so no font is needed to display it.

## Files

| File                                    | Use                                       |
| --------------------------------------- | ----------------------------------------- |
| `logo/saqmeze-logo.svg`                 | Main logo on light backgrounds            |
| `logo/saqmeze-logo-white.svg`           | Main logo on dark or photo backgrounds    |
| `logo/saqmeze-logo-stacked(-white).svg` | Mark above the name, for square spaces    |
| `logo/saqmeze-mark(-white).svg`         | The briefcase alone, for small spaces     |
| `logo/saqmeze-app-icon.svg`             | App icon: white mark on a black tile      |
| `logo/saqmeze-app-icon-light.svg`       | App icon: black mark on a white tile      |
| `logo/png/`                             | PNG exports for tools that can't take SVG |

In the app, use the `Logo` component (`src/components/logo.tsx`). It paints in `currentColor`, so it follows the text colour in light and dark mode. The favicon, app icons, web manifest and social preview image live in `src/app/` and `public/`, where Next.js picks them up.

## Colour

| Name  | Hex       | Use                               |
| ----- | --------- | --------------------------------- |
| Ink   | `#111318` | Logo, app icon tile               |
| Paper | `#F6F5F2` | Logo on the social preview image  |
| White | `#FFFFFF` | Mark on the app icon, backgrounds |

## Rules

- Keep clear space around the logo at least the height of the briefcase's handle.
- Don't recolour the logo outside ink and white, stretch it, or add effects.
- Below 100px wide, use the mark or the app icon instead of the full logo.
- The typeface (Space Grotesk) is under the SIL Open Font License.

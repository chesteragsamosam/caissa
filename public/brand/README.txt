CAISSA LOGO KIT
Chester Agsamosam · CAISSA Information Technology Services
Generated 2026-11-30 from the live site components (app/components/site/Mark.vue
and Logo.vue), so these files match what is on caissaits.com exactly.


WHAT IS IN HERE

svg/   Vector masters. Scale to any size with no quality loss. The wordmark
       text is converted to outlines, so these open correctly on any machine
       whether or not the Outfit font is installed. Use these for print, for
       signage, for anything large, and as the source for new sizes.

png/   Raster exports with transparent backgrounds (except the tiles and
       avatars, which carry their own background). The number in each filename
       is the pixel WIDTH, e.g. -1024w.png is 1024px wide.

web/   The files already live on the site: favicon.ico, favicon.svg,
       apple-touch-icon.png, logo.png, logo.svg and the Open Graph share image.


THE FILES

caissa-mark                     The Board Core mark on its own: the C with the
                                chessboard core and the circuit trace. Use when
                                the name is already next to it, or when space
                                is too tight for the full lockup.

caissa-logo-horizontal          Mark + CAISSA wordmark. The default logo.

caissa-logo-horizontal-descriptor
                                Mark + wordmark + INFORMATION TECHNOLOGY
                                SERVICES. Use for letterheads, invoices,
                                proposals and anywhere the full legal-ish name
                                helps. Needs more width to stay legible.

caissa-icon-squares             The four-square tile: app icons, favicons,
                                anything small and square where the mark's
                                detail would disappear.

caissa-avatar                   The mark centred in a square with padding, for
                                social profile pictures (LinkedIn, Facebook,
                                GitHub, WhatsApp Business).

-reversed / -navy               The version for dark and navy backgrounds. On
                                anything dark, always use these: the standard
                                version has navy in it and will disappear.


COLORS

Trust Blue    #1662F0    the ring, links, actions
Signal Cyan   #12B8E8    the circuit trace and board squares
Sky           #9BE6FF    the descriptor on navy
Navy Ink      #0B1F44    text, dark backgrounds
Cloud         #EEF4FF    the mark's notches on navy, tinted sections
White         #FFFFFF    the mark's notches on light

CMYK / Pantone are not defined yet. For print, hand the printer the SVG and
these hex values and ask them to match; do not let them re-draw the mark.


TYPEFACE

Outfit (Google Fonts, free, open source) — ExtraBold 800 for the wordmark,
SemiBold 600 for the descriptor, letter-spacing 0.06em and 0.17em.
https://fonts.google.com/specimen/Outfit

The SVGs do not need it, since the text is already outlined. You only need
Outfit installed if you are setting new text to match the logo.


USING IT WELL

- Keep clear space around the logo of at least the height of the C.
- Do not recolor, stretch, rotate, add effects to, or re-space the logo.
- Do not put the standard version on a dark or busy background; use -reversed.
- Below about 110px wide, drop the descriptor version and use the plain
  horizontal lockup. Below about 28px, use the mark or the square tile alone.
- On photos, place the logo on a plain area, or use the reversed version over
  a dark overlay.


WHERE THIS LIVES

In the repo at public/brand/, and online at https://caissaits.com/brand/ ,
e.g. https://caissaits.com/brand/svg/caissa-logo-horizontal.svg
The whole kit as one download: https://caissaits.com/brand/caissa-logo-kit.zip


NEED A SIZE THAT IS NOT HERE

Open the matching SVG in any vector tool and export at the width you need.
The SVGs are the masters; the PNGs are just convenience exports from them.

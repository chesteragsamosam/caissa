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

social/
       Ready-made covers for social profiles. See SOCIAL COVERS below.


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


SOCIAL COVERS

social/caissa-facebook-cover-1702x630.png
       The Facebook Page cover. Upload this one: it is 2x the 851x315 spec, so
       it stays sharp on high-density screens.
social/caissa-facebook-cover-851x315.png
       The same artwork at the exact spec size.
social/caissa-facebook-cover-1702x630.jpg
       sRGB JPG at 99 KB, under Meta's 100 KB guidance. Use it only if the PNG
       comes out soft after Facebook re-compresses it.

Facebook shows one upload three different ways, so the artwork is built around
the worst case:
  - Phones fill a 640x360 box, which scales the image up and cuts about 145px
    off EACH side. Only the middle 560px always survives, so every word, the
    logo and the acronym line sit inside that band.
  - Desktop shows roughly 820x312 with the profile picture over the lower-left.
    That corner carries background only.
  - The chessboard and circuit traces live in the outer zone deliberately. When
    a crop eats them, nothing is lost.

If you re-cut this cover or make one for another network, keep to the same
rule: nothing that must be read goes in the outer edges or the bottom-left.


ONE MARK, ONE GEOMETRY

Everything here is drawn from a single mark. New artwork — social posts,
decks, print, anything — should place a file from svg/ rather than redraw it.

The current mark: the circuit trace leaves the board's edge and ends in a ring
with a filled centre. An older version had the trace running underneath the
board and a hollow ring; if you have artwork showing that, it predates this
kit and should be refreshed.

The hairline between the ring and the notches is a CUT, not a white line. It
is removed from the artwork, so it shows whatever sits behind the mark: white
on a white page, the section colour on a tinted one, and nothing at all in a
transparent PNG. Do not fill it in, and do not place a white-lined older
version on a coloured ground.

The design canvas "CAISSA Logo Concepts" is upstream of this kit and holds the
motion sheets and the Facebook post set.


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

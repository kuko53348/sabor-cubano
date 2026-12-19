# Recipe photos are clean rectangles

**What:** all 273 photos in `src/assets/recipes/` are opaque RGB WebP (428×278 etc.).
The APK's originals were oval-masked PNGs (~26% transparent corners); that oval
read as a "redondel" on every card.

**Why:** the user rejected the oval look twice — a blur-fill still left the oval
contour, so the images were re-cut to the ellipse's inscribed rectangle (94% of
it, aspect = frame) and upscaled with LANCZOS to the original frame size.

**How to apply:** keep them rectangular — let the widget's `borderRadius` do any
rounding. Originals live in the session temp `recipes-orig/` only (not in repo).

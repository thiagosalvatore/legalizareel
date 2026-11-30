"""Legaliza Obra brand theme for HyperFrames and Remotion scenes: palette constants and theme files."""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

WHITE = "#ffffff"
SURFACE = "#f5f8f7"
INK = "#141414"
TEAL = "#1f514c"
TEAL_2 = "#2a5f59"
TEAL_DEEP = "#102c29"
MINT = "#edffe3"
MINT_SOFT = "#cfe3df"
WARNING = "#dc8f1f"
DANGER = "#b42318"

HF_THEME = {"theme.css": ROOT / "themes" / "legalizaobra.css", "theme.js": ROOT / "themes" / "legalizaobra.js"}
RM_THEME = {"theme.css": ROOT / "themes" / "legalizaobra.css", "reel.css": ROOT / "themes" / "legalizaobra-remotion" / "reel.css"}

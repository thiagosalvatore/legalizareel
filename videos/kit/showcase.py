#!/usr/bin/env python3
"""The Remotion kit's showcase: every trick and drawn mock moving, to check a kit change by eye.

  python build.py kit/showcase
  PREP=1 python build.py kit/showcase    # then the printed `npx remotion studio` command
"""
from pathlib import Path

from engine import VERTICAL, Storyboard, build
from themes.legalizaobra import RM_THEME

SCENES = Path(__file__).resolve().parent / "showcase-remotion"

sb = Storyboard()
sb.scene(id="enter", narration="", min_dur=4.0)
sb.scene(id="hits", narration="", min_dur=5.0, blend=0.6, transition="push")
sb.scene(id="mocks", narration="", min_dur=6.0, blend=0.4, transition="whip", effect="slowpunch")
sb.scene(id="pages", narration="", min_dur=4.0, blend=0.5, transition="zoom")
sb.scene(id="forms", narration="", min_dur=4.0, blend=0.5, transition="push")


def main():
    build(sb, name="showcase", remotion=SCENES, theme_files=RM_THEME, poster_scene="mocks", size=VERTICAL)


if __name__ == "__main__":
    main()

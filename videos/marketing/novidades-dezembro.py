#!/usr/bin/env python3
"""Storyboard for the "Novidades de dezembro" reel. Shots, motion language and facts: videos/marketing/novidades-dezembro-storyboard.md.

Render:
  ELEVENLABS_API_KEY=... python build.py marketing/novidades-dezembro           # ElevenLabs voiceover (cached take)
  ELEVENLABS_API_KEY=... PREP=1 python build.py marketing/novidades-dezembro    # word times + the studio command
"""
import os
from pathlib import Path

from engine import VERTICAL, Cue, Storyboard, build
from themes.legalizaobra import RM_THEME

SCENES = Path(__file__).resolve().parent / "novidades-dezembro-remotion"
CTA = {"featuresAt": [0.9, 1.15, 1.4, 1.65], "urlAt": 2.25}
VOICEOVER = {"voice": "nPczCjzI2devNBz1zQrb", "model": "eleven_v3", "settings": {"stability": 0.5, "speed": 1.08}}
DECAYED_MONTHS = 6

sb = Storyboard()
scene = sb.scene

scene(
    id="hook", effect="slowpunch", min_dur=4.2,
    narration="[excited] Essa obra de 2020 ia pagar quarenta mil de INSS. Agora, paga a metade.",
    sfx=[("tick", Cue("2020", -0.05)), ("cash", Cue("quarenta")), ("scratch", Cue("Agora", 0.1)),
         ("impact", Cue("metade", -0.05))],
)
scene(
    id="decadencia", min_dur=6.6, blend=0.45, transition="zoom",
    narration="É a decadência: os meses com mais de cinco anos saem do cálculo. É só marcar, na simulação ou na obra.",
    sfx=[("ok", Cue("decadência", -0.05)), *[("tick", Cue("saem", -0.1 + 0.08 * i)) for i in range(DECAYED_MONTHS)],
         ("click", Cue("marcar", -0.05)), ("success", Cue("marcar", 0.2)),
         ("tick", Cue("simulação", -0.05)), ("tick", Cue("obra", -0.05)), ("swoosh", -0.3)],
)
scene(
    id="simulador", effect="punch", min_dur=5.4, blend=0.35, transition="whip",
    narration="[excited] E agora você tem um simulador de INSS com o seu nome, o seu link e as suas cores.",
    sfx=[("ok", Cue("simulador", -0.05)), ("tick", Cue("nome", -0.05)), ("tick", Cue("link", -0.05)),
         ("riser", Cue("cores", -0.35)), ("impact", Cue("cores", 0.05))],
)
scene(
    id="simulador-lead", min_dur=6.0,
    narration="Seu cliente simula no seu site, deixa o WhatsApp, e cai direto no seu CRM.",
    sfx=[("whoosh", Cue("site", -0.1)), ("type", Cue("WhatsApp", -0.15)), ("click", Cue("cai", -0.25)),
         ("whoosh", Cue("direto", -0.05)), ("thud", Cue("CRM", -0.05)), ("swoosh", -0.3)],
)
scene(
    id="guias-obra", effect="punch", min_dur=6.6, blend=0.5, transition="push",
    narration="Fim de mês? Gere todas as guias pendentes de uma obra, em um clique.",
    sfx=[("tick", Cue("Fim", -0.05)), ("click", Cue("clique", -0.05)), ("ok", Cue("clique", 0.5)),
         ("ok", Cue("clique", 1.05)), ("success", Cue("clique", 1.1))],
)
scene(
    id="guias-mes", min_dur=5.0,
    narration="Ou as guias do mês de todas as suas obras, de uma vez.",
    sfx=[("click", Cue("obras", -0.05)), *[("ok", Cue("vez", -0.5 + 0.22 * i)) for i in range(3)],
         ("success", Cue("vez", 0.3)), ("swoosh", -0.3)],
)
scene(
    id="precisa", effect="punch", min_dur=6.2, blend=0.45, transition="zoom",
    narration="E a Legaliza Obra mostra o que precisa de você: guias atrasadas, guia sem pagamento.",
    sfx=[("ok", Cue("precisa", -0.05)), ("uhoh", Cue("atrasadas", -0.05)), ("uhoh", Cue("sem", -0.05))],
)
scene(
    id="cta", effect="slowpunch", min_dur=4.6, blend=0.5, vars=CTA,
    narration="[excited] Já disponível na Legaliza Obra.",
    sfx=[*[("tick", at) for at in CTA["featuresAt"]], ("impact", CTA["urlAt"]), ("ding2", CTA["urlAt"] + 0.1)],
)


def main():
    voiceover = VOICEOVER if os.environ.get("ELEVENLABS_API_KEY") else None
    build(sb, name="novidades-dezembro", remotion=SCENES, theme_files=RM_THEME, poster_scene="decadencia",
          voiceover=voiceover, size=VERTICAL)


if __name__ == "__main__":
    main()

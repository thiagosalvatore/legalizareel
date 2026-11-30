#!/usr/bin/env python3
"""Storyboard for the "Novidades" reel. Shots, motion language and facts: videos/marketing/novidades-storyboard.md.

Render:
  ELEVENLABS_API_KEY=... python build.py marketing/novidades           # ElevenLabs voiceover (cached take)
  ELEVENLABS_API_KEY=... PREP=1 python build.py marketing/novidades    # word times + the studio command
"""
import os
from pathlib import Path

from engine import VERTICAL, Cue, Storyboard, build
from themes.legalizaobra import RM_THEME

SCENES = Path(__file__).resolve().parent / "novidades-remotion"
CTA = {"featuresAt": [0.9, 1.15, 1.4, 1.65], "urlAt": 2.25}
VOICEOVER = {"voice": "nPczCjzI2devNBz1zQrb", "model": "eleven_v3", "settings": {"stability": 0.5, "speed": 1.08}}

sb = Storyboard()
scene = sb.scene

scene(
    id="hook", effect="slowpunch", min_dur=4.0,
    narration="[excited] Seu cliente pagou a guia DARF? Agora você não precisa mais perguntar.",
    sfx=[("tick", Cue("DARF", 0.1)), ("tick", Cue("Agora", -0.05)), ("scratch", Cue("não", -0.05)),
         ("whoosh", Cue("precisa", 0.15)), ("impact", Cue("perguntar", -0.05))],
)
scene(
    id="darf-paga", min_dur=3.9, blend=0.45, transition="zoom",
    narration="A Legaliza Obra consulta a Receita e marca cada guia paga.",
    sfx=[("riser", Cue("Receita", -0.1)), ("impact", Cue("marca", -0.05)),
         ("ok", Cue("cada")), ("ok", Cue("guia")), ("ok", Cue("paga"))],
)
scene(
    id="darf-nova", min_dur=6.4,
    narration="Venceu sem pagamento? Você vê na hora, e gera a nova guia, com multa e juros, em um clique.",
    sfx=[("thud", Cue("Venceu", -0.05)), ("uhoh", Cue("pagamento")), ("click", Cue("gera")),
         ("whoosh", Cue("nova", -0.1)), ("tick", Cue("multa", -0.05)), ("tick", Cue("juros", -0.05)),
         ("click", Cue("clique")), ("success", Cue("clique", 0.15)), ("swoosh", -0.3)],
)
scene(
    id="mapa", effect="punch", min_dur=6.3, blend=0.35, transition="whip",
    narration="[excited] Procurando clientes? O mapa de obras mostra as obras novas registradas na Receita, na sua cidade.",
    sfx=[("ok", Cue("mapa")), *[("tick", Cue("novas", -0.35 + 0.18 * i)) for i in range(5)],
         ("ok", Cue("Receita")), ("whoosh", Cue("sua", -0.25)), ("thud", Cue("cidade", 0.1))],
)
scene(
    id="mapa-crm", min_dur=5.6,
    narration="Achou uma? Um clique, e ela entra no seu CRM, com a economia de INSS estimada.",
    sfx=[("ok", Cue("Achou", 0.1)), ("click", Cue("clique", -0.05)), ("whoosh", Cue("entra", -0.4)),
         ("thud", Cue("CRM")), ("cash", Cue("economia", 0.9)), ("tick", Cue("estimada", -0.1))],
)
scene(
    id="crm", min_dur=8.6, blend=0.5, transition="push",
    narration="No CRM, cada cliente anda da prospecção ao fechamento. Você vê quem está atrasado, "
              "e os cards andam sozinhos quando o orçamento sai.",
    sfx=[("swoosh", Cue("anda")), ("ok", Cue("fechamento")), ("uhoh", Cue("atrasado")),
         ("impact", Cue("orçamento", -0.05)), ("success", Cue("sai", 0.25)), ("swoosh", -0.3)],
)
scene(
    id="plugins", effect="punch", min_dur=7.0, blend=0.45, transition="zoom",
    narration="E agora a Legaliza Obra funciona no Claude e no Codex. É só pedir numa conversa.",
    sfx=[("ok", Cue("Legaliza")), ("tick", Cue("Claude", -0.05)), ("tick", Cue("Codex", -0.05)),
         ("type", Cue("É", -0.1, nth=2)), ("ding", Cue("conversa", 0.25))],
)
scene(
    id="cta", effect="slowpunch", min_dur=4.6, blend=0.5, vars=CTA,
    narration="[excited] Já disponível na Legaliza Obra.",
    sfx=[*[("tick", at) for at in CTA["featuresAt"]], ("impact", CTA["urlAt"]), ("ding2", CTA["urlAt"] + 0.1)],
)


def main():
    voiceover = VOICEOVER if os.environ.get("ELEVENLABS_API_KEY") else None
    build(sb, name="novidades", remotion=SCENES, theme_files=RM_THEME, poster_scene="darf-paga",
          voiceover=voiceover, size=VERTICAL)


if __name__ == "__main__":
    main()

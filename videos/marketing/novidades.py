#!/usr/bin/env python3
"""Storyboard for the "Novidades" reel: a vertical pt-BR video that announces DARF payment recognition, the mapa de
obras, the CRM and the Claude and Codex plugins.

Render:
  python build.py marketing/novidades                                  # edge-tts / Kokoro voice
  ELEVENLABS_API_KEY=... python build.py marketing/novidades           # ElevenLabs voiceover
Preview while editing scenes (after one render wrote index.html):
  cd videos/marketing/novidades-scenes && npx hyperframes@0.8.85 preview
"""
import os
from pathlib import Path

import app_clips
from engine import VERTICAL, Beat, Storyboard, build
from themes.legalizaobra import HF_THEME, TEAL, WHITE

SCENES = Path(__file__).resolve().parent / "novidades-scenes"
DARF_CLIP, MAPA_CLIP, CRM_CLIP = "14-darf-pagamento", "15-mapa-crm", "16-crm"
TALL_CLIP_WIDTH = 1620
PAID_TIP, UNPAID_TIP, REISSUE_CLICK, SHEET_OPEN, CONFIRM_CLICK, NEW_GUIDE = 10.4, 13.03, 17.62, 17.67, 20.85, 22.83
MAP_TAB, PIN_CLICK, ADD_CLICK, CLIENT_PAGE = 12.4, 16.75, 24.05, 27.63
CARD_DROP, LATE_CLICK, CLIENT_CLICK = 6.5, 9.75, 13.5
CUTS = {
    "darf-paga": (DARF_CLIP, [(8.0, 12.9)]),
    "darf-nova": (DARF_CLIP, [(12.7, 15.0), (16.9, 18.9), (20.75, 23.5)]),
    "mapa": (MAPA_CLIP, [(10.6, 12.9), (13.8, 18.3)]),
    "mapa-crm": (MAPA_CLIP, [(21.9, 25.9), (27.6, 30.6)]),
    "crm": (CRM_CLIP, [(4.2, 8.6), (9.0, 12.0), (13.3, 16.0)]),
}
HOOK = {"typeAt": 0.1, "paidAt": 0.58}
PLUGINS = {"windowsAt": (0.3, 0.41), "typeAt": 0.5, "replyAt": 0.78}
CTA = {"chipsAt": (0.2, 0.3, 0.4, 0.5)}
ECONOMIA_PAN_AT, PAN_SECONDS = 0.9, 0.8
VOICEOVER = {"voice": "nPczCjzI2devNBz1zQrb", "model": "eleven_v3", "settings": {"stability": 0.5, "speed": 1.08}}

sb = Storyboard()
scene = sb.scene
flash = sb.flash


def cut_clip(scene_id: str, clip_seconds: float) -> float:
    _, segments = CUTS[scene_id]
    return app_clips.cut_time(segments, clip_seconds)


def cuts_at(scene_id: str) -> str:
    _, segments = CUTS[scene_id]
    return ",".join(f"{point:.2f}" for point in app_clips.cut_points(segments))


def scene_vars(values: dict) -> dict:
    """Hand tuples to a composition as the comma-separated strings it splits."""
    return {key: ",".join(map(str, value)) if isinstance(value, tuple) else value for key, value in values.items()}


scene(
    id="hook", effect="slowpunch", min_dur=4.0, vars=HOOK,
    narration="[excited] Seu cliente pagou a guia DARF? Agora você não precisa mais perguntar.",
    sfx=[("type", Beat(HOOK["typeAt"], 0.1)), ("ok", Beat(HOOK["paidAt"], 0.1))],
)
scene(
    id="darf-paga", min_dur=3.9, vars={"tipAt": round(cut_clip("darf-paga", PAID_TIP), 2)},
    narration="A Legaliza Obra consulta a Receita e marca cada guia paga.",
    sfx=[("ok", cut_clip("darf-paga", PAID_TIP))],
)
scene(
    id="darf-nova", min_dur=6.4,
    vars={"cutsAt": cuts_at("darf-nova"), "sheetAt": round(cut_clip("darf-nova", SHEET_OPEN), 2)},
    narration="Venceu sem pagamento? Você vê na hora, e gera a nova guia, com multa e juros, em um clique.",
    sfx=[("tick", cut_clip("darf-nova", UNPAID_TIP)), ("click", cut_clip("darf-nova", REISSUE_CLICK)),
         ("click", cut_clip("darf-nova", CONFIRM_CLICK)), ("success", cut_clip("darf-nova", NEW_GUIDE)),
         ("swoosh", -0.3)],
)
flash(TEAL, 0.066)
scene(
    id="mapa", effect="punch", min_dur=6.3,
    vars={"cutsAt": cuts_at("mapa"), "pinAt": round(cut_clip("mapa", PIN_CLICK), 2)},
    narration="[excited] Procurando clientes? O mapa de obras mostra as obras novas registradas na Receita, na sua cidade.",
    sfx=[("click", cut_clip("mapa", MAP_TAB)), ("click", cut_clip("mapa", PIN_CLICK))],
)
scene(
    id="mapa-crm", min_dur=5.6,
    vars={"cutsAt": cuts_at("mapa-crm"), "addAt": round(cut_clip("mapa-crm", ADD_CLICK), 2),
          "economiaAt": round(cut_clip("mapa-crm", CLIENT_PAGE) + ECONOMIA_PAN_AT, 2)},
    narration="Achou uma? Um clique, e ela entra no seu CRM, com a economia de INSS estimada.",
    sfx=[("click", cut_clip("mapa-crm", ADD_CLICK)), ("ok", cut_clip("mapa-crm", ADD_CLICK) + 0.35),
         ("cash", cut_clip("mapa-crm", CLIENT_PAGE) + ECONOMIA_PAN_AT + PAN_SECONDS)],
)
scene(
    id="crm", min_dur=8.6, vars={"cutsAt": cuts_at("crm")},
    narration="No CRM, cada cliente anda da prospecção ao fechamento. Você vê quem está atrasado, "
              "e os cards andam sozinhos quando o orçamento sai.",
    sfx=[("thud", cut_clip("crm", CARD_DROP)), ("click", cut_clip("crm", LATE_CLICK)),
         ("click", cut_clip("crm", CLIENT_CLICK)), ("swoosh", -0.3)],
)
flash(WHITE, 0.066)
scene(
    id="plugins", effect="punch", min_dur=7.0, vars=scene_vars(PLUGINS),
    narration="E agora a Legaliza Obra funciona no Claude e no Codex. É só pedir numa conversa.",
    sfx=[*[("tick", Beat(at, 0.1)) for at in PLUGINS["windowsAt"]], ("type", Beat(PLUGINS["typeAt"], 0.1)),
         ("ding", Beat(PLUGINS["replyAt"], 0.1))],
)
scene(
    id="cta", effect="slowpunch", min_dur=4.6, blend=0.5, vars=scene_vars(CTA),
    narration="[excited] Já disponível na Legaliza Obra.",
    sfx=[("swoosh", 0.0), *[("tick", Beat(at, 0.1)) for at in CTA["chipsAt"]], ("ding2", Beat(0.7, 0.15))],
)


def main():
    app_clips.ensure([DARF_CLIP, MAPA_CLIP, CRM_CLIP], width=TALL_CLIP_WIDTH)
    for scene_id, (clip_name, segments) in CUTS.items():
        app_clips.cut(clip_name, segments, f"{scene_id}-cut")
    voiceover = VOICEOVER if os.environ.get("ELEVENLABS_API_KEY") else None
    build(sb, name="novidades", hyperframes=SCENES, theme_files=HF_THEME, poster_scene="darf-paga",
          voiceover=voiceover, size=VERTICAL)


if __name__ == "__main__":
    main()

#!/usr/bin/env python3
"""Storyboard for the "Novidades" YouTube cut. Shots, motion language and facts: videos/marketing/novidades-youtube-storyboard.md.

Render:
  ELEVENLABS_API_KEY=... python build.py marketing/novidades-youtube           # ElevenLabs voiceover (cached take)
  ELEVENLABS_API_KEY=... PREP=1 python build.py marketing/novidades-youtube    # word times + the studio command
"""
import os
from pathlib import Path

from engine import WIDE, Cue, Storyboard, build
from themes.legalizaobra import RM_THEME

SCENES = Path(__file__).resolve().parent / "novidades-youtube-remotion"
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
    id="intro", effect="punch", min_dur=7.0, blend=0.45, transition="zoom",
    narration="Hoje a Legaliza Obra ganha quatro novidades: a guia DARF conferida, o mapa de obras, o CRM, "
              "e o assistente no Claude e no Codex.",
    sfx=[("impact", Cue("quatro", -0.05)), ("ok", Cue("guia", -0.05)), ("ok", Cue("mapa", -0.05)), ("ok", Cue("CRM", -0.05)),
         ("ok", Cue("Claude", -0.05)), ("swoosh", -0.3)],
)
scene(
    id="darf-home", min_dur=6.0, blend=0.5, transition="push",
    narration="Logo no início, o painel mostra o que precisa de você. A guia de junho da Residência Andrade "
              "está sem pagamento.",
    sfx=[("tick", Cue("painel", 0.1)), ("ok", Cue("Residência")), ("click", Cue("pagamento", 0.25))],
)
scene(
    id="darf-paga", min_dur=5.0,
    narration="A Legaliza Obra consulta a Receita e marca cada guia paga, com a data do pagamento.",
    sfx=[("riser", Cue("Receita", -0.1)), ("impact", Cue("marca", -0.05)), ("ok", Cue("cada")), ("ok", Cue("guia")),
         ("ok", Cue("paga")), ("tick", Cue("data", -0.1))],
)
scene(
    id="darf-nova", min_dur=7.6,
    narration="A guia venceu? Um clique gera a nova guia, com multa e juros, e você manda ao cliente por e-mail.",
    sfx=[("thud", Cue("venceu", -0.05)), ("uhoh", Cue("venceu", 0.15)), ("click", Cue("clique", -0.05)), ("whoosh", Cue("gera")),
         ("tick", Cue("multa", -0.05)), ("tick", Cue("juros", -0.05)), ("click", Cue("juros", 0.35)), ("success", Cue("juros", 0.45)),
         ("ok", Cue("manda")), ("click", Cue("e-mail", -0.05)), ("swoosh", -0.3)],
)
scene(
    id="mapa-filtros", effect="punch", min_dur=6.1, blend=0.35, transition="whip",
    narration="[excited] Agora, os clientes novos. O mapa de obras traz as obras registradas no CNO da Receita. "
              "Você filtra por estado, cidade e bairro.",
    sfx=[("ok", Cue("mapa")), ("tick", Cue("CNO")), ("click", Cue("estado", -0.05)), ("click", Cue("cidade", -0.05)),
         ("click", Cue("bairro", -0.05))],
)
scene(
    id="mapa-pins", min_dur=7.2,
    narration="No mapa, você vê onde estão as obras novas. Clique numa delas, e veja o endereço, a área "
              "e a data do registro.",
    sfx=[*[("tick", Cue("obras", -0.2 + 0.16 * i)) for i in range(5)], ("click", Cue("numa", -0.1)), ("ok", Cue("delas")),
         ("tick", Cue("endereço", -0.05)), ("tick", Cue("área", -0.05)), ("tick", Cue("data", -0.05))],
)
scene(
    id="mapa-crm", min_dur=6.6,
    narration="Gostou? Um clique, e ela entra no seu CRM, já com a economia de INSS estimada.",
    sfx=[("click", Cue("clique", -0.05)), ("whoosh", Cue("entra")), ("thud", Cue("CRM")), ("cash", Cue("economia", 0.9)),
         ("tick", Cue("estimada", -0.1)), ("swoosh", -0.3)],
)
scene(
    id="crm-board", effect="punch", min_dur=6.4, blend=0.5, transition="push",
    narration="No CRM, cada cliente anda da prospecção ao fechamento. Arraste o card quando a conversa avança.",
    sfx=[("ok", Cue("CRM", -0.05)), ("swoosh", Cue("anda")), ("ok", Cue("fechamento")), ("click", Cue("Arraste", 0.3)),
         ("thud", Cue("conversa"))],
)
scene(
    id="crm-auto", min_dur=7.0,
    narration="E muitos cards andam sozinhos. Criou o orçamento? O card vai para Orçamento enviado. "
              "Contrato assinado? Vai para Fechado.",
    sfx=[("impact", Cue("Criou", -0.05)), ("success", Cue("Orçamento", -0.05, nth=1)), ("impact", Cue("Contrato", -0.05)),
         ("success", Cue("Fechado", -0.05))],
)
scene(
    id="crm-cliente", min_dur=7.6,
    narration="Com um clique, você vê quem está atrasado. E na ficha do cliente, você chama no WhatsApp, "
              "ou gera o orçamento.",
    sfx=[("click", Cue("clique", -0.05)), ("uhoh", Cue("atrasado")), ("whoosh", Cue("ficha", -0.1)),
         ("click", Cue("WhatsApp", -0.05)), ("click", Cue("gera", -0.05)), ("swoosh", -0.3)],
)
scene(
    id="plugins", effect="punch", min_dur=8.0, blend=0.45, transition="zoom",
    narration="E agora a Legaliza Obra funciona no Claude e no Codex. Você pergunta numa conversa, "
              "e o assistente responde com os dados das suas obras.",
    sfx=[("ok", Cue("Legaliza")), ("tick", Cue("Claude", -0.05)), ("tick", Cue("Codex", -0.05)), ("type", Cue("Você", -0.1)),
         ("ding", Cue("responde"))],
)
scene(
    id="plugins-controle", min_dur=8.0, blend=0.5, transition="push",
    narration="Para conectar, abra Configurações, Assistentes de IA, e siga o passo a passo. E o assistente "
              "sempre pede sua confirmação antes de enviar algo ao eSocial.",
    sfx=[("ok", Cue("Configurações", -0.05)), ("ok", Cue("Assistentes", -0.05)), ("ok", Cue("siga", -0.05)),
         ("tick", Cue("assistente")), ("click", Cue("confirmação")), ("success", Cue("antes")), ("swoosh", -0.3)],
)
scene(
    id="resumo", effect="slowpunch", min_dur=5.0, blend=0.45, transition="zoom",
    narration="Guia conferida, obras novas no mapa, clientes no CRM, e tudo isso numa conversa.",
    sfx=[("ok", Cue("Guia", -0.05)), ("ok", Cue("obras", -0.05)), ("ok", Cue("clientes", -0.05)), ("ok", Cue("tudo", -0.05))],
)
scene(
    id="cta", effect="slowpunch", min_dur=5.0, blend=0.5,
    narration="[excited] Já disponível na Legaliza Obra. Acesse legalizaobra ponto com.",
    sfx=[("swoosh", 0.0), ("impact", Cue("legalizaobra", -0.05)), ("ding2", Cue("legalizaobra", 0.05))],
)


def main():
    voiceover = VOICEOVER if os.environ.get("ELEVENLABS_API_KEY") else None
    build(sb, name="novidades-youtube", remotion=SCENES, theme_files=RM_THEME, poster_scene="resumo",
          voiceover=voiceover, size=WIDE)


if __name__ == "__main__":
    main()

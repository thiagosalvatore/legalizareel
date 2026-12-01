#!/usr/bin/env python3
"""Storyboard for the "Novidades de dezembro" YouTube cut. Shots, motion language and facts: videos/marketing/novidades-dezembro-youtube-storyboard.md.

Render:
  ELEVENLABS_API_KEY=... python build.py marketing/novidades-dezembro-youtube           # ElevenLabs voiceover (cached take)
  ELEVENLABS_API_KEY=... PREP=1 python build.py marketing/novidades-dezembro-youtube    # word times + the studio command
"""
import os
from pathlib import Path

from engine import WIDE, Cue, Storyboard, build
from themes.legalizaobra import RM_THEME

SCENES = Path(__file__).resolve().parent / "novidades-dezembro-youtube-remotion"
VOICEOVER = {"voice": "nPczCjzI2devNBz1zQrb", "model": "eleven_v3", "settings": {"stability": 0.5, "speed": 1.08}}
DECAYED_MONTHS = 6
OBRAS = 3

sb = Storyboard()
scene = sb.scene

scene(
    id="hook", effect="slowpunch", min_dur=4.2,
    narration="[excited] Essa obra de 2020 ia pagar quarenta mil de INSS. Agora, paga a metade.",
    sfx=[("tick", Cue("2020", -0.05)), ("cash", Cue("quarenta")), ("scratch", Cue("Agora", 0.1)),
         ("impact", Cue("metade", -0.05))],
)
scene(
    id="intro", effect="punch", min_dur=7.0, blend=0.45, transition="zoom",
    narration="Hoje a Legaliza Obra ganha quatro novidades: a decadência, o seu próprio simulador, as guias em lote, "
              "e o que precisa de você.",
    sfx=[("impact", Cue("quatro", -0.05)), ("ok", Cue("decadência", -0.05)), ("ok", Cue("simulador", -0.05)),
         ("ok", Cue("guias", -0.05)), ("ok", Cue("precisa", -0.05)), ("swoosh", -0.3)],
)
scene(
    id="decadencia-regra", min_dur=8.0, blend=0.5, transition="push",
    narration="Primeiro, a decadência. Pela lei, depois de cinco anos, a Receita não pode mais cobrar o INSS de um mês "
              "que ninguém pagou. Hoje, os meses até novembro de 2020 já decaíram.",
    sfx=[("ok", Cue("decadência", -0.05)), ("tick", Cue("cinco", -0.05)), ("tick", Cue("cobrar", -0.05)),
         *[("tick", Cue("decaíram", -0.3 + 0.08 * i)) for i in range(DECAYED_MONTHS)], ("thud", Cue("novembro", -0.05)),
         ("tick", Cue("2020", -0.05))],
)
scene(
    id="decadencia-resultado", min_dur=9.0,
    narration="Marque Aplicar decadência na simulação. Nessa obra, seis meses saem do cálculo, e o INSS cai de quarenta mil "
              "para vinte mil. Mas guarde os documentos da época: a Receita pode pedir.",
    sfx=[("click", Cue("Aplicar", -0.05)), ("ok", Cue("seis", -0.05)), ("scratch", Cue("cai", -0.05)),
         ("impact", Cue("vinte", -0.05)), ("tick", Cue("documentos", -0.05))],
)
scene(
    id="decadencia-obra", min_dur=6.5,
    narration="A mesma caixa está no cadastro da obra. A obra mostra decadência aplicada, e os meses decaídos não geram guia.",
    sfx=[("click", Cue("caixa", -0.05)), ("ok", Cue("aplicada", -0.05)), ("scratch", Cue("geram", -0.05)), ("swoosh", -0.3)],
)
scene(
    id="simulador-ativar", effect="punch", min_dur=9.0, blend=0.35, transition="whip",
    narration="[excited] Agora, o seu simulador. Em Configurações, Simulador, escolha o endereço e clique em Ativar simulador. "
              "Copie o link para a bio do Instagram, ou cole o código no seu site.",
    sfx=[("ok", Cue("Configurações", -0.05)), ("click", Cue("Simulador", -0.05, nth=1)), ("type", Cue("endereço", -0.3)), ("click", Cue("Ativar", -0.05)),
         ("whoosh", Cue("Ativar", 0.25)), ("click", Cue("Copie", -0.05)), ("whoosh", Cue("ou", -0.1))],
)
scene(
    id="simulador-cores", min_dur=8.0,
    narration="Em Aparência, cole a cor da sua marca. A prévia muda na hora. Salve, e o simulador e os seus orçamentos "
              "ficam com as suas cores.",
    sfx=[("click", Cue("Aparência", -0.05)), ("type", Cue("cole", -0.05)), ("riser", Cue("muda", -0.35)), ("impact", Cue("muda", 0.05)),
         ("click", Cue("Salve", -0.05)), ("success", Cue("Salve", 0.2)), ("swoosh", -0.3)],
)
scene(
    id="simulador-cliente", min_dur=7.0, blend=0.5, transition="push",
    narration="O seu cliente informa a obra, depois o nome e o WhatsApp, e só então vê a economia.",
    sfx=[("tick", Cue("obra", -0.05)), ("click", Cue("depois", -0.1)), ("type", Cue("nome", -0.1)),
         ("click", Cue("só", -0.1)), ("cash", Cue("economia", 0.3))],
)
scene(
    id="simulador-crm", min_dur=7.5,
    narration="O pedido chega por e-mail e entra no seu CRM, em Prospecção, com a origem e a economia que o cliente viu.",
    sfx=[("ding", Cue("e-mail", -0.05)), ("whoosh", Cue("entra", -0.1)), ("thud", Cue("Prospecção", -0.05)),
         ("tick", Cue("origem", -0.05)), ("cash", Cue("economia", -0.05)), ("swoosh", -0.3)],
)
scene(
    id="guias-obra", effect="punch", min_dur=11.0, blend=0.5, transition="push",
    narration="Agora, as guias. Na obra, clique em Gerar todas as guias pendentes. Confirme, e a Legaliza Obra gera uma por uma, "
              "do mês mais antigo ao mais novo. Você pode sair da página enquanto isso.",
    sfx=[("click", Cue("Gerar", -0.05)), ("whoosh", Cue("Gerar", 0.35)), ("click", Cue("Confirme", 0.1)),
         ("ok", Cue("antigo", -0.05)), ("ok", Cue("novo", -0.05)), ("success", Cue("novo", 0.1))],
)
scene(
    id="guias-mes", min_dur=10.0,
    narration="Na lista de obras, o card Guias do mês gera as guias de todas as obras de uma vez. Se o mês já venceu, "
              "o aviso lembra: elas saem com multa e juros.",
    sfx=[("click", Cue("todas", -0.05)), *[("ok", Cue("vez", -0.4 + 0.22 * i)) for i in range(OBRAS)],
         ("click", Cue("Se", -0.05)), ("click", Cue("venceu", -0.05)), ("whoosh", Cue("aviso", -0.1)), ("tick", Cue("multa", -0.05)), ("tick", Cue("juros", -0.05)),
         ("swoosh", -0.3)],
)
scene(
    id="precisa", effect="punch", min_dur=11.0, blend=0.45, transition="zoom",
    narration="E logo no início, Precisa de você mostra as guias atrasadas, sem pagamento, ou não consultadas. Na obra, "
              "o bloco Guias leva direto ao mês. Quando está tudo certo, aparece: tudo em dia.",
    sfx=[("ok", Cue("Precisa", -0.05)), ("uhoh", Cue("atrasadas", -0.05)), ("tick", Cue("sem", -0.05)), ("tick", Cue("consultadas", -0.05)),
         ("whoosh", Cue("obra", -0.1)), ("click", Cue("direto", -0.05)), ("success", Cue("tudo", -0.05, nth=1))],
)
scene(
    id="resumo", effect="slowpunch", min_dur=5.0, blend=0.45, transition="zoom",
    narration="Decadência, o seu simulador, guias em lote, e o que precisa de você.",
    sfx=[("ok", Cue("Decadência", -0.05)), ("ok", Cue("simulador", -0.05)), ("ok", Cue("guias", -0.05)), ("ok", Cue("precisa", -0.05))],
)
scene(
    id="cta", effect="slowpunch", min_dur=5.0, blend=0.5,
    narration="[excited] Já disponível na Legaliza Obra. Acesse legalizaobra ponto com.",
    sfx=[("swoosh", 0.0), ("impact", Cue("legalizaobra", -0.05)), ("ding2", Cue("legalizaobra", 0.05))],
)


def main():
    voiceover = VOICEOVER if os.environ.get("ELEVENLABS_API_KEY") else None
    build(sb, name="novidades-dezembro-youtube", remotion=SCENES, theme_files=RM_THEME, poster_scene="simulador-cores",
          voiceover=voiceover, size=WIDE)


if __name__ == "__main__":
    main()

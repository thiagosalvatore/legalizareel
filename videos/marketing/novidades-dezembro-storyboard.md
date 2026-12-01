# Novidades de dezembro reel: storyboard

Storyboard: `novidades-dezembro.py`. Scenes: `novidades-dezembro-remotion/` (Remotion). The narration is one ElevenLabs take (Brian, the same voice settings as `novidades`).

**Audience:** builders and accountants who use Legaliza Obra, and followers on Instagram.
**One message:** four more things Legaliza Obra does since the last video. Decadência cuts the INSS of old obras, each professional gets a simulador with their own brand that fills the CRM, guias are generated in bulk, and the home shows what needs you.

## Running order

50 s, vertical. Times are from `PREP=1` on the cached take.

| # | id | start | narration | on screen | in |
| --- | --- | --- | --- | --- | --- |
| 1 | hook | 0:00 | Essa obra de 2020 ia pagar quarenta mil de INSS. Agora, paga a metade. | Deep stage. "Essa obra de 2020" stamps. "INSS nessa obra" counts up to R$ 40.570,68 and lands on "quarenta". On "Agora" it is struck, and on "metade" R$ 20.285,34 slams in under it. | cut |
| 2 | decadencia | 0:06 | É a decadência: os meses com mais de cinco anos saem do cálculo. É só marcar, na simulação ou na obra. | The 12 months of the obra, Jun/20 to Mai/21. On "cinco anos" the first 6 turn amber, and on "saem" they are struck and drop one by one. Then the form: the pointer ticks "Aplicar decadência" on "marcar", and the app's note "6 meses com mais de 5 anos saíram do cálculo" lands. "Na simulação" and "Na obra" pop on their words. | zoom |
| 3 | simulador | 0:14 | E agora você tem um simulador de INSS com o seu nome, o seu link e as suas cores. | The public simulador page of Construtora Horizonte. "seu nome", "seu link" and "suas cores" pop as tags while the company name and the URL are marked. On "suas" the "Cor principal C2410C" field lands, and on "cores" the page turns orange in a wave from it. | whip |
| 4 | simulador-lead | 0:21 | Seu cliente simula no seu site, deixa o WhatsApp, e cai direto no seu CRM. | The page inside the company's own site. Rafael Oliveira types his name and WhatsApp, the pointer clicks "Ver o resultado", and his card flies into Prospecção with "Origem: simulador". | cut |
| 5 | guias-obra | 0:27 | Fim de mês? Gere todas as guias pendentes de uma obra, em um clique. | Residência Andrade's guias. Agosto and Setembro 2026 are "A gerar". On "clique" the pointer presses "Gerar todas as guias pendentes (2)", the panel counts "Gerando as guias: 1 de 2 · enviando Setembro 2026", and each month turns "Guia gerada". | push |
| 6 | guias-mes | 0:34 | Ou as guias do mês de todas as suas obras, de uma vez. | The "Guias do mês" card, Novembro 2026. On "obras" the pointer presses "Gerar as guias (3)", the three obras check off one after another, and "3 guias geradas" lands. | cut |
| 7 | precisa | 0:39 | E a Legaliza Obra mostra o que precisa de você: guias atrasadas, guia sem pagamento. | The home page's "Precisa de você" card with four rows. "2 guias atrasadas" and "guia de Junho 2026 sem pagamento" are ringed and marked on their words, and the other rows step back. | zoom |
| 8 | cta | 0:45 | Já disponível na Legaliza Obra. | The logo card. "Já disponível" stamps, the four features tick in, and the "legalizaobra.com" sticker lands with confetti. | fade |

## Motion language

- **Draw the app.** Every product moment is a drawn mock with the app's real strings. Cards are white with a deep-teal outline and a hard offset shadow.
- **Type and marks on the words.** Headlines stamp on the words the voice says. Strikes, highlights, checks and the colour wave land on their words.
- **Real cuts.** Zoom into decadência, whip to the simulador, push onto the guias, zoom into the home. No flashes.
- **Palette.** Deep teal for the hook, surface and white for the product. Amber only for the decayed months, the guias "A gerar" and the attention rows. The orange `#c2410c` appears only inside the simulador page and its colour field, because the company colour is the feature itself.

## Facts

From the mock showcase data (`obra-certa-frontend/mock-backend/fixtures.ts`, `mock-backend/README.md`) and the merged PRs:

- Decadência (frontend #191, #192; backend #153): an obra in SP, 120 m², June 2020 to May 2021, has 12 months. On 01/12/2026 the months up to November 2020 have decayed, so 6 leave the calculation. Without the option the INSS is R$ 40.570,68; with it, R$ 20.285,34 (the `/calculadora` in the mock). The checkbox reads "Aplicar decadência" and comes unticked. The help text says "Os meses até Novembro 2020 têm mais de 5 anos e saem do cálculo". The result says "6 meses com mais de 5 anos saíram do cálculo". The option is in the simulação and in the obra form. The reel says "nessa obra" and makes no claim for other obras.
- Simulador (frontend #176–#179; backend #144–#146): Construtora Horizonte's page is `/cliente/simulador/construtora-horizonte`, and `?embed=1` is the iframe for the professional's site. The client gives name and WhatsApp before seeing the result ("Falta só o seu contato", "Ver o resultado"). The lead enters the CRM in Prospecção. Rafael Oliveira's card shows "Origem: simulador"; his obra is SP, 120 m².
- Cores (frontend #194, #195; backend #155): Configurações → Aparência, "Cor principal". The showcase account's colour is `#c2410c`. It needs a paid plan, so the reel does not say "grátis".
- Guias em lote (frontend #181, #182; backend #148, #149): "Gerar todas as guias pendentes (N)" on the obra, with the panel "Gerando as guias: x de y · enviando <mês>". In the mock, Residência Andrade has 2 pending months, Agosto and Setembro 2026. The mock fails Setembro on purpose to show the error state; the reel shows the success case. Each month takes some minutes in the app; the reel compresses that. "Guias do mês" and "Gerar as guias (N)" on the obras list. In the mock only Residência Andrade is in the eSocial, so the three obras in scene 6 (Residência Andrade, Sobrado Ferreira, Galpão Vila Verde) and the count are illustrative.
- Precisa de você (frontend #187, #188; backend #142): the home lists for Residência Andrade "2 guias atrasadas", "guia de Junho 2026 sem pagamento" and "pagamento da guia de Julho 2026 não consultado", then Sobrado Ferreira, "ainda não enviada ao eSocial".

## Left out on purpose

- "Até 73%" and prices: not the subject of this reel.
- The Sero and the CND note when every month decays: Legaliza Obra does not get the CND.
- How to turn on the simulador and pick the colours, the confirmation dialogs, and the obra page's "Guias" block: the YouTube cut has room for them.

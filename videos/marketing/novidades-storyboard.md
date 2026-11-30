# Novidades reel: storyboard

Storyboard: `novidades.py`. Scenes: `novidades-remotion/` (Remotion). The narration is one ElevenLabs take (Brian), the same take as v1, so a re-render costs no credits.

**Audience:** builders and accountants who use Legaliza Obra, and followers on Instagram.
**One message:** Legaliza Obra now does four more jobs for you. It confirms the client paid the guia, finds new obras, keeps every client in a CRM, and works inside Claude and Codex.

## Running order

52 s, vertical. Times are from `PREP=1` on the cached take.

| # | id | start | narration | on screen | in |
| --- | --- | --- | --- | --- | --- |
| 1 | hook | 0:00 | Seu cliente pagou a guia DARF? Agora você não precisa mais perguntar. | Deep stage. The question stamps in word by word. A chat nags the client ("Já pagou a guia?", "E aí?", "Pagou??"), each bubble marked "Visto". On "não precisa mais" the bubbles are struck and tossed off, and on "perguntar" a "Paga em 20/05/2026" sticker slams in. | cut |
| 2 | darf-paga | 0:05 | A Legaliza Obra consulta a Receita e marca cada guia paga. | The April guide card. On "Receita" a scan runs down it. On "marca" the "Paga em" sticker slams onto its corner. On "cada guia" the other months slide in under it and get their checks. | zoom |
| 3 | darf-nova | 0:09 | Venceu sem pagamento? Você vê na hora, e gera a nova guia, com multa e juros, em um clique. | The months again. June slams in amber and shakes, "Pagamento não encontrado" is marked. The pointer clicks "Gerar nova guia", the app's sheet swings in, "multa" and "juros" are marked in its text, and on "clique" the pointer confirms: "Nova guia gerada". | cut |
| 4 | mapa | 0:16 | Procurando clientes? O mapa de obras mostra as obras novas registradas na Receita, na sua cidade. | The question, then a drawn map in the app's own style. On "obras novas" the pins drop one after another. A "Dados abertos do CNO" tag. On "sua cidade" the camera dives into a neighbourhood. | whip |
| 5 | mapa-crm | 0:23 | Achou uma? Um clique, e ela entra no seu CRM, com a economia de INSS estimada. | A pin opens its card (Jose Carlos Mendes, 210 m², Castelo · Campinas). The pointer clicks "Adicionar ao CRM", the card flies down into the Prospecção column, and the saving counts up to "≈ R$ 29.653". | cut |
| 6 | crm | 0:30 | No CRM, cada cliente anda da prospecção ao fechamento. Você vê quem está atrasado, e os cards andam sozinhos quando o orçamento sai. | One wide board the camera travels along. Jose's card rides from Prospecção to Fechado. Back at Em contato, Paulo's "Atrasado · 27/11" shakes. An "Orçamento criado" stamp lands, and Juliana's card hops to Orçamento enviado by itself. | push |
| 7 | plugins | 0:40 | E agora a Legaliza Obra funciona no Claude e no Codex. É só pedir numa conversa. | Brand stage. "No Claude e no Codex" stamps in. In the chat the question types, and the answer lists the two obras that need you. | zoom |
| 8 | cta | 0:47 | Já disponível na Legaliza Obra. | The logo card. "Já disponível" stamps, the four features tick in, and the "legalizaobra.com" sticker lands with confetti. | fade |

## Motion language

- **Draw the app.** Every product moment is a drawn mock with the app's real strings, not a screen recording. Cards are white with a deep-teal outline and a hard offset shadow.
- **Type on the words.** Headlines stamp in on the words the voice says. Marks (highlight, strike, check) land on their words.
- **One canvas where the story moves.** The CRM is one wide board the camera travels; the map dives into a neighbourhood.
- **Real cuts.** Zoom into the guide, whip to the map, push onto the board, zoom into the chat. No flashes.
- **Palette.** Deep and brand teal for the questions and the payoff, surface and white for the product. Amber only for the unpaid guide and "Atrasado". No red.

## Facts

All values are the mock showcase data (`obra-certa-frontend/mock-backend/fixtures.ts`):

- Residência Andrade: April guide R$ 5.906,40, "Paga em 20/05/2026". June has no payment ("Pagamento não encontrado"). The tooltip in the app says the Receita is checked again every week; the reel makes no frequency claim.
- "Gerar nova guia" opens a sheet: "A nova guia substitui a guia anterior. Ela sai com multa e juros". Success: "Nova guia gerada".
- Mapa de obras: obras from the CNO, the Receita's open data. Jose Carlos Mendes, Rua Presidente Juscelino, 930, Castelo · Campinas, 210 m². Added to the CRM, his "Economia estimada" is R$ 29.653,88.
- CRM columns: Prospecção, Em contato, Orçamento enviado, Negociação, Fechado. Paulo Henrique Santos is "Atrasado · 27/11". A created quote moves a card to Orçamento enviado by itself.
- The plugin works in Claude and in OpenAI's apps (ChatGPT and Codex). The answer lists Residência Andrade (guia de junho sem pagamento) and Sobrado Ferreira (ainda não enviada ao eSocial).

## Left out on purpose

- Prices and plans: the mapa and the CRM need a paid plan, so the reel says "Já disponível", not "grátis".
- How to connect the plugin: the YouTube cut has room for it.

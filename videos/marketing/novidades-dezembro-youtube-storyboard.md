# Novidades de dezembro YouTube cut: storyboard

Storyboard: `novidades-dezembro-youtube.py`. Scenes: `novidades-dezembro-youtube-remotion/` (Remotion, 1920×1080). The narration is one ElevenLabs take (Brian).

**Audience:** builders and accountants who want to see how each new feature works before they try it.
**One message:** the same four features as the reel (`novidades-dezembro-storyboard.md`), with one more beat each: where you find it, and what you do next.

The motion language is the reel's. The wide frame puts the app on one side and its result on the other. Settings scenes show the Configurações menu on the left.

## Running order

2:18. Times are from `PREP=1` on the cached take.

| # | id | start | on screen | in |
| --- | --- | --- | --- | --- |
| 1 | hook | 0:00 | "Essa obra de 2020" on the left. On the right, "INSS nessa obra" counts up to R$ 40.570,68, is struck on "Agora", and R$ 20.285,34 slams in on "metade". | cut |
| 2 | intro | 0:06 | The logo card, then "Quatro novidades" and four cards, each on its word. | zoom |
| 3 | decadencia-regra | 0:15 | "Após 5 anos", the CTN art. 173, I tag, and "a Receita não pode mais cobrar o INSS de um mês que ninguém pagou", marked on the words. On the right, "Hoje: 01/12/2026", the 12 months of the obra, a ring on Nov/20, and the 6 decayed months struck. | push |
| 4 | decadencia-resultado | 0:29 | The simulação form; the pointer ticks "Aplicar decadência". The result: R$ 40.570,68 struck, R$ 20.285,34, "6 meses com mais de 5 anos saíram do cálculo", "Parâmetros usados · Decadência: Aplicada". On "documentos" the app's warning is marked: the Receita can ask for documents from the time of the obra. | cut |
| 5 | decadencia-obra | 0:42 | The obra form with the same box ticked. The obra's parameters show "Decadência: Aplicada", and Outubro and Novembro 2020 are struck: no guia. Dezembro 2020 stays in the calculation. | cut |
| 6 | simulador-ativar | 0:50 | Configurações → Simulador. The address types in, the pointer clicks "Ativar simulador", the "Link do simulador" card with "Copiar" → "Copiado" and "Abrir", then the iframe code under "Simulador no seu site". | whip |
| 7 | simulador-cores | 1:03 | Configurações → Aparência. "C2410C" types into "Cor principal", the preview turns orange in a wave, the pointer clicks "Salvar", and the toast "Cores salvas. Seus clientes já veem as cores novas." lands. | cut |
| 8 | simulador-cliente | 1:12 | Three steps of the public page side by side: the obra, the contact (Rafael Oliveira, his WhatsApp, the consent), and the result, R$ 16.945,08 of estimated saving. | push |
| 9 | simulador-crm | 1:19 | The e-mail card; Rafael's card flies into Prospecção with "Origem: simulador"; his page says "Viu no simulador uma economia de R$ 16.945,08". | cut |
| 10 | guias-obra | 1:28 | Residência Andrade: "Gerar todas as guias pendentes (2)", the "Gerar 2 guias?" dialog with "2 delas já saem com multa e juros", "Sim, gerar 2 guias", then the progress panel. Agosto lands on "antigo", Setembro on "novo", and "Você pode sair desta página" is marked. | push |
| 11 | guias-mes | 1:41 | "Guias do mês", Novembro 2026: "Gerar as guias (3)" and the three obras check off. Then the month menu (the last six months), Outubro 2026, and the dialog: "Elas já saem com multa e juros." | cut |
| 12 | precisa | 1:53 | Home "Precisa de você": late, unpaid and not-checked guias are marked on their words. The obra's "Guias" block, "Ver guias", and the Agosto row ringed. Then "Tudo em dia — nenhuma obra precisa de você." | zoom |
| 13 | resumo | 2:07 | The four features again, each checked on its word. | zoom |
| 14 | cta | 2:13 | The logo card, "Já disponível", and the "legalizaobra.com" sticker with confetti. | fade |

## Facts

Everything in the reel's Facts, plus:

- Decadência rule (backend #153): a month that nobody paid decays 5 years after 1 January of the year after its due date (CTN art. 173, I). On 01/12/2026 the last decayed month is Novembro 2020. Decayed months get no payroll and no guia. The help text says the Receita can ask for documents from the time that prove when the obra was done.
- Simulador settings: Configurações → Simulador, "Um simulador com a sua marca", "Endereço da página", "Ativar simulador", "Link do simulador" with "Copiar" and "Abrir", "Simulador no seu site" with the iframe code (`?embed=1`, title "Simulador de INSS da obra", height 900).
- Aparência: "Cor principal" ("Botões, links e o bloco do valor total."), "Cor secundária" with "Automática (derivada da principal)", "Prévia" (Valor do orçamento R$ 48.500,00, INSS estimado R$ 12.300,00, "Pedir orçamento"), "Salvar", and the toast "Cores salvas. Seus clientes já veem as cores novas." The preview card in the video carries the page header and footer of the public page; the app's preview has the company logo instead.
- Public page: "Simule o INSS da sua obra", "Falta só o seu contato", "Ver o resultado", "Economia estimada com aferição indireta". Rafael Oliveira's simulation in the mock is SP, 120 m²: R$ 40.570,68 on traditional accounting, R$ 23.625,60 with aferição indireta, R$ 16.945,08 of saving.
- CRM: the lead page card "Origem: simulador" with "Obra em SP · 120 m²" and "Viu no simulador uma economia de R$ 16.945,08".
- Guias em lote: "Gerar 2 guias?", "Vamos enviar ao eSocial e gerar as guias de Agosto 2026 a Setembro 2026, do mês mais antigo para o mais recente.", "Sim, gerar 2 guias", "Cada mês leva alguns minutos. Você pode sair desta página: as guias continuam sendo geradas." The video skips the dialog before the Novembro run and compresses the minutes each guia takes.
- Guias do mês: a menu of the last six ended months; "3 obras com a guia a gerar."; "Gerar as guias de Outubro 2026?", "Vamos enviar ao eSocial e gerar a guia de 3 obras. As guias de um mesmo cliente saem uma depois da outra.", "Elas já saem com multa e juros." The three obras and their counts are illustrative, as in the reel.
- Obra "Guias" block: "As guias de Agosto 2026 e Setembro 2026 não foram geradas automaticamente. Gere agora; elas saem com multa e juros.", "Ver guias" scrolls to the month. Empty home: "Tudo em dia — nenhuma obra precisa de você."

# A Jornada de 22/12

Convite em página única, mobile-first. HTML, CSS e JavaScript puros: sem build e sem instalação. Para ver localmente, abra o `index.html` no navegador.

## Publicação

No ar em <https://joaoluzdesign.github.io/convite/>, pelo GitHub Pages (*Settings → Pages*: branch `main`, pasta `/ (root)`). Cada envio para a `main` atualiza a página em um ou dois minutos.

Se mudar de conta ou de repositório, troque o endereço completo em `og:image`, no `index.html` e no `confirmado.html`. O WhatsApp precisa dele para mostrar a prévia e a guarda em cache: se ela sair errada, corrija e teste com `?v=2` no fim do link.

## Confirmar antes do dia

**22/12 cai na semana do Natal e os horários podem mudar.** Confira cada perfil na véspera. Situação em 18/12/2026:

- [ ] **Mirá Padaria** ([@mira.spp](https://www.instagram.com/mira.spp/)): normalmente fecha às terças, mas o [calendário de fim de ano](https://www.instagram.com/mira.spp/p/DgkUEtcoATD/) marca 22/12 como abertura extra, **das 9h às 16h**. É a parada mais apertada do roteiro.
- [ ] **Sebo Desculpe a Poeira** ([@desculpeapoeira](https://www.instagram.com/desculpeapoeira/)): a bio informa terça a sexta, das 12h às 20h. Nenhum aviso de Natal encontrado.
- [ ] **Studios Coffee** ([@studioscoffee](https://www.instagram.com/studioscoffee/)): a bio informa segunda a sexta, das 10h às 18h. Nenhum aviso de Natal encontrado.
- [ ] **Holy Burger** ([@holyburgersp](https://www.instagram.com/holyburgersp/)): terça, das 11h às 16h e das 18h à 0h. O [aviso de fim de ano](https://www.instagram.com/holyburgersp/p/DhEN9SHBYqa/) não inclui 22/12 entre os dias fechados.
- [ ] **Metrô**: confira a operação das linhas 3-Vermelha e 4-Amarela.

## Editar

- **Textos, horários, links e fotos:** `assets/js/data.js`. O horário de cada parada aparece em dois pontos: `mapa` e `lugares`. O roteiro do Google Agenda é montado a partir do `mapa`. Cada texto de card tem limite de 324 caracteres.
- **Trocar uma foto:** substitua o `.webp` e o `.jpg` de mesmo nome em `assets/img/<lugar>/`, em 4:5 (ideal: 1080 × 1350). Se uma foto falhar, aparece um bloco roxo com o nome do lugar.
- **Cores, sombras e fontes:** variáveis no topo de `assets/css/style.css`. As cores de cada fase ficam nas classes `.tema-*`.
- **Logo e favicon:** `assets/img/logo.*`, `favicon.png` e `apple-touch-icon.png`. A capivara recortada, com fundo transparente, está em `assets/img/capivara.webp`.

As respostas do convite levam ao `confirmado.html`, a página de depois do encontro. As fotos do carrossel ficam em `assets/img/dia/` (`.webp` e `.jpg`, em 9:16) e a ordem delas, no próprio `confirmado.html`. A versão antiga, com a contagem regressiva, está no histórico do Git (commit `755c9fd`).

## Créditos das fotos

Todas foram recortadas e comprimidas.

**Estação Brás, via Wikimedia Commons**

- `bras/1`: [Estação Brás](https://commons.wikimedia.org/wiki/File:Esta%C3%A7%C3%A3o_Br%C3%A1s._(43914130222).jpg), Governo do Estado de São Paulo, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- `bras/2`: [Estação Brás da CPTM 04](https://commons.wikimedia.org/wiki/File:Esta%C3%A7%C3%A3o_Br%C3%A1s_da_CPTM_04.jpg), Dornicke, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- `bras/3`: [Espaço Cultural CPTM, Obra de Arte Coletividade 1](https://commons.wikimedia.org/wiki/File:Espa%C3%A7o_Cultural_CPTM_na_esta%C3%A7%C3%A3o_Br%C3%A1s_-_Obra_de_Arte_Coletividade_1.jpg), Pedro Santi, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)

**Demais lugares:** as fotos pertencem aos estabelecimentos e aos seus fotógrafos, e não têm licença livre. Uso pessoal, neste convite.

- `sebo/*` e `hero-1`: @desculpeapoeira
- `mira/*`: @mira.spp
- `studios/1` a `3` e `hero-2`: @youridstore; `studios/4`: @studioscoffee
- `holy/*` e `hero-3`: pasta de imprensa da Holy Burger, com link em [holyburger.com.br](https://www.holyburger.com.br/)
- `og-image`: montagem com as fotos `hero-1` a `hero-3`
- Capivara do logo: imagem fornecida pelo autor do convite

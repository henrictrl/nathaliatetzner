# Site da Nathalia Tetzner

HTML, CSS e JavaScript puros, sem build. Abra `index.html` no navegador.

## Estrutura
- `index.html`: página inicial (hero, trabalhos, imprensa, Ciclo MEI, sobre, contato)
- `ciclo-mei/`: os 4 textos completos do Ciclo MEI
- `assets/css/style.css`: visual. As cores do degradê ficam no topo, em `:root`
- `assets/js/data.js`: todo o conteúdo das listas (trabalhos, imprensa, Ciclo MEI)
- `assets/js/main.js`: filtros, busca, "Mostrar mais" e menu do celular
- `assets/img/`: imagens baixadas do site atual dela (`veiculos/` tem os ícones dos veículos)
- `assets/docs/`: currículo em PDF

## Adicionar um trabalho
Em `assets/js/data.js`, copie uma linha de `TRABALHOS`, troque título (`t`), veículo (`v`), data (`d`), editoria (`ed`), formato (`tipo`), descrição (`desc`), link (`u`) e imagem (`img`). Coloque a imagem em `assets/img/`. `destaque: true` leva o trabalho para os cards do topo.

## Publicar no GitHub Pages
1. Crie um repositório e envie o conteúdo desta pasta.
2. Settings › Pages › Branch `main`, pasta `/ (root)`.
3. Para usar o domínio nathaliatetzner.com, aponte o DNS para o GitHub Pages e preencha o campo Custom domain.

## Pendências
- Link do Canal do Ciclo MEI no WhatsApp (os textos citam o canal, mas o site atual não traz o link).
- Versão em inglês (o site atual tem seletor EN; ainda não traduzido).

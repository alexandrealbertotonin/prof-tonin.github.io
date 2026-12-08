# Site do Prof. Alexandre A. Tonin

Site estático (HTML + CSS + JavaScript, sem banco de dados) com as disciplinas, os materiais de aula e o podcast *Vale nota Professor?*.

## Estrutura

```
index.html        → página inicial (apresentação, sobre, contato)
conteudo.js       → ★ DISCIPLINAS E MATERIAIS: o único arquivo que você edita no dia a dia
materiais/        → PDFs das aulas
img/              → logotipos
css/estilo.css    → visual do site (cores, fontes)
js/site.js        → monta as páginas a partir de conteudo.js (não precisa mexer)
.nojekyll         → arquivo vazio exigido pelo GitHub Pages (não apague)
```

---

## Publicar no GitHub Pages (uma única vez)

1. Crie uma conta em **github.com**, se ainda não tiver.
2. Clique em **New repository** (botão verde "New").
   - Nome sugerido: `site` (ou `seu-usuario.github.io` para ter o endereço mais curto).
   - Marque **Public** e clique em **Create repository**.
3. Na página do repositório, clique em **uploading an existing file**.
4. Arraste **todo o conteúdo** desta pasta (não a pasta em si: os arquivos e as pastas `materiais`, `img`, `css`, `js`) e clique em **Commit changes**.
   - O arquivo `.nojekyll` fica oculto em alguns computadores. Se ele não aparecer, crie-o no GitHub: **Add file → Create new file**, nome `.nojekyll`, conteúdo vazio, **Commit**.
5. Vá em **Settings → Pages**. Em *Branch*, escolha **main** e **/ (root)** e clique em **Save**.
6. Em 1 ou 2 minutos o site estará no ar em
   `https://SEU-USUARIO.github.io/site/`. O endereço aparece no topo da página *Settings → Pages*.

---

## Atualizar o site

Todas as atualizações são feitas pelo navegador, no próprio GitHub, sem instalar nada.

### Adicionar um PDF novo

1. Renomeie o arquivo no computador **sem acentos e sem espaços**, por exemplo `nutricao-ovelha-gestante.pdf`.
2. No GitHub, abra a pasta **materiais** → **Add file → Upload files** → arraste o PDF → **Commit changes**.
3. Volte à página inicial do repositório, abra **conteudo.js** e clique no ícone de lápis (✏️ *Edit*).
4. Encontre a disciplina e o grupo certos e acrescente uma linha:
   ```
   Nutrição da ovelha gestante | materiais/nutricao-ovelha-gestante.pdf | PDF · 6 páginas
   ```
5. Clique em **Commit changes**. O site se atualiza em 1 ou 2 minutos.

### Adicionar um episódio do podcast ou um vídeo

Basta o passo 4, com o link no lugar do PDF:
```
Nutrição no pré-parto | https://open.spotify.com/episode/... | Podcast Vale nota Professor? · Spotify
```

### Trocar de semestre

Em `conteudo.js`, altere as linhas `ficha: Semestre | ...` e `ficha: Horário e local | ...` de cada disciplina.

### Criar um grupo ou uma seção

```
# Materiais de aula          ← quadro branco (seção)
## Sanidade                  ← grupo dentro da seção
```

### Criar uma disciplina nova

Copie um bloco inteiro que começa com `@ nome` em `conteudo.js`, cole no final (antes da última linha com o acento grave) e troque os textos. Ela aparece sozinha no menu e na página inicial.

O guia completo de todas as instruções está no **início do arquivo `conteudo.js`**.

### Alterar a página inicial (sobre, formação, contato)

Esses textos mudam pouco e ficam direto no `index.html`. Abra o arquivo no GitHub, clique no lápis, use Ctrl+F para achar o texto, altere-o e faça o *Commit*.

---

## Se algo der errado

- **A página inicial mostra uma caixa vermelha "Não foi possível ler o arquivo conteudo.js":** provavelmente um acento grave ( ` ) foi apagado ou digitado no meio do texto. Corrija isso em `conteudo.js`.
- **Desfazer uma alteração:** no GitHub, abra o arquivo, clique em **History**, escolha a versão anterior e copie o conteúdo de volta. Nada se perde.
- **Um PDF não abre:** confira se o nome escrito em `conteudo.js` é idêntico ao nome do arquivo na pasta `materiais`, incluindo maiúsculas e minúsculas.
- **Arquivos grandes:** o GitHub aceita até 100 MB por arquivo, mas, para os alunos no celular, prefira PDFs de até 5–10 MB. No PowerPoint, use *Arquivo → Exportar → PDF* com a opção "Tamanho mínimo".

## Testar no computador antes de publicar

Dê dois cliques em `index.html`: o site abre no navegador e funciona normalmente, inclusive depois de editar o `conteudo.js`.

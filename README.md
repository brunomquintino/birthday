# Um universo pequeno para ela

Site estático (HTML + CSS + JS puro, sem dependências, sem build).

## Estrutura
```
gerberas/
├── index.html        as duas telas
├── css/styles.css    visual, animações, responsivo
├── js/main.js        corações, gerberas em SVG, player, transição
└── assets/photo.jpg  a foto (proporção 3:4)
```

## Rodar localmente
O YouTube NÃO toca se você abrir o arquivo com duplo clique (file://). Use um servidor local:
```
cd gerberas
python3 -m http.server 8000     # ou: npx serve
```
Abra http://localhost:8000

## Trocar a foto
Substitua `assets/photo.jpg` por outra imagem com o mesmo nome. O ideal é proporção 3:4 (ex.: 900×1200) para não haver corte.

## Configurar a música
No topo de `js/main.js`:
```js
const SONG = { videoId: 'J36z7AnhvOM', start: 11 };
```
- `videoId`: gravação oficial (canal Rhino) de Frankie Valli.
- `start`: segundo em que o trecho "You'd be like heaven to touch..." começa.
  **Este valor é uma estimativa e não foi conferido de ouvido.**
  Teste rápido sem editar código: `http://localhost:8000/?start=14`, `?start=40`, etc.
  Quando achar o segundo certo, coloque-o em `start`.

## Publicar de graça
Netlify Drop (https://app.netlify.com/drop): arraste a pasta `gerberas`. Também funciona com GitHub Pages ou Cloudflare Pages. Precisa ser https.

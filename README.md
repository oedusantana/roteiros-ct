# Roteiros CT Guto Dulinski

Página online com os roteiros de vídeo do CT, separados por pilar (Antecipação, Aula grátis,
Diferencial) e com etiqueta de status (a gravar, gravado, editado, postado).

**Página:** https://oedusantana.github.io/roteiros-ct/

Não indexa no Google (`noindex`), mas quem tem o link abre sem login.

## Como mudar ou incluir roteiros

Tudo está em **um arquivo só: `roteiros.js`**. A página (`index.html`) não precisa ser mexida.

### Jeito 1: pedir pra Claude
Diga o que mudar ("troca o CTA do vídeo 4", "inclui roteiro novo: ...", "marca o 2 como gravado").
Ela edita o arquivo e publica.

### Jeito 2: direto no GitHub, pelo navegador ou celular
1. Abra `roteiros.js` neste repositório e clique no lápis (Edit).
2. Altere o texto entre aspas, ou cole um roteiro novo no fim da lista `roteiros`.
3. Clique em **Commit changes**. Em 1 a 2 minutos a página atualiza (recarregue o navegador).

### Modelo de roteiro novo

```js
{
  "id": 11,                       // número novo, não repetir
  "pilar": "p2",                  // p1 = Antecipação, p2 = Aula grátis, p3 = Diferencial
  "titulo": "Título do vídeo",
  "quem": "Guto solo",            // com "+" (ex.: "Guto + Edu") conta como "juntos"
  "duracao": "30–40s",
  "gatilho": "Reciprocidade",
  "status": "a gravar",           // a gravar | gravado | editado | postado
  "gancho": "Frase de abertura.",
  "blocos": [
    { "titulo": "Roteiro", "itens": ["Passo 1.", "Passo 2."] },
    { "titulo": "Fala sugerida", "texto": "Texto da fala." }
  ],
  "cta": "Fala: **\"Chamada final.\"**",
  "obs": "**Cuidado:** observação opcional."
}
```

Regras: aspas duplas nos textos, vírgula entre os itens, `**texto**` vira negrito.
Para criar um pilar novo, inclua em `pilares` (`{ "id": "p4", "nome": "Nome" }`) e use o id nos roteiros.
Atualize o campo `atualizado` (AAAA-MM-DD) para aparecer no rodapé.

## Arquivos

- `index.html`: a página (visual e filtros)
- `roteiros.js`: os roteiros (o único arquivo que se edita no dia a dia)

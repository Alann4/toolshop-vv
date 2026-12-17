# Avaliação de qualidade do Toolshop

Trabalho de Verificação e Validação de Software: https://practicesoftwaretesting.com

## Conteúdo

- `docs/`: documento com a análise, o plano, os casos, os defeitos e o parecer
- `postman/`: collection e environment
- `cypress/`: testes de interface
- `evidencias/`: capturas dos testes manuais, registro das chamadas à API e resultados da automação

## Pré-requisitos

Node.js 22 ou 24. Para usar a collection pela interface, o Postman.

```
npm install
```

## Testes de API no Postman

1. Em **Import**, selecione os dois arquivos da pasta `postman`.
2. Selecione o environment **Toolshop** no canto superior direito.
3. Abra o menu da collection, clique em **Run** e execute.

A pasta **1. Regressao** deve passar por completo. A pasta **2. Defeitos conhecidos** deve falhar enquanto os defeitos estiverem abertos, e depende de a pasta 1 ter sido executada antes.

Pela linha de comando:

```
npm run api:regressao
```

A conta usada no login é a de demonstração, publicada na documentação do próprio produto.

## Testes de interface no Cypress

```
npm run cy:open
npm run cy:regressao
npm run cy:defeitos
```

`cy:regressao` deve passar. `cy:defeitos` deve falhar até a correção: cada teste descreve o comportamento correto de um defeito aberto.

## Execução automática no GitHub Actions

A cada mudança nos testes, o workflow **Testes automatizados** executa tudo e guarda o resultado na branch `resultados`. A API é testada no site público e em uma cópia local. A interface é testada só na cópia local e temporária do produto, montada com o código publicado pelo autor, porque o site público recusa navegadores vindos dos servidores do GitHub.

## Cuidados

- O ambiente é público e compartilhado. Não execute testes de carga nem invasivos.
- Nenhum teste confirma pedidos: o fluxo para na etapa de pagamento.
- O banco do ambiente é reiniciado periodicamente e os IDs mudam, por isso os testes sempre localizam os produtos pelo nome.

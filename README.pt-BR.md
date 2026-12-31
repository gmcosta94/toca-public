# Toca

[English](README.md) | **Português**

**Um app da casa para duas pessoas: tarefas recorrentes, compras e lembretes num lugar só.**

JavaScript puro num único arquivo HTML · roda como artefato do Claude, com banco de documentos compartilhado e atualização em tempo real · sem etapa de build

<p align="center">
  <img src="docs/imagens/tarefas.png" alt="A tela de tarefas: duas para hoje, uma atrasada, e cartões com uma barra que mostra quanto do ciclo já passou" width="860">
</p>

**[Experimente no navegador](https://gmcosta94.github.io/toca-public/app/)**

> Vitrine pública de um repositório privado. **A casa daqui é inventada**: tarefas, itens de compra, lembretes e pessoas foram criados para a demonstração.

## O problema

Aplicativos de lembrete repetem em datas fixas. Se a roupa de cama é a cada 10 dias e você troca com dois dias de atraso, eles continuam contando pela agenda antiga, e aos poucos a lista deixa de combinar com a casa. A Toca conta **a partir do dia em que a tarefa foi feita de verdade**, adiantada ou atrasada, e a próxima data sempre faz sentido.

## Telas

| | |
|---|---|
| ![Lista de compras no modo escuro](docs/imagens/compras-escuro.png) | ![Tarefas e modo mercado no celular](docs/imagens/celular.png) |
| **Compras**: um inventário do que a casa costuma ter, agrupado por onde cada coisa fica. Um toque marca o que falta, e a lista se forma ao lado. | **Celular**: abas ao alcance do polegar e um modo mercado que mostra só o que foi marcado, com carrinho e desfazer. |

## Como a próxima data é calculada

- **Intervalo** (a cada 10 dias, a cada 3 meses): última vez mais o intervalo. O fim do mês é respeitado: 31 de janeiro mais um mês é 28 de fevereiro.
- **Dia fixo do mês** (todo dia 5): pega o dia 5 mais próximo da última vez e avança a partir dele. Fazer no dia 3 ou no dia 7 leva à mesma próxima data.
- **Dia fixo da semana** (todo sábado): a mesma ideia, com o sábado mais próximo.

A barra de cada cartão é a parte do ciclo que já passou. O topo da tela mostra um número só: quantas são para hoje ou, se não houver nenhuma, quantas estão atrasadas.

## Decisões de engenharia

- **Um arquivo, sem framework.** A página precisa abrir dentro de um artefato do Claude, então não há build nem dependência além das fontes.
- **O histórico é a fonte.** Cada tarefa guarda o registro de datas e de quem fez. Remover um registro errado recalcula a última vez e a próxima data com o que sobrou.
- **Desfazer em vez de "tem certeza?".** Registrar uma tarefa, finalizar a compra e concluir um lembrete pedem um toque, e o aviso que aparece em seguida desfaz. Só excluir e desmarcar a lista inteira pedem um segundo toque.
- **Sem item repetido.** A busca olha todas as categorias, mesmo com filtro ligado, e um item novo é recusado se já existir com outra grafia ("feijao" e "Feijão").
- **Uma emenda fina com a plataforma.** O app conversa com `window.claude`. Neste repositório, [`app/demo.js`](app/demo.js) cumpre o mesmo contrato com `localStorage`, então o código do app é o que está no ar. O que falta aqui é o compartilhamento: no claude.ai, o que uma pessoa marca aparece na hora para a outra.

No claude.ai há também um e-mail opcional de manhã, com o que está atrasado, o que é para hoje e o que é para amanhã. É uma tarefa agendada fora do app e não faz parte deste repositório.

## Identidade

A linha visual se chama "Cal e musgo": um só verde-musgo para toda ação, terracota só para o que é de hoje, granada para o que atrasou. A marca é uma porta em arco, que também é a boca de uma toca, com um ponto terracota dentro.

## Ter o seu

Para usar de verdade, com os seus dados guardados na sua conta do Claude, cole este pedido no [Claude Code](https://claude.com/claude-code). A sua conta precisa ter artefatos.

```text
Quero a minha própria cópia do app Toca, vazia.

1. Baixe https://raw.githubusercontent.com/gmcosta94/toca-public/main/app/index.html e leia o arquivo inteiro.
2. Apague só as duas linhas que carregam casa.js e demo.js. Elas são a demonstração.
3. Crie com esse arquivo um artefato novo, privado, com o título Toca.
4. Declare no artefato as capacidades que o app usa: {"db": {}, "user": {"scopes": ["profile"]}}
   O banco guarda as tarefas, as compras e os lembretes. O perfil mostra quem fez cada coisa.
5. Me passe o link.
```

O app abre zerado, e só você o vê. Para dividir com quem mora com você, compartilhe o artefato com a pessoa e dê a ela acesso de edição.

## Só experimentar

[Abra a demonstração](https://gmcosta94.github.io/toca-public/app/): não precisa instalar nada nem ter conta. Ou rode no seu computador:

```bash
python3 -m http.server 8000 --directory app
```

Abra `http://localhost:8000`. O que você mudar fica no seu navegador. As datas contam a partir do dia em que você abre pela primeira vez; para recomeçar, abra `http://localhost:8000/?zerar`.

```
app/index.html   o app
app/demo.js      o substituto local da plataforma do Claude
app/casa.js      a casa inventada
logo/            a marca, em SVG e PNG
```

Feito com o [Claude Code](https://claude.com/claude-code): eu defino o produto e reviso o que entra; o agente implementa e testa.

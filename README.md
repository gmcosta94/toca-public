# Toca

**English** | [Português](README.pt-BR.md)

**A household app for two: recurring chores, shopping and reminders in one shared place.**

Vanilla JavaScript in a single HTML file · runs as a Claude artifact, with a shared document database and real-time updates · no build step

<p align="center">
  <img src="docs/imagens/tarefas.png" alt="The chores screen: two due today, one overdue, and cards with a bar showing how much of each cycle has passed" width="860">
</p>

**[Try it in the browser](https://gmcosta94.github.io/toca-public/app/)**

> Public showcase of a private repository. **The home here is made up**: chores, shopping items, reminders and people were invented for the demo. The interface is in Portuguese, and *toca* means "burrow".

## The problem

Reminder apps repeat on fixed dates. If the bed linen is due every 10 days and you change it two days late, they keep counting from the old schedule, and the list slowly stops matching the house. Toca counts **from the day the chore was actually done**, early or late, so the next date is always one that makes sense.

## Screens

| | |
|---|---|
| ![Shopping list in dark mode](docs/imagens/compras-escuro.png) | ![Chores and market mode on the phone](docs/imagens/celular.png) |
| **Shopping**: an inventory of what the home keeps, grouped by where it is stored. One tap marks what is missing, and the list builds up on the side. | **Phone**: tabs within thumb reach, and a market mode that shows only what was marked, with a cart and an undo. |

## How the next date is calculated

- **Interval** (every 10 days, every 3 months): last time done plus the interval. Month ends are respected: January 31 plus one month is February 28.
- **Fixed day of the month** (every 5th): takes the 5th closest to the last time done and moves forward from there. Doing it on the 3rd or on the 7th leads to the same next date.
- **Fixed day of the week** (every Saturday): same idea, with the closest Saturday.

The bar on each card is the share of the cycle that has passed. The top of the screen shows a single number: how many are due today, or how many are overdue if nothing is due today.

## Engineering decisions

- **One file, no framework.** The page has to load inside a Claude artifact, so there is no build and no dependency besides the web fonts.
- **The history is the source.** Each chore keeps its log of dates and who did it. Removing a wrong entry recalculates the last time and the next date from what is left.
- **Undo instead of "are you sure?".** Logging a chore, finishing a shopping trip and completing a reminder take one tap, and the notice that follows can reverse them. Only deletion and clearing the whole list ask for a second tap.
- **No duplicate items.** Search looks in every category, even with a filter on, and a new item is refused if it already exists under another spelling ("feijao" and "Feijão").
- **A thin seam for the platform.** The app talks to `window.claude`. In this repository, [`app/demo.js`](app/demo.js) fulfils the same contract with `localStorage`, so the app code is the one that runs live. What is missing here is the sharing: on claude.ai, what one person marks shows up for the other right away.

On claude.ai there is also an optional morning email with what is overdue, due today and due tomorrow. It is a scheduled task outside the app and is not part of this repository.

## Identity

The visual line is called "Whitewash and moss": one moss green for every action, terracotta only for what is due today, garnet for overdue. The mark is an arched doorway, also the mouth of a burrow, with a terracotta dot inside.

## Get your own

To use it for real, with your data kept in your Claude account, paste this request into [Claude Code](https://claude.com/claude-code). Your account needs artifacts. The app is in Portuguese.

```text
I want my own empty copy of the Toca app.

1. Download https://raw.githubusercontent.com/gmcosta94/toca-public/main/app/index.html and read the whole file.
2. Delete only the two lines that load casa.js and demo.js. They are the demo.
3. Create a new private artifact from that file, titled Toca.
4. Declare the capabilities the app uses on the artifact: {"db": {}, "user": {"scopes": ["profile"]}}
   The database keeps the chores, the shopping and the reminders. The profile shows who did each thing.
5. Give me the link.
```

The app opens empty, and only you can see it. To share it with whoever lives with you, share the artifact with them and give them edit access.

## Just try it

[Open the demo](https://gmcosta94.github.io/toca-public/app/): nothing to install, no account needed. Or run it on your computer:

```bash
python3 -m http.server 8000 --directory app
```

Open `http://localhost:8000`. What you change stays in your browser. Dates are relative to the day you first open it; to start over, open `http://localhost:8000/?zerar`.

```
app/index.html   the app
app/demo.js      the local stand-in for the Claude platform
app/casa.js      the made-up home
logo/            the mark, in SVG and PNG
```

Built with [Claude Code](https://claude.com/claude-code): I define the product and review what goes in; the agent implements and tests.

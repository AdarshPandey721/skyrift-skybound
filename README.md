# 🪁 SKYRIFT III · Skybound

[![Play Live](https://img.shields.io/badge/Play%20Live-No%20Sign--In-FF5C8A?style=for-the-badge)](https://skyrift-iii-skybound.laceyoatmeal33.chatgpt.site/?play=1)
[![Built For](https://img.shields.io/badge/Challenge-Astra%206.3%20Game%20Builders-blueviolet?style=for-the-badge)](https://www.astragamechallenge.com/)
[![Stack](https://img.shields.io/badge/Three.js-JS%20%7C%20Canvas%202D%20%7C%20Web%20Audio-000000?style=for-the-badge)](#run-locally)
[![Tests](https://img.shields.io/badge/Sim%20Tests-Passing-success?style=for-the-badge)](#run-locally)

[![A blue rider flies over the stadium towards a glowing ball](preview.png)](https://skyrift-iii-skybound.laceyoatmeal33.chatgpt.site/?play=1)

> **Take the shot now, or risk one more pass for double points?**

**SKYRIFT III: Skybound** is a fast-paced aerial team sport built iteratively with **ChatGPT** for the [Astra 6.3 Game Builders Challenge](https://www.astragamechallenge.com/). Fly for **Azure** against **Ember** in a **60s or 120s** match — score through the pink sky ring, and chain **two uninterrupted passes** to make your next goal worth **2 points**.

---

## 🎮 How to Play

1. Choose **Quick (60s)** or **Full (120s)**, then select **Controls & Play**.
2. Complete **2 passes** without losing possession to charge a **double-point goal**.
3. Lead when the clock hits zero to win. A tie goes straight to **Golden Goal Overtime** — next goal takes the match!

---

## 🕹️ Flight School (Controls)

| Action | Keyboard | Touch |
|---|---|---|
| Steer | `WASD` or Arrow keys | Stick |
| Pass / Switch defender | `X` | Pass / Switch |
| Shoot / Tackle | `Space` | Shoot / Tackle |
| Boost | `Shift` | Boost |
| Sky Vault | `E` | Vault |
| Pause / Resume | `P` or `Esc` | Pause button |

> Hold **Shoot** for a power shot. Use **Sky Vault** to dodge a tackle (`5s` recharge). Landscape works best on phones.

---

## ▶️ Run Locally

Open **`index.html`** directly, or run a local server:

```bash
python -m http.server 8000
```

Then open [localhost:8000](http://localhost:8000). No build step or API keys required. Separate best scores are saved locally for 60s and 120s matches.

Run simulation tests (Node.js 22+):

```bash
node test.cjs
```

Checks tackling, vaulting, both match timers, and golden-goal overtime. *(The bundled Three.js build prints a deprecation warning during Node tests — expected.)*

---

## 📜 Credits

Built by **Adarsh Pandey** with **ChatGPT** (AI-assisted build during the Astra 6.3 Game Builders Challenge).
Bundled dependencies and license notices: [Three.js](three.txt) · [Cinzel](cinzel.txt) · [Barlow Condensed](barlow-condensed.txt).

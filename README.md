# Drinking Game App / 喝酒遊戲 App

## Traditional Chinese

純前端派對喝酒遊戲集合，直接開 `index.html` 就能玩。

目前可玩遊戲：

- `酒宮格`
- `射龍門`
- `King's Cup`
- `挑選賽馬`
- `骰子派對`

另有 `真心話炸彈`（開發中，尚未開放）。

### 目前功能

- 首頁選遊戲，未選擇前不顯示遊戲敘述
- 遊戲頁上方按鈕為 icon-first，滑鼠移上才展開文字
- 最上方支援語言切換：`繁體中文 / English`
- 遊戲設定欄會依模式動態顯示可調參數
- 音效與動畫（勝負、撞柱、陷阱、搖骰等）

### 各遊戲說明

1. `酒宮格`
- 選一疊牌後猜 `大 / 小`
- 每次翻牌會顯示比較區（基準牌 / 你的牌）
- 猜錯封鎖牌堆，撞柱（同點）加倍懲罰
- 全牌堆封鎖後本局結束

可調設定：`幾副牌`、`牌堆尺寸`、`封鎖牌堆顯示（ON/OFF）`

2. `射龍門`
- 左右牌不同點時：選 `玩 / 投降`
- 左右牌同點時：選 `大 / 小`
- 中間翻牌判定過關、猜錯、撞柱
- 可進行下一輪發牌或重新發牌

可調設定：`幾副牌`

3. `King's Cup`
- 環形牌堆抽牌
- 每個點數對應規則
- 抽到第 4 張 K 本局結束

可調設定：`幾副牌`

4. `挑選賽馬`
- 4 張 K 為四匹賽馬
- 翻牌推進對應花色馬匹
- 路障會翻開並可能觸發倒退

可調設定：固定 `1` 副牌

5. `骰子派對`
- 支援 1~30 顆骰子
- 點骰子可保留
- `擲骰子` 只重擲未保留骰子
- `移除已保留` 可一次移除已選骰子
- 點數統計表可按點數直接移除對應骰子
- 統計在搖骰動畫結束後才更新
- 搖骰音效會從按下開始播放到動畫結束

可調設定：`骰子數量`

### 使用方式

1. 開啟 `index.html`
2. 首頁選擇遊戲後按 `進入遊戲`
3. 在遊戲頁可開啟 `遊戲設定` 調整參數
4. 按 `套用設定並開局` 開始
5. 可用 `回首頁` 切換其他遊戲

### 專案結構

- `index.html`: 頁面結構
- `styles.css`: 全站樣式與動畫
- `app.js`: 遊戲邏輯、狀態與語言切換

---

## English

A front-end party drinking game collection. Open `index.html` directly in a browser to play.

Currently playable games:

- `Dragon Grid`
- `Shoot the Gate`
- `King's Cup`
- `Horse Race`
- `Dice Party`

Also included: `Truth Bomb` (in development, not available yet).

### Current Features

- Game selection on the home page, with descriptions hidden until a game is selected
- Icon-first top action buttons with labels shown on hover
- Language switch at the top: `Traditional Chinese / English`
- Dynamic game settings based on selected mode
- Sound effects and animations (win/lose/tie/trap/dice roll)

### Game Overview

1. `Dragon Grid`
- Pick a pile and guess `High / Low`
- A compare panel appears after each flip (Base Card / Your Card)
- Wrong guess locks the pile; tie applies double penalty
- Round ends when all piles are locked

Configurable: `Deck Count`, `Grid Size`, `Show Locked Piles (ON/OFF)`

2. `Shoot the Gate`
- If left/right are different: choose `Play / Surrender`
- If left/right are equal: choose `High / Low`
- Middle card resolves pass/fail/tie outcomes
- Supports next-round deal and redeal

Configurable: `Deck Count`

3. `King's Cup`
- Draw cards from a circular deck layout
- Each rank maps to a drinking rule
- Round ends when the 4th King is drawn

Configurable: `Deck Count`

4. `Horse Race`
- 4 Kings act as race horses
- Flipped cards move horses by matching suit
- Gates reveal cards and may push horses back

Configurable: fixed `1` deck

5. `Dice Party`
- Supports 1 to 30 dice
- Tap dice to keep
- `Roll Dice` rerolls only non-kept dice
- `Remove Kept` removes selected kept dice in batch
- Stats table supports removing dice by face value directly
- Stats update only after roll animation finishes
- Dice sound plays from button press until animation ends

Configurable: `Dice Count`

### How To Use

1. Open `index.html`
2. Choose a game on the home page and click `Enter Game`
3. Open `Game Settings` to adjust mode-specific options
4. Click `Apply & Start`
5. Use `Home` to switch games anytime

### Project Structure

- `index.html`: page structure
- `styles.css`: styling and animation
- `app.js`: game logic, state management, language switching

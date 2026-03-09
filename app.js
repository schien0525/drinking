const gameSelect = document.getElementById("gameSelect");
const deckCountSelect = document.getElementById("deckCountSelect");
const gridSizeSelect = document.getElementById("gridSizeSelect");
const deckCountField = document.getElementById("deckCountField");
const gridSizeField = document.getElementById("gridSizeField");
const hideLockedField = document.getElementById("hideLockedField");
const hideLockedToggle = document.getElementById("hideLockedToggle");
const hideLockedStatus = document.getElementById("hideLockedStatus");
const modeText = document.getElementById("modeText");
const enterGameBtn = document.getElementById("enterGameBtn");
const applySettingsBtn = document.getElementById("applySettingsBtn");
const backHomeBtn = document.getElementById("backHomeBtn");
const toggleSettingsBtn = document.getElementById("toggleSettingsBtn");
const setupHint = document.getElementById("setupHint");

const homeSection = document.getElementById("homeSection");
const gameSection = document.getElementById("gameSection");
const gameSettingsPanel = document.getElementById("gameSettingsPanel");
const gameTitle = document.getElementById("gameTitle");
const gameHint = document.getElementById("gameHint");
const gridEl = document.getElementById("grid");
const ruleText = document.getElementById("ruleText");
const resultText = document.getElementById("resultText");
const deckRemainText = document.getElementById("deckRemainText");
const outcomeFx = document.getElementById("outcomeFx");
const outcomeFxText = document.getElementById("outcomeFxText");

const restartBtn = document.getElementById("restartBtn");

const SUITS = ["S", "H", "D", "C"];
const RANKS = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
const SUIT_META = {
	S: { symbol: "♠", red: false },
	H: { symbol: "♥", red: true },
	D: { symbol: "♦", red: true },
	C: { symbol: "♣", red: false }
};

const GAME_CONFIG = {
	dragon: {
		displayName: "酒宮格",
		homeDescription: "選一疊牌猜下一張比它大或小，猜錯或撞柱會封鎖牌堆，直到場上牌堆被封完。",
		hint: "先點宮格中的一疊牌，該牌下方會出現「比它大 / 比它小」。",
		modeText: "單局連續模式",
		deckOptions: [1, 2, 3],
		gridSizeOptions: [3, 4],
		supportsHideLockedOption: true,
		available: true
	},
	shoot: {
		displayName: "射龍門",
		homeDescription: "先發左右牌，再決定玩、PASS 或比大小；中間翻牌後可能過關、猜錯或撞柱。",
		hint: "翻開左右兩張牌後，在中間選「玩 / PASS」或「比大 / 比小」。",
		modeText: "單局連續模式",
		deckOptions: [1, 2, 3],
		gridSizeOptions: [],
		supportsHideLockedOption: false,
		available: true
	},
	"kings-cup": {
		displayName: "King's Cup",
		homeDescription: "圍繞中央杯抽牌，每個點數都有對應喝酒規則，抽到第 4 張 K 就結束本局。",
		hint: "點選環繞杯子的任一張牌來抽牌，並依規則執行。",
		modeText: "輪流抽牌模式",
		deckOptions: [1, 2, 3],
		gridSizeOptions: [],
		supportsHideLockedOption: false,
		available: true
	},
	"horse-race": {
		displayName: "挑選賽馬",
		homeDescription: "4 張 K 當賽馬，點背面牌翻牌推進同花色馬，通過路障後翻開並可能倒退。",
		hint: "按『翻下一張牌』推進同花色賽馬，通過路障會翻牌並可能倒退。",
		modeText: "即時競速模式",
		deckOptions: [1],
		gridSizeOptions: [],
		supportsHideLockedOption: false,
		available: true
	},
	"coming-soon-2": {
		displayName: "真心話炸彈",
		homeDescription: "此模式正在製作中，會加入更多互動題目與懲罰機制。",
		hint: "此模式尚未開放。",
		modeText: "敬請期待",
		deckOptions: [1],
		gridSizeOptions: [],
		supportsHideLockedOption: false,
		available: false
	}
};

const state = {
	game: "dragon",
	deckCount: 1,
	gridSize: 3,
	hideLockedPiles: true,
	pendingHideLockedPile: null,
	selectedPile: null,
	lastComparedPile: null,
	clearOnNextOtherPileClick: false,
	deck: [],
	piles: [],
	lastCompare: null,
	shoot: {
		leftCard: null,
		rightCard: null,
		middleCard: null,
		choiceType: "range",
		roundResolved: false
	},
	kingsCup: {
		cards: [],
		drawnCard: null,
		kCount: 0,
		gameOver: false,
		revealVisible: false
	},
	horseRace: {
		horses: {},
		trackCards: [],
		revealedTrackCards: [],
		gatesResolved: [],
		drawPile: [],
		lastFlip: null,
		finished: false,
		winnerSuit: null,
		introPending: false,
		introTimer: null
	}
};

const HORSE_ORDER = ["H", "D", "S", "C"];

const KINGS_RULES = {
	A: "瀑布 Waterfall：所有人同時開始喝酒，你不能停直到前一位停下來。",
	"2": "你喝 You：指定一個人喝。",
	"3": "我喝 Me：你自己喝。",
	"4": "摸地板 Floor：立刻行動，最後一個摸到地板的人喝。",
	"5": "男生喝 Guys：所有男生喝。",
	"6": "女生喝 Chicks：所有女生喝。",
	"7": "指天空 Heaven：立刻行動，最後一個舉手的人喝。",
	"8": "夥伴 Mate：選一位夥伴，以後你喝他也喝。",
	"9": "押韻 Rhyme：輪流講押韻詞，卡住的人喝。",
	"10": "分類 Categories：指定類別，輪流說出同類，卡住的人喝。",
	J: "訂規則 Rule：你可新增一條新規則，犯規者喝。",
	Q: "問題大師 Question Master：被你問問題而回答的人喝。",
	K: "國王杯 King's Cup：前3張K倒酒進中央杯，第4張K喝掉整杯。"
};

const KINGS_CARD_ANIM_LABEL = {
	A: "A Waterfall",
	"2": "2 You",
	"3": "3 Me",
	"4": "4 Floor",
	"5": "5 Guys",
	"6": "6 Chicks",
	"7": "7 Heaven",
	"8": "8 Mate",
	"9": "9 Rhyme",
	"10": "10 Categories",
	J: "J Rule",
	Q: "Q Question Master",
	K: "K King's Cup"
};

enterGameBtn.addEventListener("click", enterSelectedGame);
applySettingsBtn.addEventListener("click", applyGameSettingsAndStart);
restartBtn.addEventListener("click", initCurrentGame);
backHomeBtn.addEventListener("click", goHome);
gameSelect.addEventListener("change", handleGameSelectionPreview);
hideLockedToggle.addEventListener("change", handleHideLockedToggleChange);
toggleSettingsBtn.addEventListener("click", toggleGameSettingsPanel);

initializeHome();

function initializeHome() {
	handleGameSelectionPreview();
	goHome();
}

function handleGameSelectionPreview() {
	const gameId = gameSelect.value;
	const config = getGameConfig(gameId);
	setupHint.textContent = config.homeDescription || config.hint;
	enterGameBtn.disabled = !config.available;
}

function enterSelectedGame() {
	const gameId = gameSelect.value;
	const config = getGameConfig(gameId);

	if (!config.available) {
		setupHint.textContent = `${config.homeDescription || config.displayName}\n\n此模式尚未開放，請先選其他遊戲。`;
		return;
	}

	state.game = gameId;
	if (gameId === "kings-cup" || gameId === "horse-race") {
		state.deckCount = 1;
	}
	configureGamePage(config);
	buildGameSettingControls(config, true);

	homeSection.classList.add("hidden");
	gameSection.classList.remove("hidden");
	setGameSettingsVisibility(false);

	applyGameSettingsAndStart();
}

function goHome() {
	homeSection.classList.remove("hidden");
	gameSection.classList.add("hidden");
	setGameSettingsVisibility(false);
	setResult("等待玩家操作...", "");
}

function configureGamePage(config) {
	gameTitle.textContent = config.displayName;
	gameHint.textContent = config.hint;
	ruleText.textContent = "";
	if (modeText) modeText.value = config.modeText;
}

function buildGameSettingControls(config, preserveSelection) {
	syncSelectOptions(
		deckCountSelect,
		config.deckOptions,
		(value) => String(value),
		(value) => String(value),
		preserveSelection ? String(state.deckCount) : null
	);

	if (config.gridSizeOptions.length > 0) {
		gridSizeField.classList.remove("hidden");
		syncSelectOptions(
			gridSizeSelect,
			config.gridSizeOptions,
			(value) => String(value),
			(value) => `${value} x ${value}`,
			preserveSelection ? String(state.gridSize) : null
		);
	} else {
		gridSizeField.classList.add("hidden");
		gridSizeSelect.innerHTML = "";
	}

	if (config.supportsHideLockedOption) {
		hideLockedField.classList.remove("hidden");
		hideLockedToggle.checked = preserveSelection ? state.hideLockedPiles : true;
		if (!preserveSelection) {
			state.hideLockedPiles = true;
		}
		updateHideLockedStatusLabel();
	} else {
		hideLockedField.classList.add("hidden");
	}

	configureGamePage(config);
}

function applyGameSettingsAndStart() {
	const config = getGameConfig(state.game);
	state.deckCount = Number(deckCountSelect.value) || config.deckOptions[0] || 1;
	state.gridSize = config.gridSizeOptions.length > 0 ? Number(gridSizeSelect.value) || config.gridSizeOptions[0] : 3;
	state.hideLockedPiles = config.supportsHideLockedOption ? Boolean(hideLockedToggle.checked) : true;
	initCurrentGame();
	setGameSettingsVisibility(false);
}

function toggleGameSettingsPanel() {
	const willShow = gameSettingsPanel.classList.contains("hidden");
	setGameSettingsVisibility(willShow);
}

function setGameSettingsVisibility(show) {
	if (!gameSettingsPanel || !toggleSettingsBtn) return;

	gameSettingsPanel.classList.toggle("hidden", !show);
	toggleSettingsBtn.setAttribute("aria-expanded", show ? "true" : "false");
	toggleSettingsBtn.textContent = show ? "✕ 關閉設定" : "⚙ 遊戲設定";
}

function handleHideLockedToggleChange() {
	const config = getGameConfig(state.game);
	if (!config.supportsHideLockedOption) return;

	state.hideLockedPiles = Boolean(hideLockedToggle.checked);
	updateHideLockedStatusLabel();

	if (state.game === "dragon") {
		renderDragonGrid();
	}
}

function updateHideLockedStatusLabel() {
	if (!hideLockedStatus) return;
	hideLockedStatus.textContent = hideLockedToggle.checked ? "ON" : "OFF";
}

function initCurrentGame() {
	if (state.game === "shoot") {
		initShootGame();
		return;
	}

	if (state.game === "kings-cup") {
		initKingsCupGame();
		return;
	}

	if (state.game === "horse-race") {
		initHorseRaceGame();
		return;
	}

	initDragonGame();
}

function getGameConfig(gameId) {
	return GAME_CONFIG[gameId] || GAME_CONFIG.dragon;
}

function syncSelectOptions(selectEl, options, getValue, getLabel, preferredValue = null) {
	const prev = preferredValue || selectEl.value;
	selectEl.innerHTML = "";

	options.forEach((optionValue) => {
		const option = document.createElement("option");
		option.value = getValue(optionValue);
		option.textContent = getLabel(optionValue);
		selectEl.appendChild(option);
	});

	const hasPrev = options.some((optionValue) => getValue(optionValue) === prev);
	if (hasPrev) {
		selectEl.value = prev;
	}
}

function initDragonGame() {
	state.selectedPile = null;
	state.lastComparedPile = null;
	state.clearOnNextOtherPileClick = false;
	state.pendingHideLockedPile = null;
	state.lastCompare = null;
	gridEl.classList.remove("shoot-board");
	gridEl.classList.remove("kings-board");
	gridEl.classList.remove("horse-board");

	state.deck = createDeck(state.deckCount);
	shuffle(state.deck);

	const pileCount = state.gridSize * state.gridSize;
	if (state.deck.length < pileCount) {
		setResult(`牌不夠開 ${state.gridSize}x${state.gridSize} 牌堆，請增加副數。`, "lose");
		return;
	}

	state.piles = Array.from({ length: pileCount }, () => ({ cards: [], locked: false, revealed: false }));
	for (let i = 0; i < pileCount; i += 1) {
		state.piles[i].cards.push(drawCard());
	}

	setResult("遊戲開始，先選一疊再猜大小。", "");
	renderDragonGrid();
	renderDeckInfo();
}

function renderDragonGrid() {
	gridEl.classList.remove("shoot-board");
	gridEl.innerHTML = "";
	gridEl.style.setProperty("--grid-cols", String(state.gridSize));
	gridEl.style.setProperty("--grid-cols-mobile", String(Math.min(state.gridSize, 2)));

	state.piles.forEach((pile, index) => {
		if (state.hideLockedPiles && pile.locked && state.pendingHideLockedPile !== index) return;

		const pileEl = document.createElement("div");
		pileEl.className = "pile";
		if (pile.locked) pileEl.classList.add("locked");
		if (state.selectedPile === index) pileEl.classList.add("selected");

		pileEl.addEventListener("click", (event) => {
			if (event.target.closest(".pile-action-btn")) return;
			selectPile(index);
		});

		const topCard = pile.cards[pile.cards.length - 1];

		const title = document.createElement("div");
		title.innerHTML = `<strong>牌堆 ${index + 1}</strong><div>目前張數: ${pile.cards.length}</div>`;

		const card = document.createElement("div");
		card.className = "card-back";
		card.textContent = "?";

		pileEl.appendChild(title);
		if ((pile.locked || pile.revealed) && topCard) {
			pileEl.appendChild(createCardFront(topCard));
		} else {
			pileEl.appendChild(card);
		}

		if (state.lastComparedPile === index && state.lastCompare) {
			const compareWrap = document.createElement("div");
			compareWrap.className = "pile-compare";

			const baseCol = document.createElement("div");
			baseCol.className = "pile-compare-col";
			baseCol.innerHTML = `<div class="pile-compare-label">基準牌</div>`;

			const baseSlot = document.createElement("div");
			baseSlot.className = "pile-compare-slot";
			baseSlot.appendChild(createCardFront(state.lastCompare.baseCard));
			baseCol.appendChild(baseSlot);

			const vs = document.createElement("div");
			vs.className = "pile-compare-vs";
			vs.textContent = "VS";

			const drawnCol = document.createElement("div");
			drawnCol.className = "pile-compare-col";
			drawnCol.innerHTML = `<div class="pile-compare-label">你的牌</div>`;

			const drawnSlot = document.createElement("div");
			drawnSlot.className = "pile-compare-slot";
			drawnSlot.appendChild(createCardFront(state.lastCompare.drawnCard));
			drawnCol.appendChild(drawnSlot);

			compareWrap.appendChild(baseCol);
			compareWrap.appendChild(vs);
			compareWrap.appendChild(drawnCol);
			pileEl.appendChild(compareWrap);
		}

		if (state.selectedPile === index && !pile.locked) {
			const actions = document.createElement("div");
			actions.className = "pile-actions";

			const higherBtn = document.createElement("button");
			higherBtn.type = "button";
			higherBtn.className = "btn btn-ghost pile-action-btn";
			higherBtn.textContent = "比它大";
			higherBtn.addEventListener("click", (event) => {
				event.stopPropagation();
				makeDragonGuess("higher", index);
			});

			const lowerBtn = document.createElement("button");
			lowerBtn.type = "button";
			lowerBtn.className = "btn btn-ghost pile-action-btn";
			lowerBtn.textContent = "比它小";
			lowerBtn.addEventListener("click", (event) => {
				event.stopPropagation();
				makeDragonGuess("lower", index);
			});

			actions.appendChild(higherBtn);
			actions.appendChild(lowerBtn);
			pileEl.appendChild(actions);
		}

		gridEl.appendChild(pileEl);
	});
}

function selectPile(index) {
	const pile = state.piles[index];
	if (!pile || pile.locked) return;

	if (state.clearOnNextOtherPileClick && state.lastComparedPile !== null && index !== state.lastComparedPile) {
		state.lastComparedPile = null;
		state.lastCompare = null;
		state.clearOnNextOtherPileClick = false;
		state.pendingHideLockedPile = null;
		setResult("", "");
	}

	state.selectedPile = index;
	renderDragonGrid();
}

function makeDragonGuess(direction, pileIndex = state.selectedPile) {
	if (pileIndex !== null && pileIndex !== undefined) {
		state.selectedPile = pileIndex;
	}

	if (state.selectedPile === null) {
		setResult("請先選一疊牌。", "");
		return;
	}

	const pile = state.piles[state.selectedPile];
	if (!pile || pile.locked) {
		setResult("這疊牌不能再猜，請換一疊。", "");
		return;
	}

	if (state.deck.length === 0) {
		setResult("牌堆已空，本局結束。", "");
		return;
	}

	const baseCard = pile.cards[pile.cards.length - 1];
	const drawnCard = drawCard();
	pile.cards.push(drawnCard);
	state.lastComparedPile = state.selectedPile;
	state.lastCompare = { baseCard, drawnCard };

	let resultType = "lose";
	let drinks = pile.cards.length;

	if (drawnCard.value === baseCard.value) {
		resultType = "tie";
		drinks = pile.cards.length * 2;
	} else {
		const guessedRight = direction === "higher" ? drawnCard.value > baseCard.value : drawnCard.value < baseCard.value;
		if (guessedRight) resultType = "win";
	}

	state.clearOnNextOtherPileClick = true;

	if (resultType === "win") {
		state.pendingHideLockedPile = null;
		pile.revealed = true;
		showOutcomeAnimation("win", "恭喜過關");
		setResult(`猜對！基準牌 ${formatCard(baseCard)}，翻到 ${formatCard(drawnCard)}。你不用喝。`, "win");
	} else if (resultType === "tie") {
		pile.locked = true;
		state.pendingHideLockedPile = state.lastComparedPile;
		state.selectedPile = null;
		showOutcomeAnimation("tie", "撞柱了 罰兩倍");
		setResult(`撞柱！基準牌 ${formatCard(baseCard)}，翻到 ${formatCard(drawnCard)}。喝 ${drinks} 杯（加倍）並封鎖這疊。`, "tie");
	} else {
		pile.locked = true;
		state.pendingHideLockedPile = state.lastComparedPile;
		state.selectedPile = null;
		showOutcomeAnimation("lose", "猜錯了 懲罰");
		setResult(`猜錯！基準牌 ${formatCard(baseCard)}，翻到 ${formatCard(drawnCard)}。喝 ${drinks} 杯並封鎖這疊。`, "lose");
	}

	renderDeckInfo();
	renderDragonGrid();

	if (allPilesLocked()) {
		setResult("所有牌堆都封鎖了，本局結束。按『重新發牌』可再來一局。", "");
	}
}

function allPilesLocked() {
	return state.piles.every((pile) => pile.locked);
}

function initShootGame() {
	state.piles = [];
	state.selectedPile = null;
	state.lastComparedPile = null;
	state.lastCompare = null;
	state.clearOnNextOtherPileClick = false;
	gridEl.classList.add("shoot-board");
	gridEl.classList.remove("kings-board");
	gridEl.classList.remove("horse-board");

	state.deck = createDeck(state.deckCount);
	shuffle(state.deck);

	if (state.deck.length < 2) {
		setResult("牌不夠開局，請增加副數。", "lose");
		return;
	}

	dealShootPair("射龍門開始，請先選擇『玩 / PASS』或『比大 / 比小』。", true);
}

function initKingsCupGame() {
	state.piles = [];
	state.selectedPile = null;
	state.lastComparedPile = null;
	state.lastCompare = null;
	state.clearOnNextOtherPileClick = false;
	gridEl.classList.remove("shoot-board");
	gridEl.classList.add("kings-board");
	gridEl.classList.remove("horse-board");

	state.deck = createDeck(state.deckCount);
	shuffle(state.deck);

	state.kingsCup.cards = state.deck.slice();
	state.kingsCup.drawnCard = null;
	state.kingsCup.kCount = 0;
	state.kingsCup.gameOver = false;
	state.kingsCup.revealVisible = false;

	setResult("King's Cup 開始，請點選環繞牌堆抽牌。", "");
	ruleText.textContent = "抽牌後這裡會顯示該牌規則。";
	renderKingsCupBoard();
	renderDeckInfo();
}

function renderKingsCupBoard() {
	gridEl.innerHTML = "";
	const table = document.createElement("div");
	table.className = "kings-layout";

	const board = document.createElement("div");
	board.className = "kings-table";

	const cup = document.createElement("div");
	cup.className = "kings-cup";
	cup.innerHTML = `<strong>KING'S CUP</strong><span>K: ${state.kingsCup.kCount}/4</span>`;
	board.appendChild(cup);

	const cards = state.kingsCup.cards;
	const ringSize = 32;
	const radiusBase = 96;
	const radiusStep = 42;

	if (!state.kingsCup.gameOver) {
		cards.forEach((card, index) => {
		const ring = Math.floor(index / ringSize);
		const idxInRing = index % ringSize;
		const cardsInRing = Math.min(ringSize, cards.length - ring * ringSize);
		const angle = (Math.PI * 2 * idxInRing) / cardsInRing - Math.PI / 2;
		const radius = radiusBase + ring * radiusStep;
		const x = Math.round(Math.cos(angle) * radius);
		const y = Math.round(Math.sin(angle) * radius);

		const button = document.createElement("button");
		button.type = "button";
		button.className = "kings-card-btn";
		button.style.setProperty("--x", `${x}px`);
		button.style.setProperty("--y", `${y}px`);
		button.setAttribute("aria-label", `抽第 ${index + 1} 張牌`);
		button.innerHTML = `<div class="card-back"></div>`;
		button.addEventListener("click", () => drawKingsCupCard(index));
		board.appendChild(button);
		});
	}

	if (state.kingsCup.drawnCard && state.kingsCup.revealVisible) {
		const reveal = document.createElement("div");
		reveal.className = "kings-drawn-card";
		const cardFront = createCardFront(state.kingsCup.drawnCard);
		cardFront.classList.add("kings-reveal-pop");
		reveal.appendChild(cardFront);
		reveal.addEventListener("click", () => dismissKingsReveal());
		board.appendChild(reveal);
	}

	if (state.kingsCup.gameOver) {
		const endTag = document.createElement("div");
		endTag.className = "kings-end-tag";
		endTag.textContent = "遊戲結束";
		board.appendChild(endTag);
	}

	table.appendChild(board);
	gridEl.appendChild(table);
}

function drawKingsCupCard(index) {
	if (state.kingsCup.revealVisible) {
		dismissKingsReveal();
		return;
	}

	if (state.kingsCup.gameOver) return;
	if (index < 0 || index >= state.kingsCup.cards.length) return;

	const [drawn] = state.kingsCup.cards.splice(index, 1);
	if (!drawn) return;

	state.kingsCup.drawnCard = drawn;
	state.kingsCup.revealVisible = true;
	state.deck = state.kingsCup.cards;

	let rule = KINGS_RULES[drawn.rank] || "抽到特殊牌，請自行訂規則。";
	let message = `抽到 ${formatCard(drawn)}。`;
	let hasSpecificAnimation = false;

	if (drawn.rank === "K") {
		hasSpecificAnimation = true;
		state.kingsCup.kCount += 1;
		if (state.kingsCup.kCount < 4) {
			message = `抽到第 ${state.kingsCup.kCount} 張 K：倒酒進中央杯。`;
			showOutcomeAnimation("tie", "K 入杯");
		} else {
			message = "第4張 K！恭喜你，乾了國王杯。";
			state.kingsCup.gameOver = true;
			showOutcomeAnimation("lose", "乾杯時間");
		}
	}

	if (drawn.rank === "Q") {
		hasSpecificAnimation = true;
		showOutcomeAnimation("win", "問題大師");
	}

	if (drawn.rank === "4") {
		hasSpecificAnimation = true;
		showOutcomeAnimation("tie", "立刻摸地板");
	}

	if (drawn.rank === "7") {
		hasSpecificAnimation = true;
		showOutcomeAnimation("tie", "立刻指天空");
	}

	if (!hasSpecificAnimation) {
		const label = KINGS_CARD_ANIM_LABEL[drawn.rank] || `${drawn.rank} Card`;
		showOutcomeAnimation("tie", label);
	}

	ruleText.textContent = `規則：${rule}`;
	setResult(message, "");
	renderDeckInfo();
	renderKingsCupBoard();

	if (state.kingsCup.gameOver) {
		setResult("第4張 K 已抽出，King's Cup 本局結束。按「重新開始」可再玩。", "lose");
	}

	if (state.kingsCup.cards.length === 0) {
		setResult("牌已抽完，按「重新開始」可再玩一局。", "");
	}
}

function dismissKingsReveal() {
	state.kingsCup.revealVisible = false;
	state.kingsCup.drawnCard = null;
	renderKingsCupBoard();
}

function initHorseRaceGame() {
	state.piles = [];
	state.selectedPile = null;
	state.lastComparedPile = null;
	state.lastCompare = null;
	state.clearOnNextOtherPileClick = false;
	gridEl.classList.remove("shoot-board");
	gridEl.classList.remove("kings-board");
	gridEl.classList.add("horse-board");

	const fullDeck = createDeck(1);
	shuffle(fullDeck);

	const horses = {};
	const remaining = [];
	for (const card of fullDeck) {
		if (card.rank === "K" && !horses[card.suit]) {
			horses[card.suit] = { card, position: 0 };
		} else {
			remaining.push(card);
		}
	}

	if (Object.keys(horses).length < 4) {
		setResult("K 不足 4 張，無法開始挑選賽馬。", "lose");
		return;
	}

	shuffle(remaining);
	const trackCards = remaining.splice(0, 7);

	state.horseRace.horses = horses;
	state.horseRace.trackCards = trackCards;
	state.horseRace.revealedTrackCards = Array(7).fill(null);
	state.horseRace.gatesResolved = Array(7).fill(false);
	state.horseRace.drawPile = remaining;
	state.horseRace.lastFlip = null;
	state.horseRace.finished = false;
	state.horseRace.winnerSuit = null;
	state.horseRace.introPending = true;
	window.clearTimeout(state.horseRace.introTimer);

	state.deck = state.horseRace.drawPile;

	ruleText.textContent = "規則：\n1. 下注請玩家現場自行討論。\n2. 4 張 K 當賽馬，翻牌同花色前進。\n3. 全馬通過同一路障後翻開，若同花色該馬倒退 1 格。";
    setResult("挑選賽馬開始！按『翻下一張牌』讓對應花色前進。", "");
	renderHorseRaceBoard();
	renderDeckInfo();

	state.horseRace.introTimer = window.setTimeout(() => {
		if (state.game !== "horse-race") return;
		if (!state.horseRace.introPending) return;
		state.horseRace.introPending = false;
		renderHorseRaceBoard();
	}, 950);
}

function renderHorseRaceBoard() {
	gridEl.innerHTML = "";

	const wrap = document.createElement("div");
	wrap.className = "race-layout";

	const top = document.createElement("div");
	top.className = "race-top";

	const lastFlip = document.createElement("div");
	lastFlip.className = "race-last-flip";
	if (state.horseRace.lastFlip) {
		lastFlip.innerHTML = "<span>上一張：</span>";
		const card = createCardFront(state.horseRace.lastFlip);
		card.classList.add("race-flip-card-front");
		lastFlip.appendChild(card);
	} else {
		lastFlip.textContent = "上一張：尚未翻牌";
	}

	const drawBtn = document.createElement("button");
	drawBtn.type = "button";
	drawBtn.className = "race-flip-card-btn";
	drawBtn.setAttribute("aria-label", state.horseRace.finished ? "本局已結束" : "翻下一張牌");
	drawBtn.disabled = state.horseRace.finished || state.horseRace.drawPile.length === 0;
	const drawBack = document.createElement("div");
	drawBack.className = "card-back race-flip-card-back race-draw-card-back";
	drawBack.textContent = state.horseRace.finished ? "結束" : "翻";
	drawBtn.appendChild(drawBack);
	drawBtn.addEventListener("click", drawHorseRaceCard);

	top.appendChild(lastFlip);
	top.appendChild(drawBtn);

	const track = document.createElement("div");
	track.className = "race-track";
	const showIntro = state.horseRace.introPending && !state.horseRace.lastFlip;

	HORSE_ORDER.forEach((suit, laneIndex) => {
		const horse = state.horseRace.horses[suit];
		if (!horse) return;

		const lane = document.createElement("div");
		lane.className = "race-lane";

		const label = document.createElement("div");
		label.className = `race-horse-label ${isRedSuit(suit) ? "is-red" : "is-black"}`;
		label.textContent = `🐎${suitSymbol(suit)}K`;
		lane.appendChild(label);

		const cells = document.createElement("div");
		cells.className = "race-cells";

		for (let step = 1; step <= 8; step += 1) {
			const cell = document.createElement("div");
			cell.className = "race-cell";
			if (step === 8) cell.classList.add("finish-cell");

			const isPreviewStart = showIntro && horse.position === 0 && step === 1;
			if (horse.position === step || isPreviewStart) {
				const token = document.createElement("span");
				token.className = `race-token ${isRedSuit(suit) ? "is-red" : "is-black"}`;
				token.textContent = `🐎${suitSymbol(suit)}`;
				if (isPreviewStart) {
					token.classList.add("race-token-preview", "race-start-burst");
					token.style.animationDelay = `${laneIndex * 0.12}s`;
				}
				cell.appendChild(token);
			}

			cells.appendChild(cell);
		}

		lane.appendChild(cells);
		track.appendChild(lane);
	});

	const gates = document.createElement("div");
	gates.className = "race-gates";
	const gateSpacer = document.createElement("div");
	gateSpacer.className = "race-gates-spacer";
	gates.appendChild(gateSpacer);

	for (let i = 0; i < 7; i += 1) {
		const gateWrap = document.createElement("div");
		gateWrap.className = "race-gate";
		gateWrap.style.gridColumn = String(i + 2);

		const gateLabel = document.createElement("div");
		gateLabel.className = "race-gate-label";
		gateLabel.textContent = `路障 ${i + 1}`;
		gateWrap.appendChild(gateLabel);

		const revealed = state.horseRace.revealedTrackCards[i];
		if (revealed) {
			const card = createCardFront(revealed);
			card.classList.add("race-gate-card");
			gateWrap.appendChild(card);
		} else {
			const back = document.createElement("div");
			back.className = "card-back race-gate-back";
			back.textContent = "?";
			gateWrap.appendChild(back);
		}

		gates.appendChild(gateWrap);
	}

	wrap.appendChild(top);
	wrap.appendChild(track);
	wrap.appendChild(gates);
	gridEl.appendChild(wrap);
}

function drawHorseRaceCard() {
	if (state.horseRace.finished) return;
	if (state.horseRace.introPending) {
		state.horseRace.introPending = false;
		window.clearTimeout(state.horseRace.introTimer);
	}

	const card = state.horseRace.drawPile.pop();
	if (!card) {
		setResult("牌翻完了，沒有冠軍產生。按『重新開始』再玩一局。", "");
		renderDeckInfo();
		renderHorseRaceBoard();
		return;
	}

	state.horseRace.lastFlip = card;
	const horse = state.horseRace.horses[card.suit];
	const events = [`翻到 ${formatCard(card)}`];

	if (horse) {
		horse.position += 1;
		events.push(`${suitSymbol(card.suit)}K 前進 1 格`);
	}

	for (let gateIndex = 0; gateIndex < 7; gateIndex += 1) {
		if (state.horseRace.gatesResolved[gateIndex]) continue;

		const crossed = HORSE_ORDER.every((suit) => {
			const laneHorse = state.horseRace.horses[suit];
			return laneHorse && laneHorse.position > gateIndex;
		});

		if (!crossed) break;

		state.horseRace.gatesResolved[gateIndex] = true;
		const gateCard = state.horseRace.trackCards[gateIndex];
		state.horseRace.revealedTrackCards[gateIndex] = gateCard;

		const setbackHorse = state.horseRace.horses[gateCard.suit];
		if (setbackHorse) {
			setbackHorse.position = Math.max(0, setbackHorse.position - 1);
			events.push(`路障 ${gateIndex + 1} 翻到 ${formatCard(gateCard)}，${suitSymbol(gateCard.suit)}K 倒退 1 格`);
		}
	}

	const winnerSuit = HORSE_ORDER.find((suit) => {
		const laneHorse = state.horseRace.horses[suit];
		return laneHorse && laneHorse.position >= 8;
	});

	if (winnerSuit) {
		state.horseRace.finished = true;
		state.horseRace.winnerSuit = winnerSuit;
		events.push(`${suitSymbol(winnerSuit)}K 衝線奪冠`);
		showOutcomeAnimation("win", `${suitSymbol(winnerSuit)}K 冠軍`);
	}

	setResult(`${events.join("，")}。`, winnerSuit ? "win" : "");
	renderDeckInfo();
	renderHorseRaceBoard();

	if (state.horseRace.finished) {
		ruleText.textContent = `規則結算：\n冠軍是 ${suitSymbol(state.horseRace.winnerSuit)}K。\n押對的人可分配口數，押錯的人喝自己下注口數。\n（下注請現場自行結算）`;
	}
}

function dealShootPair(message, withAnimation) {
	if (state.deck.length < 2) {
		state.shoot.leftCard = null;
		state.shoot.rightCard = null;
		state.shoot.middleCard = null;
		state.shoot.roundResolved = true;
		renderShootBoard();
		setResult("牌不足以再發頭尾兩張，請重新開始。", "");
		renderDeckInfo();
		return;
	}

	let leftCard = null;
	let rightCard = null;
	let skippedConsecutiveCount = 0;

	while (state.deck.length >= 2) {
		leftCard = drawCard();
		rightCard = drawCard();

		if (!isConsecutivePair(leftCard, rightCard)) {
			break;
		}

		skippedConsecutiveCount += 1;
	}

	if (!leftCard || !rightCard || isConsecutivePair(leftCard, rightCard)) {
		state.shoot.leftCard = null;
		state.shoot.rightCard = null;
		state.shoot.middleCard = null;
		state.shoot.roundResolved = true;
		renderShootBoard();
		setResult("頭尾連號且牌量不足，請重新開始。", "");
		renderDeckInfo();
		return;
	}

	state.shoot.leftCard = leftCard;
	state.shoot.rightCard = rightCard;
	state.shoot.middleCard = null;
	state.shoot.choiceType = state.shoot.leftCard.value === state.shoot.rightCard.value ? "size" : "range";
	state.shoot.roundResolved = false;

	renderShootBoard(withAnimation);
	renderDeckInfo();

	if (skippedConsecutiveCount > 0) {
		setResult(`頭尾連號不能玩，已自動重發 ${skippedConsecutiveCount} 次。`, "");
		return;
	}

	setResult(message, "");
}

function renderShootBoard(withAnimation = false) {
	const { leftCard, rightCard, middleCard, choiceType, roundResolved } = state.shoot;
	gridEl.innerHTML = "";

	const board = document.createElement("div");
	board.className = "shoot-layout";

	const leftWrap = document.createElement("div");
	leftWrap.className = "shoot-slot";
	leftWrap.innerHTML = `<p class="shoot-label">左牌</p>`;
	if (leftCard) {
		const card = createCardFront(leftCard);
		if (withAnimation) card.classList.add("deal-pop");
		leftWrap.appendChild(card);
	}

	const centerWrap = document.createElement("div");
	centerWrap.className = "shoot-center";

	const centerCardWrap = document.createElement("div");
	centerCardWrap.className = "shoot-center-card";
	if (middleCard) {
		const midCard = createCardFront(middleCard);
		midCard.classList.add("reveal-pop");
		centerCardWrap.appendChild(midCard);
	} else {
		const back = document.createElement("div");
		back.className = "card-back suspense-pulse";
		back.textContent = "?";
		centerCardWrap.appendChild(back);
	}

	const actionWrap = document.createElement("div");
	actionWrap.className = "shoot-actions";
	const needCardsToProceed = choiceType === "range" ? 2 : 1;
	const forceRedealSingleCard = state.deckCount === 1 && state.deck.length === 1;
	const notEnoughCards = state.deck.length < needCardsToProceed || forceRedealSingleCard;

	if (roundResolved) {
		const nextBtn = document.createElement("button");
		nextBtn.type = "button";
		nextBtn.className = "btn btn-primary";
		nextBtn.textContent = "下一輪發牌";
		nextBtn.disabled = state.deck.length < 2;
		nextBtn.addEventListener("click", () => {
			dealShootPair("已發新頭尾牌，請做選擇。", true);
		});
		actionWrap.appendChild(nextBtn);
	} else if (notEnoughCards) {
		const redealBtn = document.createElement("button");
		redealBtn.type = "button";
		redealBtn.className = "btn btn-primary";
		redealBtn.textContent = "重新發牌";
		redealBtn.addEventListener("click", () => initShootGame());
		actionWrap.appendChild(redealBtn);
	} else if (choiceType === "size") {
		actionWrap.appendChild(createShootActionButton("比大", () => resolveShootAction("higher")));
		actionWrap.appendChild(createShootActionButton("比小", () => resolveShootAction("lower")));
	} else {
		actionWrap.appendChild(createShootActionButton("玩", () => resolveShootAction("play"), true));
		actionWrap.appendChild(createShootActionButton("PASS", () => resolveShootAction("pass")));
	}

	centerWrap.appendChild(centerCardWrap);
	centerWrap.appendChild(actionWrap);

	const rightWrap = document.createElement("div");
	rightWrap.className = "shoot-slot";
	rightWrap.innerHTML = `<p class="shoot-label">右牌</p>`;
	if (rightCard) {
		const card = createCardFront(rightCard);
		if (withAnimation) card.classList.add("deal-pop");
		rightWrap.appendChild(card);
	}

	board.appendChild(leftWrap);
	board.appendChild(centerWrap);
	board.appendChild(rightWrap);
	gridEl.appendChild(board);
}

function createShootActionButton(text, onClick, primary = false) {
	const btn = document.createElement("button");
	btn.type = "button";
	btn.className = primary ? "btn btn-primary" : "btn btn-ghost";
	btn.textContent = text;
	btn.addEventListener("click", onClick);
	return btn;
}

function resolveShootAction(action) {
	if (action === "pass") {
		showOutcomeAnimation("lose", "投降輸一半");
		dealShootPair("投降輸一半：喝半杯，已換一組頭尾牌。", true);
		return;
	}

	if (state.deck.length === 0) {
		setResult("牌堆已空，請重新發牌。", "");
		state.shoot.roundResolved = true;
		renderShootBoard();
		return;
	}

	const left = state.shoot.leftCard;
	const right = state.shoot.rightCard;
	const middle = drawCard();
	state.shoot.middleCard = middle;

	let outcome = "lose";
	let message = "";
	let tieFxText = "撞柱了 罰兩倍";

	if (state.shoot.choiceType === "size") {
		if (middle.value === left.value) {
			outcome = "tie";
			tieFxText = "撞柱了 罰三倍";
			message = `撞柱了！頭尾 ${formatCard(left)}，中間翻到 ${formatCard(middle)}，罰三倍。`;
		} else {
			const guessedRight = action === "higher" ? middle.value > left.value : middle.value < left.value;
			if (guessedRight) {
				outcome = "win";
				message = `恭喜過關！頭尾 ${formatCard(left)}，中間翻到 ${formatCard(middle)}。`;
			} else {
				outcome = "lose";
				message = `猜錯了！頭尾 ${formatCard(left)}，中間翻到 ${formatCard(middle)}，請喝酒。`;
			}
		}
	} else {
		const low = Math.min(left.value, right.value);
		const high = Math.max(left.value, right.value);

		if (middle.value === left.value || middle.value === right.value) {
			outcome = "tie";
			message = `撞柱了！頭尾 ${formatCard(left)} / ${formatCard(right)}，中間翻到 ${formatCard(middle)}，罰兩倍。`;
		} else if (middle.value > low && middle.value < high) {
			outcome = "win";
			message = `恭喜過關！頭尾 ${formatCard(left)} / ${formatCard(right)}，中間翻到 ${formatCard(middle)}。`;
		} else {
			outcome = "lose";
			message = `猜錯了！頭尾 ${formatCard(left)} / ${formatCard(right)}，中間翻到 ${formatCard(middle)}，請喝酒。`;
		}
	}

	state.shoot.roundResolved = true;
	renderDeckInfo();
	renderShootBoard();

	if (outcome === "win") {
		showOutcomeAnimation("win", "恭喜過關");
		setResult(message, "win");
	} else if (outcome === "tie") {
		showOutcomeAnimation("tie", tieFxText);
		setResult(message, "tie");
	} else {
		showOutcomeAnimation("lose", "猜錯了 懲罰");
		setResult(message, "lose");
	}
}

function isConsecutivePair(cardA, cardB) {
	if (!cardA || !cardB) return false;
	return Math.abs(cardA.value - cardB.value) === 1;
}

function createDeck(deckCount) {
	const cards = [];
	for (let n = 0; n < deckCount; n += 1) {
		for (const suit of SUITS) {
			for (const rank of RANKS) {
				cards.push({ suit, rank, value: rankValue(rank) });
			}
		}
	}
	return cards;
}

function rankValue(rank) {
	if (rank === "A") return 1;
	if (rank === "J") return 11;
	if (rank === "Q") return 12;
	if (rank === "K") return 13;
	return Number(rank);
}

function shuffle(arr) {
	for (let i = arr.length - 1; i > 0; i -= 1) {
		const j = Math.floor(Math.random() * (i + 1));
		[arr[i], arr[j]] = [arr[j], arr[i]];
	}
}

function drawCard() {
	return state.deck.pop();
}

function setResult(text, type) {
	resultText.textContent = text;
	resultText.className = "";
	if (type) resultText.classList.add(type);
}

function renderDeckInfo() {
	deckRemainText.textContent = `牌堆剩餘：${state.deck.length} 張（使用 ${state.deckCount} 副牌）`;
}

function formatCard(card) {
	if (!card) return "";
	return `${suitSymbol(card.suit)}${card.rank}`;
}

function suitSymbol(suit) {
	return SUIT_META[suit]?.symbol || suit;
}

function isRedSuit(suit) {
	return Boolean(SUIT_META[suit]?.red);
}

function createCardFront(card) {
	const cardEl = document.createElement("div");
	cardEl.className = `card-front ${isRedSuit(card.suit) ? "is-red" : "is-black"}`;

	const topCorner = document.createElement("div");
	topCorner.className = "card-corner";
	topCorner.innerHTML = `<span>${card.rank}</span><span>${suitSymbol(card.suit)}</span>`;

	const center = document.createElement("div");
	center.className = "card-center";
	center.textContent = suitSymbol(card.suit);

	const bottomCorner = document.createElement("div");
	bottomCorner.className = "card-corner card-corner-bottom";
	bottomCorner.innerHTML = `<span>${card.rank}</span><span>${suitSymbol(card.suit)}</span>`;

	cardEl.appendChild(topCorner);
	cardEl.appendChild(center);
	cardEl.appendChild(bottomCorner);

	return cardEl;
}

function showOutcomeAnimation(type, customText = "") {
	if (!outcomeFx || !outcomeFxText) return;

	const textByType = {
		win: "恭喜過關",
		tie: "撞柱了 罰兩倍",
		lose: "猜錯了 懲罰"
	};

	outcomeFxText.textContent = customText || textByType[type] || "結果";

	outcomeFx.classList.remove("hidden", "fx-win", "fx-lose", "fx-tie");
	outcomeFxText.classList.remove("fx-win-text", "fx-lose-text", "fx-tie-text");

	void outcomeFx.offsetWidth;

	if (type === "win") {
		outcomeFx.classList.add("fx-win");
		outcomeFxText.classList.add("fx-win-text");
	} else if (type === "tie") {
		outcomeFx.classList.add("fx-tie");
		outcomeFxText.classList.add("fx-tie-text");
	} else {
		outcomeFx.classList.add("fx-lose");
		outcomeFxText.classList.add("fx-lose-text");
	}

	spawnPartyBurst(type);

	window.clearTimeout(showOutcomeAnimation.hideTimer);
	showOutcomeAnimation.hideTimer = window.setTimeout(() => {
		outcomeFx.classList.add("hidden");
		outcomeFx.classList.remove("fx-win", "fx-lose", "fx-tie");
		outcomeFxText.classList.remove("fx-win-text", "fx-lose-text", "fx-tie-text");
		outcomeFxText.textContent = "";
		outcomeFx.querySelectorAll(".fx-particle").forEach((node) => node.remove());
	}, 1200);
}

function spawnPartyBurst(type) {
	const particleCount = 24;
	const winPalette = ["#22c55e", "#4ade80", "#bef264", "#22d3ee", "#fde047"];
	const tiePalette = ["#f59e0b", "#f97316", "#fde68a", "#22d3ee", "#fb7185"];
	const losePalette = ["#ef4444", "#f87171", "#fca5a5", "#fb7185", "#f59e0b"];
	const palette = type === "win" ? winPalette : type === "tie" ? tiePalette : losePalette;

	for (let i = 0; i < particleCount; i += 1) {
		const particle = document.createElement("span");
		particle.className = "fx-particle";
		particle.style.background = palette[i % palette.length];
		particle.style.setProperty("--dx", `${Math.round((Math.random() - 0.5) * 280)}px`);
		particle.style.setProperty("--dy", `${Math.round((Math.random() - 0.5) * 240)}px`);
		particle.style.setProperty("--rot", `${Math.round(Math.random() * 420 - 210)}deg`);
		particle.style.animationDelay = `${(Math.random() * 0.12).toFixed(2)}s`;
		outcomeFx.appendChild(particle);
	}
}

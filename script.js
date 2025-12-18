// ================== KONFIG: SKINY, BRAWLERZY, KARNET, EMBLEMY ==================

const ALL_SKINS = [
    { id: "mint",    name: "Mint Brawler",   className: "skin-mint",    price: 0 },
    { id: "fire",    name: "Fire Brawler",   className: "skin-fire",    price: 150 },
    { id: "shadow",  name: "Shadow Brawler", className: "skin-shadow",  price: 200 },
    { id: "gold",    name: "Golden Hero",    className: "skin-gold",    price: 400 },
    { id: "toxic",   name: "Toxic Spikes",   className: "skin-toxic",   price: 250 },
    { id: "ice",     name: "Ice Leon",      className: "skin-ice",     price: 250 },
    { id: "neon",    name: "Neon Crow",     className: "skin-neon",    price: 300 },
    { id: "dark",    name: "Dark Knight",   className: "skin-dark",    price: 300 },
    { id: "cyber",   name: "Cyber Colt",    className: "skin-cyber",   price: 220 },
    { id: "volcano", name: "Volcano Tick",  className: "skin-volcano", price: 260 },
];

const ALL_BRAWLERS = [
    {
        id: "basic",
        name: "Basic Brawler",
        desc: "Zbalansowany wojownik.",
        baseDamage: 24,
        reloadTime: 220,
        bulletSpeed: 7,
        pattern: "straight",
        defaultSkin: "mint",
    },
    {
        id: "spikes",
        name: "Spikes",
        desc: "Rzuca kolcami w łuku jak Tick.",
        baseDamage: 18,
        reloadTime: 260,
        bulletSpeed: 5.5,
        pattern: "arc",
        defaultSkin: "toxic",
    },
    {
        id: "shadowleon",
        name: "Shadow Leon",
        desc: "Szybki burst, mocny damage.",
        baseDamage: 30,
        reloadTime: 260,
        bulletSpeed: 7.5,
        pattern: "burst",
        defaultSkin: "shadow",
    },
    {
        id: "neoncrow",
        name: "Neon Crow",
        desc: "3 pociski w stożku.",
        baseDamage: 14,
        reloadTime: 240,
        bulletSpeed: 7.5,
        pattern: "cone",
        defaultSkin: "neon",
    },
];

// Karnet (free + premium)
const PASS_LEVELS = [
    { id: "p1", xpRequired: 10,  rewardType: "brawler", rewardId: "spikes",    label: "Spikes",       premiumOnly: false },
    { id: "p2", xpRequired: 25,  rewardType: "skin",    rewardId: "gold",      label: "Golden Hero",  premiumOnly: true  },
    { id: "p3", xpRequired: 45,  rewardType: "brawler", rewardId: "shadowleon",label: "Shadow Leon",  premiumOnly: false },
    { id: "p4", xpRequired: 70,  rewardType: "skin",    rewardId: "volcano",   label: "Volcano Tick", premiumOnly: true  },
    { id: "p5", xpRequired: 100, rewardType: "brawler", rewardId: "neoncrow",  label: "Neon Crow",    premiumOnly: true  },
];

// Emblemy (logo)
const EMBLEMS = [
    { id: "star",  icon: "★", name: "Gwiazda",     requiredTrophies: 0  },
    { id: "skull", icon: "☠", name: "Czaszka",     requiredTrophies: 20 },
    { id: "crown", icon: "👑", name: "Korona",      requiredTrophies: 50 },
    { id: "fire",  icon: "🔥", name: "Płomień",     requiredTrophies: 100 },
    { id: "bolt",  icon: "⚡", name: "Błyskawica",  requiredTrophies: 150 },
];

// ================== STAN / KONTA ==================

const SCREENS = {
    AUTH: "screen-auth",
    MENU: "screen-menu",
    MODES: "screen-modes",
    BRAWLERS: "screen-brawlers",
    SHOP: "screen-shop",
    PASS: "screen-pass",
    GAME: "screen-game",
};

let accounts = {};
let currentNick = null;
let profile = null;

// profile:
//  nick, password, level, coins, trophies,
//  skin, ownedSkins,
//  brawler, ownedBrawlers,
//  trainingDone, passXp, passClaims, premiumPass,
//  emblemId

// DOM referencje – ekrany
const screenAuth = document.getElementById(SCREENS.AUTH);
const screenMenu = document.getElementById(SCREENS.MENU);
const screenModes = document.getElementById(SCREENS.MODES);
const screenBrawlers = document.getElementById(SCREENS.BRAWLERS);
const screenShop = document.getElementById(SCREENS.SHOP);
const screenPass = document.getElementById(SCREENS.PASS);
const screenGame = document.getElementById(SCREENS.GAME);

// AUTH
const tabLogin = document.getElementById("tabLogin");
const tabRegister = document.getElementById("tabRegister");
const authLogin = document.getElementById("authLogin");
const authRegister = document.getElementById("authRegister");

const loginNick = document.getElementById("loginNick");
const loginPassword = document.getElementById("loginPassword");
const btnLogin = document.getElementById("btnLogin");
const loginError = document.getElementById("loginError");

const regNick = document.getElementById("regNick");
const regPassword = document.getElementById("regPassword");
const btnRegister = document.getElementById("btnRegister");
const regError = document.getElementById("regError");

// MENU
const menuNickEl = document.getElementById("menuNick");
const accountLevelEl = document.getElementById("accountLevel");
const accountCoinsEl = document.getElementById("accountCoins");
const accountTrophiesEl = document.getElementById("accountTrophies");
const premiumStateEl = document.getElementById("premiumState");
const btnPlay = document.getElementById("btnPlay");
const btnBrawlers = document.getElementById("btnBrawlers");
const btnShop = document.getElementById("btnShop");
const btnPass = document.getElementById("btnPass");
const btnLogout = document.getElementById("btnLogout");
const btnEmblem = document.getElementById("btnEmblem");
const emblemIconEl = document.getElementById("emblemIcon");

const brawlerCircleEl = document.getElementById("brawlerCircle");
const menuBrawlerNameEl = document.getElementById("menuBrawlerName");
const menuBrawlerDescEl = document.getElementById("menuBrawlerDesc");

// TRYBY
const btnBackToMenu = document.getElementById("btnBackToMenu");
const btnStartMatch = document.getElementById("btnStartMatch");

// BRAWLERY
const brawlersGrid = document.getElementById("brawlersGrid");
const btnBackFromBrawlers = document.getElementById("btnBackFromBrawlers");
const brawlersInfo = document.getElementById("brawlersInfo");

// SKLEP
const shopGrid = document.getElementById("shopGrid");
const btnBackFromShop = document.getElementById("btnBackFromShop");
const shopInfo = document.getElementById("shopInfo");
const shopCoinsEl = document.getElementById("shopCoins");

// KARNET
const passGrid = document.getElementById("passGrid");
const btnBackFromPass = document.getElementById("btnBackFromPass");
const passInfo = document.getElementById("passInfo");
const passXpEl = document.getElementById("passXp");
const passXpMaxEl = document.getElementById("passXpMax");
const passXpFillEl = document.getElementById("passXpFill");
const btnBuyPremium = document.getElementById("btnBuyPremium");
const premiumInfo = document.getElementById("premiumInfo");

// GRA
const hpFillEl = document.getElementById("hp-fill");
const hpTextEl = document.getElementById("hp-text");
const gemsEl = document.getElementById("gems");
const scoreEl = document.getElementById("score");
const enemiesEl = document.getElementById("enemies");
const mapNameEl = document.getElementById("mapName");
const gameCoinsEl = document.getElementById("gameCoins");
const btnExitMatch = document.getElementById("btnExitMatch");

const trainingOverlay = document.getElementById("trainingOverlay");
const btnStartTraining = document.getElementById("btnStartTraining");
const endOverlay = document.getElementById("endOverlay");
const finalGemsEl = document.getElementById("finalGems");
const finalScoreEl = document.getElementById("finalScore");
const earnedCoinsEl = document.getElementById("earnedCoins");
const earnedPassXpEl = document.getElementById("earnedPassXp");
const btnBackToMenuFromEnd = document.getElementById("btnBackToMenuFromEnd");

// ================== STORAGE ==================

function loadAccounts() {
    const raw = localStorage.getItem("brawlvsAccountsGemGrab");
    if (!raw) return {};
    try {
        return JSON.parse(raw);
    } catch {
        return {};
    }
}

function saveAccounts() {
    localStorage.setItem("brawlvsAccountsGemGrab", JSON.stringify(accounts));
    if (currentNick) localStorage.setItem("brawlvsCurrentNickGemGrab", currentNick);
}

function loadCurrentNick() {
    return localStorage.getItem("brawlvsCurrentNickGemGrab");
}

function setCurrentProfile(nick) {
    currentNick = nick;
    profile = accounts[currentNick] || null;
}

function updateProfileAndSave() {
    if (!currentNick || !profile) return;
    accounts[currentNick] = profile;
    saveAccounts();
}

// ================== EKRANY ==================

function showScreen(id) {
    [
        screenAuth,
        screenMenu,
        screenModes,
        screenBrawlers,
        screenShop,
        screenPass,
        screenGame,
    ].forEach((el) => el.classList.add("hidden"));
    document.getElementById(id).classList.remove("hidden");
}

// ================== AUTH ==================

function switchAuthTab(mode) {
    if (mode === "login") {
        tabLogin.classList.add("active");
        tabRegister.classList.remove("active");
        authLogin.classList.remove("hidden");
        authRegister.classList.add("hidden");
    } else {
        tabRegister.classList.add("active");
        tabLogin.classList.remove("active");
        authRegister.classList.remove("hidden");
        authLogin.classList.add("hidden");
    }
}

tabLogin.addEventListener("click", () => switchAuthTab("login"));
tabRegister.addEventListener("click", () => switchAuthTab("register"));

btnRegister.addEventListener("click", () => {
    const nick = regNick.value.trim();
    const pass = regPassword.value.trim();

    if (!nick || nick.length < 3) {
        regError.textContent = "Nick musi mieć min. 3 znaki.";
        return;
    }
    if (!pass || pass.length < 4) {
        regError.textContent = "Hasło musi mieć min. 4 znaki.";
        return;
    }
    if (accounts[nick]) {
        regError.textContent = "Taki nick już istnieje.";
        return;
    }

    const newProfile = {
        nick,
        password: pass,
        level: 1,
        coins: 0,
        trophies: 0,
        skin: "mint",
        ownedSkins: ["mint"],
        brawler: "basic",
        ownedBrawlers: ["basic"],
        trainingDone: false,
        passXp: 0,
        passClaims: {},
        premiumPass: false,
        emblemId: "star",
    };

    accounts[nick] = newProfile;
    setCurrentProfile(nick);
    saveAccounts();

    regError.textContent = "";
    initMenuForProfile();
    buildPassUI();
    showScreen(SCREENS.MENU);
});

btnLogin.addEventListener("click", () => {
    const nick = loginNick.value.trim();
    const pass = loginPassword.value.trim();

    if (!nick || !pass) {
        loginError.textContent = "Podaj nick i hasło.";
        return;
    }

    const acc = accounts[nick];
    if (!acc || acc.password !== pass) {
        loginError.textContent = "Niepoprawny nick lub hasło.";
        return;
    }

    setCurrentProfile(nick);
    saveAccounts();
    loginError.textContent = "";

    initMenuForProfile();
    buildPassUI();
    showScreen(SCREENS.MENU);
});

btnLogout.addEventListener("click", () => {
    currentNick = null;
    profile = null;
    localStorage.removeItem("brawlvsCurrentNickGemGrab");
    showScreen(SCREENS.AUTH);
});

// ================== MENU / PROFIL ==================

function getCurrentBrawlerConfig() {
    if (!profile) return ALL_BRAWLERS[0];
    return ALL_BRAWLERS.find((b) => b.id === profile.brawler) || ALL_BRAWLERS[0];
}

function getSkinById(id) {
    return ALL_SKINS.find((s) => s.id === id);
}

function applyBrawlerDisplay() {
    const b = getCurrentBrawlerConfig();
    menuBrawlerNameEl.textContent = b.name;
    menuBrawlerDescEl.textContent = b.desc;

    const skin = getSkinById(b.defaultSkin) || getSkinById(profile.skin);
    brawlerCircleEl.className = "brawler-circle";
    if (skin) brawlerCircleEl.classList.add(skin.className);
}

function getCurrentEmblem() {
    if (!profile) return EMBLEMS[0];
    return EMBLEMS.find((e) => e.id === profile.emblemId) || EMBLEMS[0];
}

function updateEmblemUI() {
    const emblem = getCurrentEmblem();
    emblemIconEl.textContent = emblem.icon;
}

function initMenuForProfile() {
    if (!profile) return;
    menuNickEl.textContent = profile.nick;
    accountLevelEl.textContent = profile.level;
    accountCoinsEl.textContent = profile.coins;
    accountTrophiesEl.textContent = profile.trophies || 0;
    premiumStateEl.textContent = profile.premiumPass ? "Premium" : "Free";
    applyBrawlerDisplay();
    updateEmblemUI();
}

btnPlay.addEventListener("click", () => {
    showScreen(SCREENS.MODES);
});

btnBrawlers.addEventListener("click", () => {
    buildBrawlersUI();
    brawlersInfo.textContent = "";
    showScreen(SCREENS.BRAWLERS);
});

btnShop.addEventListener("click", () => {
    buildShopUI();
    shopInfo.textContent = "";
    showScreen(SCREENS.SHOP);
});

btnPass.addEventListener("click", () => {
    updatePassUI();
    passInfo.textContent = "";
    showScreen(SCREENS.PASS);
});

btnEmblem.addEventListener("click", () => {
    if (!profile) return;
    const trophies = profile.trophies || 0;
    const currentIndex = EMBLEMS.findIndex((e) => e.id === profile.emblemId);
    let idx = currentIndex;

    for (let i = 1; i <= EMBLEMS.length; i++) {
        const next = EMBLEMS[(currentIndex + i) % EMBLEMS.length];
        if (trophies >= next.requiredTrophies) {
            idx = EMBLEMS.indexOf(next);
            break;
        }
    }

    const newEmblem = EMBLEMS[idx];
    profile.emblemId = newEmblem.id;
    updateProfileAndSave();
    updateEmblemUI();
});

// ================== TRYBY ==================

btnBackToMenu.addEventListener("click", () => {
    showScreen(SCREENS.MENU);
});

// tylko Gem Grab
btnStartMatch.addEventListener("click", () => {
    startGemGrabMatch();
});

// ================== BRAWLERY ==================

function buildBrawlersUI() {
    if (!profile) return;
    brawlersGrid.innerHTML = "";

    ALL_BRAWLERS.forEach((b) => {
        const card = document.createElement("div");
        card.className = "brawler-card";
        const owned = profile.ownedBrawlers.includes(b.id);
        if (!owned) card.classList.add("locked");
        if (b.id === profile.brawler) card.classList.add("selected");

        const icon = document.createElement("div");
        icon.className = "brawler-icon";
        const skin = ALL_SKINS.find((s) => s.id === b.defaultSkin);
        if (skin) icon.classList.add(skin.className);

        const info = document.createElement("div");
        info.className = "brawler-info";

        const nameEl = document.createElement("div");
        nameEl.className = "brawler-name";
        nameEl.textContent = b.name;

        const desc = document.createElement("div");
        desc.className = "brawler-desc";
        desc.textContent = b.desc;

        const status = document.createElement("div");
        status.className = "brawler-status";
        status.textContent = owned ? "Odblokowany" : "Odblokuj w Karnecie";

        info.appendChild(nameEl);
        info.appendChild(desc);
        info.appendChild(status);

        card.appendChild(icon);
        card.appendChild(info);

        if (owned) {
            card.addEventListener("click", () => {
                profile.brawler = b.id;
                if (!profile.ownedSkins.includes(b.defaultSkin)) {
                    profile.ownedSkins.push(b.defaultSkin);
                }
                profile.skin = b.defaultSkin;
                updateProfileAndSave();
                initMenuForProfile();
                buildBrawlersUI();
                brawlersInfo.textContent = `Wybrano: ${b.name}`;
            });
        }

        brawlersGrid.appendChild(card);
    });
}

btnBackFromBrawlers.addEventListener("click", () => {
    showScreen(SCREENS.MENU);
});

// ================== SKLEP ==================

function buildShopUI() {
    if (!profile) return;
    shopGrid.innerHTML = "";
    shopCoinsEl.textContent = profile.coins;

    ALL_SKINS.forEach((skin) => {
        if (skin.price <= 0) return;
        const owned = profile.ownedSkins.includes(skin.id);

        const card = document.createElement("div");
        card.className = "shop-card";

        const preview = document.createElement("div");
        preview.className = "shop-preview " + skin.className;

        const info = document.createElement("div");
        info.className = "shop-info";

        const nameEl = document.createElement("div");
        nameEl.className = "shop-name";
        nameEl.textContent = skin.name;

        const priceEl = document.createElement("div");
        priceEl.className = "shop-price";
        priceEl.textContent = `Cena: ${skin.price} monet`;

        const ownedEl = document.createElement("div");
        ownedEl.className = "shop-owned";
        if (owned) ownedEl.textContent = "Posiadasz";

        info.appendChild(nameEl);
        info.appendChild(priceEl);
        info.appendChild(ownedEl);

        const btn = document.createElement("button");
        btn.className = "btn small primary";
        btn.textContent = owned ? "Kupiono" : "Kup";

        if (!owned) {
            btn.addEventListener("click", () => {
                if (profile.coins < skin.price) {
                    shopInfo.textContent = "Za mało monet.";
                    return;
                }
                profile.coins -= skin.price;
                profile.ownedSkins.push(skin.id);
                updateProfileAndSave();
                initMenuForProfile();
                buildShopUI();
                shopInfo.textContent = `Kupiono: ${skin.name}!`;
            });
        } else {
            btn.disabled = true;
        }

        card.appendChild(preview);
        card.appendChild(info);
        card.appendChild(btn);
        shopGrid.appendChild(card);
    });
}

btnBackFromShop.addEventListener("click", () => {
    showScreen(SCREENS.MENU);
});

// ================== KARNET ==================

function buildPassUI() {
    passGrid.innerHTML = "";
    PASS_LEVELS.forEach((p) => {
        const card = document.createElement("div");
        card.className = "pass-card";
        card.dataset.passId = p.id;
        if (p.premiumOnly) card.classList.add("premium-only");

        const hp = document.createElement("div");
        hp.textContent = `Lvl XP: ${p.xpRequired}`;
        card.appendChild(hp);

        const icon = document.createElement("div");
        icon.className = "pass-icon";
        if (p.rewardType === "brawler") {
            icon.style.background = "radial-gradient(circle, #ffffff, #00ffa3, #00b894)";
        } else {
            const skin = ALL_SKINS.find((s) => s.id === p.rewardId);
            if (skin) icon.classList.add(skin.className);
        }
        card.appendChild(icon);

        const label = document.createElement("div");
        label.className = "pass-label";
        label.textContent = p.label;
        card.appendChild(label);

        if (p.premiumOnly) {
            const tag = document.createElement("div");
            tag.className = "pass-premium-tag";
            tag.textContent = "Premium";
            card.appendChild(tag);
        }

        const btn = document.createElement("button");
        btn.className = "btn small pass-btn";
        btn.textContent = "Odbierz";
        card.appendChild(btn);

        passGrid.appendChild(card);
    });
    updatePassUI();
}

function updatePassUI() {
    if (!profile) return;

    passXpEl.textContent = profile.passXp;
    const maxXp = PASS_LEVELS[PASS_LEVELS.length - 1].xpRequired;
    passXpMaxEl.textContent = maxXp;
    const ratio = Math.min(1, profile.passXp / maxXp);
    passXpFillEl.style.width = ratio * 100 + "%";

    premiumStateEl.textContent = profile.premiumPass ? "Premium" : "Free";

    PASS_LEVELS.forEach((p) => {
        const card = passGrid.querySelector(`[data-pass-id="${p.id}"]`);
        if (!card) return;
        const claimed = !!profile.passClaims[p.id];
        const enoughXp = profile.passXp >= p.xpRequired;
        const btn = card.querySelector(".pass-btn");
        const requiresPremium = p.premiumOnly && !profile.premiumPass;

        card.classList.toggle("unlocked", enoughXp && !requiresPremium);
        card.classList.toggle("claimed", claimed);

        if (claimed) {
            btn.textContent = "Odebrano";
            btn.disabled = true;
        } else if (requiresPremium) {
            btn.textContent = "Premium";
            btn.disabled = true;
        } else if (!enoughXp) {
            btn.textContent = `${p.xpRequired} XP`;
            btn.disabled = true;
        } else {
            btn.textContent = "Odbierz";
            btn.disabled = false;
            btn.onclick = () => claimPassReward(p);
        }
    });

    if (profile.premiumPass) {
        btnBuyPremium.disabled = true;
        btnBuyPremium.textContent = "Karnet Premium aktywny";
        premiumInfo.textContent = "";
    } else {
        btnBuyPremium.disabled = false;
        btnBuyPremium.textContent = "Kup za 1000 monet";
        premiumInfo.textContent = "";
    }
}

function claimPassReward(p) {
    if (!profile) return;
    if (profile.passXp < p.xpRequired) return;
    if (profile.passClaims[p.id]) return;
    if (p.premiumOnly && !profile.premiumPass) return;

    if (p.rewardType === "brawler") {
        if (!profile.ownedBrawlers.includes(p.rewardId)) {
            profile.ownedBrawlers.push(p.rewardId);
            profile.brawler = p.rewardId;
            const b = ALL_BRAWLERS.find((x) => x.id === p.rewardId);
            if (b && !profile.ownedSkins.includes(b.defaultSkin)) {
                profile.ownedSkins.push(b.defaultSkin);
            }
            profile.skin = b ? b.defaultSkin : profile.skin;
        }
    } else if (p.rewardType === "skin") {
        if (!profile.ownedSkins.includes(p.rewardId)) {
            profile.ownedSkins.push(p.rewardId);
        }
    }

    profile.passClaims[p.id] = true;
    updateProfileAndSave();
    initMenuForProfile();
    buildBrawlersUI();
    updatePassUI();
    passInfo.textContent = `Odebrano: ${p.label}!`;
}

btnBackFromPass.addEventListener("click", () => {
    showScreen(SCREENS.MENU);
});

btnBuyPremium.addEventListener("click", () => {
    if (!profile) return;
    if (profile.premiumPass) return;
    if (profile.coins < 1000) {
        premiumInfo.textContent = "Za mało monet na karnet premium.";
        return;
    }
    profile.coins -= 1000;
    profile.premiumPass = true;
    updateProfileAndSave();
    initMenuForProfile();
    updatePassUI();
    premiumInfo.textContent = "Karnet Premium kupiony!";
});

// ================== GRA – GEM GRAB ==================

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const W = canvas.width;
const H = canvas.height;

let player = {
    x: W / 2,
    y: H / 2,
    radius: 20,
    speed: 3.3,
    maxHp: 100,
    hp: 100,
    reloadTime: 220,
    lastShot: 0,
    damage: 24,
    bulletSpeed: 7,
    pattern: "straight",
};

let bullets = [];
let enemies = [];
let keys = {};
let mouse = { x: W / 2, y: H / 2, down: false };
let score = 0;       // kille
let gems = 0;        // kryształy
let gameRunning = false;
let lastTime = 0;
let enemySpawnTimer = 0;
let gemSpawnTimer = 0;
let enemySpawnInterval = 1500;
let gemSpawnInterval = 2500;
let currentMap = null;
let trainingMode = false;
let trainingKills = 0;
let matchCoins = 0;
let matchPassXp = 0;

// mapy
const MAPS = [
    {
        name: "Gem Arena",
        obstacles: [
            { x: 0.4, y: 0.4, w: 0.2, h: 0.05 },
            { x: 0.4, y: 0.55, w: 0.2, h: 0.05 },
            { x: 0.2, y: 0.25, w: 0.12, h: 0.05 },
            { x: 0.68, y: 0.7, w: 0.12, h: 0.05 },
        ],
    },
    {
        name: "Gem Cross",
        obstacles: [
            { x: 0.45, y: 0.2, w: 0.1, h: 0.25 },
            { x: 0.25, y: 0.45, w: 0.5, h: 0.1 },
            { x: 0.1, y: 0.7, w: 0.18, h: 0.06 },
            { x: 0.72, y: 0.72, w: 0.18, h: 0.06 },
        ],
    },
    {
        name: "Gem Islands",
        obstacles: [
            { x: 0.18, y: 0.2, w: 0.15, h: 0.07 },
            { x: 0.7, y: 0.25, w: 0.15, h: 0.07 },
            { x: 0.25, y: 0.65, w: 0.15, h: 0.07 },
            { x: 0.6, y: 0.6, w: 0.15, h: 0.07 },
        ],
    },
];

let gemsOnMap = []; // {x, y, radius}

// wejście
window.addEventListener("keydown", (e) => {
    keys[e.key.toLowerCase()] = true;
});
window.addEventListener("keyup", (e) => {
    keys[e.key.toLowerCase()] = false;
});
canvas.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
});
canvas.addEventListener("mousedown", () => {
    mouse.down = true;
});
canvas.addEventListener("mouseup", () => {
    mouse.down = false;
});

// utils
function distance(x1, y1, x2, y2) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    return Math.hypot(dx, dy);
}
function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
}
function rectsOverlap(r1, r2) {
    return !(
        r1.x + r1.w < r2.x ||
        r1.x > r2.x + r2.w ||
        r1.y + r1.h < r2.y ||
        r1.y > r2.y + r2.h
    );
}

function getPlayerColorFromSkin() {
    if (!profile) return "#4af2c5";
    const skinId = profile.skin;
    switch (skinId) {
        case "fire": return "#ff6b6b";
        case "shadow": return "#6a82fb";
        case "gold": return "#ffd700";
        case "toxic": return "#2ecc71";
        case "ice": return "#74b9ff";
        case "neon": return "#e84393";
        case "dark": return "#2d3436";
        case "cyber": return "#00cec9";
        case "volcano": return "#d63031";
        default: return "#4af2c5";
    }
}

function collidesWithObstacles(rect) {
    if (!currentMap) return false;
    return currentMap.obstacles.some((o) => {
        const abs = {
            x: o.x * W,
            y: o.y * H,
            w: o.w * W,
            h: o.h * H,
        };
        return rectsOverlap(rect, abs);
    });
}

// spawn safe
function getSafeSpawn() {
    const r = player.radius;
    let x = W / 2;
    let y = H / 2;
    let rect = { x: x - r, y: y - r, w: r * 2, h: r * 2 };

    if (!collidesWithObstacles(rect)) return { x, y };

    for (let i = 0; i < 40; i++) {
        const dx = (Math.random() - 0.5) * 200;
        const dy = (Math.random() - 0.5) * 200;
        x = clamp(W / 2 + dx, r + 4, W - r - 4);
        y = clamp(H / 2 + dy, r + 4, H - r - 4);
        rect = { x: x - r, y: y - r, w: r * 2, h: r * 2 };
        if (!collidesWithObstacles(rect)) return { x, y };
    }
    return { x: W / 2, y: H / 2 };
}

// player ruch
function updatePlayer(dt) {
    let dx = 0;
    let dy = 0;
    if (keys["w"]) dy -= 1;
    if (keys["s"]) dy += 1;
    if (keys["a"]) dx -= 1;
    if (keys["d"]) dx += 1;

    if (dx !== 0 || dy !== 0) {
        const len = Math.hypot(dx, dy);
        dx /= len;
        dy /= len;

        const nextX = player.x + dx * player.speed;
        const nextY = player.y + dy * player.speed;

        const rect = {
            x: nextX - player.radius,
            y: nextY - player.radius,
            w: player.radius * 2,
            h: player.radius * 2,
        };

        if (!collidesWithObstacles(rect)) {
            player.x = nextX;
            player.y = nextY;
        }
    }

    player.x = clamp(player.x, player.radius + 4, W - player.radius - 4);
    player.y = clamp(player.y, player.radius + 4, H - player.radius - 4);

    if (mouse.down) {
        shoot();
    }
}

// strzelanie patterny
function shoot() {
    const now = performance.now();
    if (now - player.lastShot < player.reloadTime) return;

    const baseAngle = Math.atan2(mouse.y - player.y, mouse.x - player.x);
    const bulletsToAdd = [];

    if (player.pattern === "straight") {
        bulletsToAdd.push(makeBullet(player.x, player.y, baseAngle, player.bulletSpeed, player.damage));
    } else if (player.pattern === "arc") {
        const spread = 0.35;
        for (let i = -1; i <= 1; i++) {
            const angle = baseAngle + i * spread;
            bulletsToAdd.push(makeBullet(player.x, player.y - 5, angle, player.bulletSpeed, player.damage));
        }
    } else if (player.pattern === "burst") {
        bulletsToAdd.push(makeBullet(player.x, player.y, baseAngle, player.bulletSpeed, player.damage));
        bulletsToAdd.push(makeBullet(player.x, player.y, baseAngle, player.bulletSpeed, player.damage));
    } else if (player.pattern === "cone") {
        const spread = 0.2;
        for (let i = -1; i <= 1; i++) {
            const angle = baseAngle + i * spread;
            bulletsToAdd.push(makeBullet(player.x, player.y, angle, player.bulletSpeed, player.damage));
        }
    } else {
        bulletsToAdd.push(makeBullet(player.x, player.y, baseAngle, player.bulletSpeed, player.damage));
    }

    bullets.push(...bulletsToAdd);
    player.lastShot = now;
}

function makeBullet(x, y, angle, speed, dmg) {
    return {
        x,
        y,
        radius: 6,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color: "#ffe66d",
        damage: dmg,
    };
}

// wrogowie
function spawnEnemy() {
    const side = Math.floor(Math.random() * 4);
    let x, y;
    if (side === 0) {
        x = Math.random() * W;
        y = -30;
    } else if (side === 1) {
        x = W + 30;
        y = Math.random() * H;
    } else if (side === 2) {
        x = Math.random() * W;
        y = H + 30;
    } else {
        x = -30;
        y = Math.random() * H;
    }

    const enemy = {
        x,
        y,
        radius: 18,
        color: "#ff4b5c",
        speed: 1.8 + Math.random() * 0.7,
        maxHp: 70,
        hp: 70,
        touchDamage: 20,
        gems: 0,
    };

    enemies.push(enemy);
}

function updateEnemies(dt) {
    enemies.forEach((e) => {
        const angle = Math.atan2(player.y - e.y, player.x - e.x);
        const nextX = e.x + Math.cos(angle) * e.speed;
        const nextY = e.y + Math.sin(angle) * e.speed;

        const rect = {
            x: nextX - e.radius,
            y: nextY - e.radius,
            w: e.radius * 2,
            h: e.radius * 2,
        };

        if (!collidesWithObstacles(rect)) {
            e.x = nextX;
            e.y = nextY;
        }
    });
}

// pociski
function updateBullets(dt) {
    bullets.forEach((b) => {
        b.x += b.vx;
        b.y += b.vy;
    });
    bullets = bullets.filter(
        (b) => b.x > -30 && b.x < W + 30 && b.y > -30 && b.y < H + 30
    );
}

// kryształy
function spawnGem() {
    // spawn w środku mapy, ale nie w ścianie
    for (let i = 0; i < 30; i++) {
        const x = W / 2 + (Math.random() - 0.5) * 200;
        const y = H / 2 + (Math.random() - 0.5) * 200;
        const r = 10;
        const rect = { x: x - r, y: y - r, w: r * 2, h: r * 2 };
        if (!collidesWithObstacles(rect)) {
            gemsOnMap.push({ x, y, radius: r });
            break;
        }
    }
}

function updateGems() {
    // zbieranie przez gracza
    gemsOnMap = gemsOnMap.filter((g) => {
        const distVal = distance(player.x, player.y, g.x, g.y);
        if (distVal < player.radius + g.radius) {
            gems += 1;
            matchPassXp += 1;
            return false;
        }
        return true;
    });
}

// kolizje
function handleCollisions() {
    // pocisk vs wróg
    bullets.forEach((b) => {
        enemies.forEach((e) => {
            const distVal = distance(b.x, b.y, e.x, e.y);
            if (distVal < b.radius + e.radius) {
                e.hp -= b.damage;
                b._hit = true;
            }
        });
    });

    bullets = bullets.filter((b) => !b._hit);

    const before = enemies.length;
    enemies = enemies.filter((e) => e.hp > 0);
    const killed = before - enemies.length;
    if (killed > 0) {
        score += killed;
        matchCoins += killed * 5;
        matchPassXp += killed * 3;
        if (profile) profile.trophies = (profile.trophies || 0) + killed;
        updateUI();

        if (trainingMode) {
            trainingKills += killed;
            if (trainingKills >= 5 && profile) {
                trainingMode = false;
                profile.trainingDone = true;
                profile.level = Math.max(profile.level, 2);
                updateProfileAndSave();
            }
        }
    }

    // wróg vs gracz
    enemies.forEach((e) => {
        const distVal = distance(player.x, player.y, e.x, e.y);
        if (distVal < player.radius + e.radius) {
            player.hp -= 0.4 * e.touchDamage;
        }
    });

    if (player.hp <= 0) {
        player.hp = 0;
        endMatch();
    }
}

// rysowanie
function drawBackground() {
    const grad = ctx.createRadialGradient(
        W / 2,
        H / 2,
        100,
        W / 2,
        H / 2,
        W / 1.3
    );
    grad.addColorStop(0, "#283048");
    grad.addColorStop(1, "#141726");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = "rgba(255,255,255,0.04)";
    ctx.lineWidth = 1;
    const gridSize = 50;
    for (let x = 0; x < W; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
        ctx.stroke();
    }
    for (let y = 0; y < H; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
    }

    if (currentMap) {
        ctx.fillStyle = "rgba(0,0,0,0.35)";
        currentMap.obstacles.forEach((o) => {
            const x = o.x * W;
            const y = o.y * H;
            const w = o.w * W;
            const h = o.h * H;
            ctx.fillRect(x, y, w, h);
        });
    }
}

function drawPlayer() {
    const color = getPlayerColorFromSkin();

    // cień
    ctx.fillStyle = "rgba(0,0,0,0.55)";
    ctx.beginPath();
    ctx.ellipse(
        player.x + 4,
        player.y + 9,
        player.radius * 0.9,
        player.radius * 0.55,
        0,
        0,
        Math.PI * 2
    );
    ctx.fill();

    // ciało
    const grad = ctx.createRadialGradient(
        player.x - 5,
        player.y - 6,
        5,
        player.x,
        player.y,
        player.radius
    );
    grad.addColorStop(0, "#ffffff");
    grad.addColorStop(1, color);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(player.x, player.y, player.radius, 0, Math.PI * 2);
    ctx.fill();

    // lufa
    const angle = Math.atan2(mouse.y - player.y, mouse.x - player.x);
    const gunLength = player.radius + 8;
    const gx = player.x + Math.cos(angle) * gunLength;
    const gy = player.y + Math.sin(angle) * gunLength;
    ctx.strokeStyle = "#fdfdfd";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(player.x, player.y);
    ctx.lineTo(gx, gy);
    ctx.stroke();

    // nick + HP nad postacią
    if (profile) {
        ctx.font = "14px system-ui";
        ctx.fillStyle = "#ffffff";
        ctx.textAlign = "center";
        ctx.textBaseline = "bottom";
        ctx.fillText(profile.nick, player.x, player.y - player.radius - 18);

        const barW = 60;
        const barH = 6;
        const hpRatio = player.hp / player.maxHp;
        const bx = player.x - barW / 2;
        const by = player.y - player.radius - 14;

        ctx.fillStyle = "rgba(0,0,0,0.6)";
        ctx.fillRect(bx, by, barW, barH);
        ctx.fillStyle = "#00f260";
        ctx.fillRect(bx, by, barW * Math.max(0, hpRatio), barH);
        ctx.strokeStyle = "rgba(255,255,255,0.7)";
        ctx.strokeRect(bx, by, barW, barH);
    }
}

function drawEnemies() {
    enemies.forEach((e) => {
        ctx.fillStyle = "rgba(0,0,0,0.5)";
        ctx.beginPath();
        ctx.ellipse(
            e.x + 3,
            e.y + 7,
            e.radius * 0.8,
            e.radius * 0.5,
            0,
            0,
            Math.PI * 2
        );
        ctx.fill();

        const grad = ctx.createRadialGradient(
            e.x - 4,
            e.y - 4,
            4,
            e.x,
            e.y,
            e.radius
        );
        grad.addColorStop(0, "#ff9a9e");
        grad.addColorStop(1, e.color);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.radius, 0, Math.PI * 2);
        ctx.fill();

        const hpRatio = e.hp / e.maxHp;
        const barW = 26;
        const barH = 4;
        const bx = e.x - barW / 2;
        const by = e.y - e.radius - 10;
        ctx.fillStyle = "rgba(0,0,0,0.6)";
        ctx.fillRect(bx, by, barW, barH);
        ctx.fillStyle = "#ff4b5c";
        ctx.fillRect(bx, by, barW * hpRatio, barH);
    });
}

function drawBullets() {
    bullets.forEach((b) => {
        ctx.fillStyle = b.color;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        ctx.fill();
    });
}

function drawGems() {
    gemsOnMap.forEach((g) => {
        ctx.fillStyle = "#9b59b6";
        ctx.beginPath();
        ctx.arc(g.x, g.y, g.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2;
        ctx.stroke();
    });
}

// UI
function updateUI() {
    const ratio = player.hp / player.maxHp;
    hpFillEl.style.width = Math.max(0, ratio * 100) + "%";
    hpTextEl.textContent =
        Math.max(0, Math.round(player.hp)) + " / " + player.maxHp;
    enemiesEl.textContent = enemies.length;
    scoreEl.textContent = score;
    gemsEl.textContent = gems;
    mapNameEl.textContent = currentMap ? currentMap.name : "–";
    gameCoinsEl.textContent = matchCoins;
}

// pętla
function gameLoop(timestamp) {
    if (!gameRunning) return;

    if (!lastTime) lastTime = timestamp;
    const dt = timestamp - lastTime;
    lastTime = timestamp;
    enemySpawnTimer += dt;
    gemSpawnTimer += dt;

    if (enemySpawnTimer > enemySpawnInterval) {
        spawnEnemy();
        enemySpawnTimer = 0;
        enemySpawnInterval = Math.max(700, enemySpawnInterval * 0.98);
    }

    if (gemSpawnTimer > gemSpawnInterval) {
        spawnGem();
        gemSpawnTimer = 0;
    }

    updatePlayer(dt);
    updateEnemies(dt);
    updateBullets(dt);
    updateGems();
    handleCollisions();
    updateUI();

    ctx.clearRect(0, 0, W, H);
    drawBackground();
    drawGems();
    drawBullets();
    drawEnemies();
    drawPlayer();

    requestAnimationFrame(gameLoop);
}

function applyBrawlerStats() {
    const cfg = getCurrentBrawlerConfig();
    player.damage = cfg.baseDamage;
    player.reloadTime = cfg.reloadTime;
    player.bulletSpeed = cfg.bulletSpeed;
    player.pattern = cfg.pattern;
}

// start / reset meczu
function resetMatch() {
    const spawn = getSafeSpawn();
    player.x = spawn.x;
    player.y = spawn.y;
    player.hp = player.maxHp;
    bullets = [];
    enemies = [];
    gemsOnMap = [];
    score = 0;
    gems = 0;
    enemySpawnInterval = 1500;
    enemySpawnTimer = 0;
    gemSpawnInterval = 2500;
    gemSpawnTimer = 0;
    trainingKills = 0;
    matchCoins = 0;
    matchPassXp = 0;
    currentMap = MAPS[Math.floor(Math.random() * MAPS.length)];
    applyBrawlerStats();
    updateUI();
}

function startGemGrabMatch() {
    showScreen(SCREENS.GAME);
    resetMatch();
    gameRunning = true;
    lastTime = 0;

    if (!profile.trainingDone) {
        trainingMode = true;
        trainingOverlay.classList.remove("hidden");
    } else {
        trainingMode = false;
        trainingOverlay.classList.add("hidden");
    }

    endOverlay.classList.add("hidden");
    requestAnimationFrame(gameLoop);
}

function endMatch() {
    gameRunning = false;

    if (profile) {
        profile.coins += matchCoins;
        profile.passXp += matchPassXp;
        profile.level = Math.max(profile.level, 1 + Math.floor(profile.passXp / 25));
        updateProfileAndSave();
        initMenuForProfile();
    }

    finalGemsEl.textContent = gems;
    finalScoreEl.textContent = score;
    earnedCoinsEl.textContent = matchCoins;
    earnedPassXpEl.textContent = matchPassXp;
    endOverlay.classList.remove("hidden");
}

// przyciski w grze
btnStartTraining.addEventListener("click", () => {
    trainingOverlay.classList.add("hidden");
});
btnBackToMenuFromEnd.addEventListener("click", () => {
    updatePassUI();
    showScreen(SCREENS.MENU);
});
btnExitMatch.addEventListener("click", () => {
    gameRunning = false;
    updatePassUI();
    showScreen(SCREENS.MENU);
});

// ================== START APLIKACJI ==================

function initApp() {
    accounts = loadAccounts();
    const storedNick = loadCurrentNick();

    if (storedNick && accounts[storedNick]) {
        setCurrentProfile(storedNick);
        initMenuForProfile();
        buildPassUI();
        showScreen(SCREENS.MENU);
    } else {
        showScreen(SCREENS.AUTH);
        buildPassUI();
    }
}

initApp();

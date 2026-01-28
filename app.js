// ============================================
// 🇵🇱 POLSKI SYSTEM KREDYTU SPOŁECZNEGO
// Ministerstwo Dobrego Zachowania
// ============================================

const POSITIVE_ACTIONS = [
    { id: "p1", text: "Ustąpiłem miejsca w autobusie babci z siatkami", points: 50, icon: "🚌" },
    { id: "p2", text: "Zjadłem obiad u mamy w niedzielę", points: 80, icon: "🍲" },
    { id: "p3", text: "Powiedziałem 'Dzień dobry' sąsiadowi na klatce", points: 30, icon: "👋" },
    { id: "p4", text: "Zrobiłem zapas słoików na zimę", points: 60, icon: "🫙" },
    { id: "p5", text: "Zaparkowałem MIĘDZY liniami (nie na trawniku)", points: 100, icon: "🅿️" },
    { id: "p6", text: "Nie narzekałem przez cały dzień", points: 200, icon: "😶" },
    { id: "p7", text: "Nakarmiłem kota sąsiada podczas jego urlopu", points: 40, icon: "🐱" },
    { id: "p8", text: "Podzieliłem się przepisem na bigos", points: 70, icon: "📝" },
    { id: "p9", text: "Stanąłem w kolejce bez narzekania", points: 45, icon: "🧍" },
    { id: "p10", text: "Wziąłem udział w Powstaniu Grillowym (majówka)", points: 90, icon: "🔥" },
    { id: "p11", text: "Powiedziałem 'Smacznego' nieznajomemu w restauracji", points: 35, icon: "🍽️" },
    { id: "p12", text: "Naprawiłem coś taśmą klejącą zamiast wyrzucić", points: 55, icon: "🔧" },
    { id: "p13", text: "Przyniosłem sernik na spotkanie w pracy", points: 65, icon: "🍰" },
    { id: "p14", text: "Znałem wszystkie słowa hymnu (łącznie z 4. zwrotką)", points: 150, icon: "🎵" },
    { id: "p15", text: "Odmówiłem picia wódki i zaproponowałem herbatę", points: -20, icon: "🍵" },
];

const NEGATIVE_ACTIONS = [
    { id: "n1", text: "Zapomniałem o imieninach cioci Haliny", points: -80, icon: "😰" },
    { id: "n2", text: "Powiedziałem że pierogi ruskie to właściwie ukraińskie", points: -150, icon: "🥟" },
    { id: "n3", text: "Nie zjadłem wszystkiego z talerza u babci", points: -100, icon: "👵" },
    { id: "n4", text: "Zaparkowałem na trawniku pod blokiem", points: -60, icon: "🚗" },
    { id: "n5", text: "Kupiłem gotowe pierogi zamiast zrobić domowe", points: -70, icon: "🏪" },
    { id: "n6", text: "Nie wiedziałem kto wygrał ostatni mecz reprezentacji", points: -40, icon: "⚽" },
    { id: "n7", text: "Powiedziałem że zupa pomidorowa mamy mogłaby być lepsza", points: -200, icon: "🍅" },
    { id: "n8", text: "Użyłem ketchupu do schabowego", points: -90, icon: "🫗" },
    { id: "n9", text: "Nie dałem napiwku dostawcy pizzy", points: -50, icon: "🍕" },
    { id: "n10", text: "Wyrzuciłem jedzenie zamiast dać sąsiadowi", points: -65, icon: "🗑️" },
    { id: "n11", text: "Odmówiłem trzeciego dokładki u cioci", points: -110, icon: "🍽️" },
    { id: "n12", text: "Wstawiłem ananasa na pizzę w towarzystwie", points: -75, icon: "🍍" },
    { id: "n13", text: "Narzekałem na pogodę krócej niż 5 minut", points: -30, icon: "🌧️" },
    { id: "n14", text: "Nie miałem gotówki 'na wszelki wypadek'", points: -45, icon: "💸" },
    { id: "n15", text: "Przyznałem się że nie lubię oscypka", points: -120, icon: "🧀" },
];

const RANKS = [
    { min: 0, max: 199, name: "Zdrajca Pieroga", icon: "💀", color: "#4a0000" },
    { min: 200, max: 399, name: "Podejrzany Element", icon: "🕵️", color: "#8b0000" },
    { min: 400, max: 599, name: "Obywatel na Obserwacji", icon: "👁️", color: "#cc4400" },
    { min: 600, max: 799, name: "Przeciętny Janusz", icon: "🧔", color: "#cc8800" },
    { min: 800, max: 999, name: "Solidny Sąsiad", icon: "🤝", color: "#888800" },
    { min: 1000, max: 1199, name: "Wzorowy Obywatel", icon: "🏅", color: "#228822" },
    { min: 1200, max: 1399, name: "Obrońca Tradycji", icon: "⚔️", color: "#006600" },
    { min: 1400, max: 1599, name: "Strażnik Bigosu", icon: "🛡️", color: "#004488" },
    { min: 1600, max: 1799, name: "Rycerz Schabowego", icon: "🗡️", color: "#0000aa" },
    { min: 1800, max: 2000, name: "Bohater Narodowy", icon: "🦅", color: "#880088" },
];

const PRIVILEGES = [
    { minScore: 0, text: "🚫 Zakaz kupowania bigosu — musisz robić własny", type: "penalty" },
    { minScore: 0, text: "🚫 Twoje imieniny zostają wykreślone z kalendarza", type: "penalty" },
    { minScore: 200, text: "🚫 Babcia przestaje do Ciebie dzwonić", type: "penalty" },
    { minScore: 400, text: "⚠️ Obowiązkowe przeprosiny do sąsiadów co tydzień", type: "penalty" },
    { minScore: 600, text: "⚠️ Dozwolone narzekanie max. 2h dziennie", type: "warning" },
    { minScore: 800, text: "✅ Możesz używać wózka w Biedronce bez złotówki", type: "reward" },
    { minScore: 1000, text: "✅ Prawo do mówienia 'za moich czasów...' ", type: "reward" },
    { minScore: 1200, text: "🌟 Darmowy kompot u babci przez cały rok", type: "reward" },
    { minScore: 1400, text: "🌟 Pierwszeństwo w kolejce na poczcie", type: "reward" },
    { minScore: 1600, text: "🏆 Dostajesz najlepszy kawałek sernika na imieninach", type: "reward" },
    { minScore: 1800, text: "👑 Zostajesz oficjalnym sołtysem klatki schodowej", type: "reward" },
];

const DAILY_FACTS = [
    "Przypominamy: prawdziwy Polak robi zapasy na zimę od lipca.",
    "Wg najnowszych badań, narzekanie poprawia krążenie. Narzekaj patriotycznie!",
    "Obywatelu! Czy pochwaliłeś dziś zupę swojej mamy? Twój wynik tego wymaga.",
    "Uwaga: parkowanie na trawniku pod blokiem nie jest sportem narodowym. Jeszcze.",
    "Ministerstwo informuje: pierogi ruskie to pierogi POLSKIE. Dyskusja zamknięta.",
    "Czy wiesz, że słoik ogórków kiszonych to polska waluta zamienna?",
    "Alert pogodowy: jest za zimno, za gorąco, za mokro lub za sucho. Jak zwykle.",
    "Babcia dzwoniła. Chce wiedzieć czy jadłeś. Jedz, bo punkt stracisz.",
    "Ministerstwo ostrzega: brak gotówki 'na wszelki wypadek' jest zagrożeniem narodowym.",
    "Uwaga! Sezon grillowy = sezon patriotyczny. Każda kiełbasa to punkt!",
    "Informujemy: mówienie 'Smacznego' nieznajomym to obowiązek, nie opcja.",
    "Sąsiad widział, że nie sortujesz śmieci. Twój wynik został zanotowany.",
    "Obywatelu! Czy masz w domu zapas herbaty? Ministerstwo przypomina: minimum 5 rodzajów.",
    "Kto nie je schabowego w niedzielę, ten nie kocha Ojczyzny. Tak mówi dekret.",
    "Uwaga: używanie ketchupu do schabowego jest traktowane jak zdrada stanu.",
    "Departament Grillowania informuje: sezon kiełbasiany trwa od marca do marca.",
    "Przypominamy: znajomość 4. zwrotki hymnu daje automatyczny bonus patriotyczny.",
];

const NEIGHBOR_NAMES = [
    "Janusz K.", "Grażyna W.", "Mirosław Z.", "Halina P.", "Zbyszek M.",
    "Teresa N.", "Wiesław B.", "Bożena S.", "Krzysztof J.", "Danuta R.",
    "Ryszard Ł.", "Elżbieta D.", "Henryk T.", "Jadwiga F.", "Tadeusz G.",
];

// ============= STATE =============
let state = loadState();

function loadState() {
    const saved = localStorage.getItem("polishSocialCredit");
    if (saved) return JSON.parse(saved);
    return {
        score: 1000,
        history: [],
        neighbors: generateNeighbors(),
    };
}

function saveState() {
    localStorage.setItem("polishSocialCredit", JSON.stringify(state));
}

function generateNeighbors() {
    return NEIGHBOR_NAMES.map(name => ({
        name,
        score: Math.floor(Math.random() * 1600) + 200,
    })).sort((a, b) => b.score - a.score);
}

// ============= RENDERING =============
function getRank(score) {
    return RANKS.find(r => score >= r.min && score <= r.max) || RANKS[0];
}

function clampScore(score) {
    return Math.max(0, Math.min(2000, score));
}

function updateScoreDisplay() {
    const score = state.score;
    const rank = getRank(score);

    document.getElementById("scoreNumber").textContent = score;
    document.getElementById("rankText").textContent = rank.name;
    document.getElementById("rankIcon").textContent = rank.icon;

    const circle = document.getElementById("scoreCircle");
    circle.style.borderColor = rank.color;
    circle.style.boxShadow = `0 0 30px ${rank.color}55, 0 0 60px ${rank.color}22`;

    const bar = document.getElementById("scoreBar");
    bar.style.width = `${(score / 2000) * 100}%`;
    bar.style.backgroundColor = rank.color;

    const badge = document.getElementById("rankBadge");
    badge.style.backgroundColor = rank.color + "22";
    badge.style.borderColor = rank.color;
}

function renderActions() {
    const positiveContainer = document.getElementById("positiveActions");
    const negativeContainer = document.getElementById("negativeActions");

    positiveContainer.innerHTML = POSITIVE_ACTIONS.map(a => `
        <button class="action-btn positive" onclick="doAction('positive', '${a.id}')">
            <span class="action-icon">${a.icon}</span>
            <span class="action-text">${a.text}</span>
            <span class="action-points">${a.points > 0 ? '+' : ''}${a.points} pkt</span>
        </button>
    `).join("");

    negativeContainer.innerHTML = NEGATIVE_ACTIONS.map(a => `
        <button class="action-btn negative" onclick="doAction('negative', '${a.id}')">
            <span class="action-icon">${a.icon}</span>
            <span class="action-text">${a.text}</span>
            <span class="action-points">${a.points} pkt</span>
        </button>
    `).join("");
}

function renderHistory() {
    const container = document.getElementById("historyList");
    if (state.history.length === 0) {
        container.innerHTML = `<p class="empty-history">Brak zarejestrowanych zachowań. Zacznij raportować, Obywatelu!</p>`;
        return;
    }

    const recent = state.history.slice(-20).reverse();
    container.innerHTML = recent.map(h => `
        <div class="history-item ${h.points >= 0 ? 'positive' : 'negative'}">
            <span class="history-icon">${h.icon}</span>
            <span class="history-text">${h.text}</span>
            <span class="history-points">${h.points > 0 ? '+' : ''}${h.points} pkt</span>
            <span class="history-time">${h.time}</span>
        </div>
    `).join("");
}

function renderPrivileges() {
    const container = document.getElementById("privilegesList");
    const applicable = PRIVILEGES.filter(p => {
        if (p.type === "penalty") return state.score < p.minScore + 200;
        if (p.type === "warning") return state.score >= p.minScore && state.score < p.minScore + 200;
        return state.score >= p.minScore;
    });

    container.innerHTML = applicable.map(p => `
        <div class="privilege-item ${p.type}">
            ${p.text}
        </div>
    `).join("");
}

function renderLeaderboard() {
    const container = document.getElementById("leaderboard");
    const allEntries = [...state.neighbors, { name: "🫵 TY", score: state.score, isPlayer: true }]
        .sort((a, b) => b.score - a.score);

    container.innerHTML = allEntries.map((entry, idx) => {
        const rank = getRank(entry.score);
        const medal = idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : `${idx + 1}.`;
        return `
            <div class="leaderboard-item ${entry.isPlayer ? 'player' : ''}">
                <span class="lb-rank">${medal}</span>
                <span class="lb-name">${entry.name}</span>
                <span class="lb-score" style="color: ${rank.color}">${entry.score} pkt</span>
                <span class="lb-badge">${rank.icon} ${rank.name}</span>
            </div>
        `;
    }).join("");
}

function renderDailyFact() {
    const fact = DAILY_FACTS[Math.floor(Math.random() * DAILY_FACTS.length)];
    document.getElementById("dailyFact").textContent = fact;
}

// ============= ACTIONS =============
function doAction(type, id) {
    const list = type === "positive" ? POSITIVE_ACTIONS : NEGATIVE_ACTIONS;
    const action = list.find(a => a.id === id);
    if (!action) return;

    state.score = clampScore(state.score + action.points);
    state.history.push({
        text: action.text,
        points: action.points,
        icon: action.icon,
        time: new Date().toLocaleTimeString("pl-PL", { hour: "2-digit", minute: "2-digit" }),
    });

    // Neighbors also do stuff randomly
    state.neighbors.forEach(n => {
        if (Math.random() < 0.3) {
            n.score = clampScore(n.score + Math.floor(Math.random() * 80) - 30);
        }
    });

    saveState();
    updateAll();
    animateScore(action.points);
}

function animateScore(points) {
    const el = document.getElementById("scoreCircle");
    el.classList.add(points >= 0 ? "pulse-positive" : "pulse-negative");
    setTimeout(() => {
        el.classList.remove("pulse-positive", "pulse-negative");
    }, 600);

    // Floating points indicator
    const float = document.createElement("div");
    float.className = `float-points ${points >= 0 ? 'positive' : 'negative'}`;
    float.textContent = `${points > 0 ? '+' : ''}${points}`;
    document.querySelector(".score-section").appendChild(float);
    setTimeout(() => float.remove(), 1500);
}

function resetHistory() {
    state.score = clampScore(state.score - 50);
    state.history.push({
        text: "Próba wymazania historii — Ministerstwo widzi wszystko!",
        points: -50,
        icon: "👁️",
        time: new Date().toLocaleTimeString("pl-PL", { hour: "2-digit", minute: "2-digit" }),
    });
    saveState();
    updateAll();
}

function updateAll() {
    updateScoreDisplay();
    renderHistory();
    renderPrivileges();
    renderLeaderboard();
}

// ============= INIT =============
document.addEventListener("DOMContentLoaded", () => {
    renderActions();
    renderDailyFact();
    updateAll();

    document.getElementById("resetBtn").addEventListener("click", resetHistory);
    document.getElementById("newFactBtn").addEventListener("click", renderDailyFact);
});

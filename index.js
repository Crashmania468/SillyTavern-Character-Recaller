const MODULE_NAME = 'character_recaller';
const LEGACY_MODULE_NAME = 'card_macros';
const MAX_CUSTOM_COMBOS = 10;
const DEFAULT_LORE_ICON = '📖';

const PRESET_COLOR_PALETTE = [
    '#b06cff', '#ff5c8a', '#00c2a8', '#ff8c42', '#e056fd', '#ff6b6b',
    '#20bf6b', '#f7b731', '#a55eea', '#0fb9b1', '#fd79a8', '#74b9ff',
];
const QUICK_EMOJIS = ['📖', '⚔️', '🛡️', '✨', '❤️', '🔥', '⚡', '👑', '💀', '🧬', '🎭', '🕵️', '💎', '🌟', '🌙', '🔮'];

const DEFAULT_THEME = {
    srcChat: '#4caf7d', srcScenario: '#4d9eff', srcPreset: '#b06cff', srcOverride: '#f5b041',
    presetTitle: '#eef0f7',
    bg: 'rgba(10, 10, 14, 0.96)', text: '#e8eaf0', muted: 'rgb(176, 176, 176)',
    accent: 'rgb(24, 71, 255)', accentDim: 'rgba(0, 51, 255, 0.4)', accentBg: 'rgba(98, 160, 234, 0.08)',
    headerBg: 'rgba(255, 255, 255, 0.04)', inputBg: 'rgba(0, 0, 0, 0.35)', danger: '#ff5c5c',
    border: '2px solid rgba(255, 255, 255, 0.09)', radius: '10px', blur: 'blur(14px)', font: 'system-ui, sans-serif',
};

const DEFAULT_COMBO = ['description', 'personality'];
const DEFAULT_PLACEMENT = {
    strategy: 'constant',
    position: 'before_char',
    depth: 4,
    order: 100,
    trigger: 100,
    outletName: '',
    field: 'description',
    customCombo: [...DEFAULT_COMBO],
};

const COMBO_FIELDS = [
    { key: 'name', short: 'Name', heading: 'Name' },
    { key: 'description', short: 'Desc', heading: 'Description' },
    { key: 'personality', short: 'Pers', heading: 'Personality' },
    { key: 'scenario', short: 'Scen', heading: 'Scenario' },
    { key: 'mes_example', short: 'Examples', heading: 'Dialogue Examples' },
    { key: 'first_mes', short: 'First Mes', heading: 'First Message' },
    { key: 'system_prompt', short: 'Sys Prompt', heading: 'System Prompt' },
    { key: 'post_history_instructions', short: 'Post-Hist', heading: 'Post-History Instructions' },
    { key: 'creator_notes', short: 'Notes', heading: "Creator's Notes" },
    { key: 'tags', short: 'Tags', heading: 'Tags' },
];

const SOURCE_COLOR_FIELDS = [
    { key: 'srcChat', label: 'This Chat Color' },
    { key: 'srcScenario', label: 'This Scenario Color' },
    { key: 'srcPreset', label: 'Preset Color (default)' },
    { key: 'srcOverride', label: 'Override Color' },
    { key: 'presetTitle', label: 'Preset Title Color (default)' },
];

const THEME_FIELDS = [
    { key: 'bg', label: 'Background', isColor: true },
    { key: 'text', label: 'Text', isColor: true },
    { key: 'muted', label: 'Muted Text', isColor: true },
    { key: 'accent', label: 'Accent', isColor: true },
    { key: 'accentDim', label: 'Accent Dim', isColor: true },
    { key: 'accentBg', label: 'Accent BG', isColor: true },
    { key: 'headerBg', label: 'Header BG', isColor: true },
    { key: 'inputBg', label: 'Input BG', isColor: true },
    { key: 'danger', label: 'Disabled / Danger Color', isColor: true },
    { key: 'blur', label: 'Blur', isColor: false },
    { key: 'border', label: 'Border', isColor: false },
    { key: 'radius', label: 'Corner Radius', isColor: false },
    { key: 'font', label: 'Font Family', isColor: false },
];

const DEFAULT_SETTINGS = {
    enabled: true, showFloatingButton: true, floatingButtonPos: null, missingMode: 'empty',
    defaultField: 'description', defaultMacroCombo: [...DEFAULT_COMBO], replaceCharMacro: true, replaceUserMacro: true,
    defaultViewMode: 'remember', lastViewMode: 'list', imageQuality: 'thumbnail', galleryCardSize: 126,
    animationsEnabled: true, solidNoBlur: false, presetDensity: 'showcase',
    pageSizeMode: '25', pageSizeCustom: 25, panelSize: 'default', dragMode: 'disabled',
    closeOnOutsideClick: false, defaultPlacement: { ...DEFAULT_PLACEMENT, customCombo: [...DEFAULT_COMBO] },
    customCombos: [], pinnedLorebooks: [], loreIcons: {}, loreImages: {},
    hiddenCards: [], hiddenLore: [],
    chats: {}, scenarios: {}, chatLore: {}, scenarioLore: {}, presets: [], chatPresets: {}, scenarioPresets: {},
    theme: { ...DEFAULT_THEME },
};

const FIELD_ALIASES = {
    name: 'name', description: 'description', desc: 'description', personality: 'personality', pers: 'personality',
    scenario: 'scenario', scen: 'scenario', first_mes: 'first_mes', first_message: 'first_mes', first: 'first_mes',
    greeting: 'first_mes', mes_example: 'mes_example', examples: 'mes_example', example: 'mes_example', dialogue: 'mes_example',
    creator_notes: 'creator_notes', creatorcomment: 'creator_notes', notes: 'creator_notes',
    system_prompt: 'system_prompt', system: 'system_prompt', post_history_instructions: 'post_history_instructions',
    phi: 'post_history_instructions', jailbreak: 'post_history_instructions', tags: 'tags',
    custom: 'custom_combo', custom_combo: 'custom_combo', description_personality: 'description_personality',
    desc_pers: 'description_personality', all: 'all', profile: 'all', summary: 'all',
};

const POSITION_OPTIONS = [
    { value: 'before_char', label: '↑ Char' },
    { value: 'after_char', label: '↓ Char' },
    { value: 'before_em', label: '↑ EM' },
    { value: 'after_em', label: '↓ EM' },
    { value: 'before_an', label: '↑ AN' },
    { value: 'after_an', label: '↓ AN' },
    { value: 'at_depth_system', label: '@D ⚙️ System' },
    { value: 'at_depth_user', label: '@D 👤 User' },
    { value: 'at_depth_assistant', label: '@D 🤖 Assistant' },
    { value: 'outlet', label: '➡️ Outlet' },
];
const WI_NUM_TO_POS = {
    0: 'before_char', 1: 'after_char', 2: 'before_an', 3: 'after_an',
    5: 'before_em', 6: 'after_em', 7: 'outlet',
};
const POSITION_TO_WI = {
    before_char: { position: 0, role: 0 },
    after_char: { position: 1, role: 0 },
    before_an: { position: 2, role: 0 },
    after_an: { position: 3, role: 0 },
    at_depth_system: { position: 4, role: 0 },
    at_depth_user: { position: 4, role: 1 },
    at_depth_assistant: { position: 4, role: 2 },
    before_em: { position: 5, role: 0 },
    after_em: { position: 6, role: 0 },
    outlet: { position: 7, role: 0 },
};

const BASE_FIELD_OPTIONS = [
    { value: 'default', label: 'Default' },
    { value: 'description', label: 'Description' },
    { value: 'personality', label: 'Personality' },
    { value: 'scenario', label: 'Scenario' },
    { value: 'all', label: 'Full Profile' },
    { value: 'mes_example', label: 'Examples' },
];

let macrosRegistered = false, slashRegistered = false, wiHookRegistered = false, inlineDialogCallback = null;
const activeStack = new Set(), loreBookCache = new Map(), lazyCharCache = new Map(), tokenCache = new Map();
const expandedPresetDescs = new Set(), registeredPulseClasses = new Set(), draftPlacementMap = new Map();

function getDraftKey(kind, key) {
    const sc = getTargetScopeForEdits();
    const scopeId = sc === 'presets' ? (uiState.editingPresetId || '') : (sc === 'chat' ? (getCurrentChatKey() || '') : (getCurrentScenarioAvatar() || ''));
    return `${sc}|${scopeId}|${kind}|${key}`;
}

async function copyTextWithFallback(text) {
    if (window.isSecureContext && navigator.clipboard?.writeText) {
        try { await navigator.clipboard.writeText(text); return true; } catch {}
    }
    try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-9999px';
        ta.style.left = '-9999px';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        ta.setSelectionRange(0, text.length);
        const ok = document.execCommand('copy');
        document.body.removeChild(ta);
        return Boolean(ok);
    } catch { return false; }
}

function renderTokenBudget(items) {
    const bg = computeBudgetSummary(items), parts = [];
    if (bg.constant > 0) parts.push(`<span class="cr-tok-seg is-const">Constant: <b>~${formatTok(bg.constant)}</b></span>`);
    if (bg.keyword > 0) parts.push(`<span class="cr-tok-seg is-key">Keyword: <b>~${formatTok(bg.keyword)}</b></span>`);
    $('#cr_token_budget').toggleClass('cr-hidden', !parts.length)
        .html(parts.length ? `<span class="cr-tok-lbl">Active Tokens:</span>${parts.join('<span class="cr-tok-sep">|</span>')}` : '');
}
let lastActiveSTEntries = new Set(), charMapCache = { ref: null, len: -1, byAvatar: new Map() }, lastMacroMap = new Map();
let searchTimer = null, presetSearchTimer = null;

const uiState = {
    tab: 'chat', loreScope: 'chat', viewMode: 'list', showTheme: false, settingsTab: 'general',
    search: '', filter: 'all', presetSearch: '', presetCharFilter: '', page: 1,
    editingPresetId: null, editorPresetId: null, editorDescMode: 'preview', editorImageDraft: '', popoverItem: null,
};

const measureCanvas = document.createElement('canvas'), measureCtx = measureCanvas.getContext('2d');

function normalizeComboArray(arr) {
    if (!Array.isArray(arr)) return [];
    const valid = new Set(COMBO_FIELDS.map(f => f.key));
    const picked = new Set(arr.map(x => FIELD_ALIASES[String(x).toLowerCase()]).filter(k => valid.has(k)));
    return COMBO_FIELDS.map(f => f.key).filter(k => picked.has(k));
}

function getSettings() {
    const ctx = globalThis.SillyTavern?.getContext?.();
    if (!ctx) {
        return {
            ...DEFAULT_SETTINGS,
            defaultMacroCombo: [...DEFAULT_COMBO],
            defaultPlacement: { ...DEFAULT_PLACEMENT, customCombo: [...DEFAULT_COMBO] },
            theme: { ...DEFAULT_THEME },
        };
    }
    if (!ctx.extensionSettings[MODULE_NAME]) {
        const l = ctx.extensionSettings[LEGACY_MODULE_NAME];
        ctx.extensionSettings[MODULE_NAME] = l ? { ...l } : {};
    }
    const s = ctx.extensionSettings[MODULE_NAME];
    if (s.dragMode === undefined && s.allowPanelDrag !== undefined) s.dragMode = s.allowPanelDrag ? 'enabled' : 'disabled';
    for (const [k, v] of Object.entries(DEFAULT_SETTINGS)) {
        if (s[k] === undefined) {
            s[k] = k === 'theme' ? { ...DEFAULT_THEME }
                : k === 'defaultPlacement' ? { ...DEFAULT_PLACEMENT, customCombo: [...DEFAULT_COMBO] }
                : k === 'defaultMacroCombo' ? [...DEFAULT_COMBO]
                : Array.isArray(v) ? []
                : (v && typeof v === 'object') ? {} : v;
        }
    }
    if (s.injectionEnabled !== undefined && s.enabled === undefined) s.enabled = Boolean(s.injectionEnabled);
    if (s.viewMode && !s.lastViewMode) s.lastViewMode = s.viewMode;
    for (const k of ['chats', 'scenarios', 'chatLore', 'scenarioLore', 'loreImages', 'loreIcons', 'chatPresets', 'scenarioPresets']) s[k] ??= {};
    for (const k of ['presets', 'customCombos', 'pinnedLorebooks', 'hiddenCards', 'hiddenLore']) if (!Array.isArray(s[k])) s[k] = [];
    if (!Array.isArray(s.defaultMacroCombo)) s.defaultMacroCombo = [...DEFAULT_COMBO];
    s.defaultPlacement ??= {};
    for (const [k, v] of Object.entries(DEFAULT_PLACEMENT)) {
        if (s.defaultPlacement[k] === undefined) s.defaultPlacement[k] = k === 'customCombo' ? [...DEFAULT_COMBO] : v;
    }
    if (!Array.isArray(s.defaultPlacement.customCombo)) s.defaultPlacement.customCombo = [...DEFAULT_COMBO];
    s.theme ??= {};
    if (s.theme.srcChat === undefined && s.theme.success !== undefined) s.theme.srcChat = s.theme.success;
    for (const [k, v] of Object.entries(DEFAULT_THEME)) if (s.theme[k] === undefined) s.theme[k] = v;
    return s;
}

function getCharByAvatarMap() {
    const chars = globalThis.SillyTavern?.getContext?.()?.characters;
    if (!Array.isArray(chars)) return new Map();
    if (charMapCache.ref !== chars || charMapCache.len !== chars.length) {
        const m = new Map();
        for (const c of chars) if (c?.avatar) m.set(c.avatar, c);
        charMapCache = { ref: chars, len: chars.length, byAvatar: m };
    }
    return charMapCache.byAvatar;
}

function isLazyStub(c) { return Boolean(c && c.description === undefined && c.data?.description === undefined); }
function getFullCharObject(av) { const s = getCharByAvatarMap().get(av); return (s && !isLazyStub(s)) ? s : (lazyCharCache.get(av) || s || null); }

async function prefetchCharIfStub(av) {
    if (!av || lazyCharCache.has(av)) return lazyCharCache.get(av) || null;
    const stub = getCharByAvatarMap().get(av);
    if (stub && !isLazyStub(stub)) return stub;
    const ctx = globalThis.SillyTavern?.getContext?.();
    if (!ctx?.getRequestHeaders) return null;
    try {
        const r = await fetch('/api/characters/get', {
            method: 'POST', headers: ctx.getRequestHeaders(), body: JSON.stringify({ avatar_url: av }),
        });
        if (!r.ok) return null;
        const f = await r.json();
        if (f && typeof f === 'object') { lazyCharCache.set(av, f); tokenCache.clear(); return f; }
    } catch {}
    return null;
}

async function ensureActiveCharsPrefetched() {
    const s = getSettings(), ck = getCurrentChatKey(), sa = getCurrentScenarioAvatar();
    const avs = new Set([...Object.keys((sa && s.scenarios?.[sa]) || {}), ...Object.keys((ck && s.chats?.[ck]) || {})]);
    for (const p of [...getLinkedPresets('chat', ck), ...getLinkedPresets('scenario', sa)]) {
        for (const a of Object.keys(p.entries || {})) avs.add(a);
    }
    const jobs = [];
    for (const av of avs) {
        const st = getCharByAvatarMap().get(av);
        if (st && isLazyStub(st) && !lazyCharCache.has(av)) jobs.push(prefetchCharIfStub(av));
    }
    if (jobs.length) await Promise.all(jobs);
}
function hasUnloadedLazyStubs() {
    const ch = globalThis.SillyTavern?.getContext?.()?.characters;
    return Array.isArray(ch) && ch.length >= 2 && ch.some(c => isLazyStub(c) && !lazyCharCache.has(c.avatar));
}

function estimateTokens(t) { const l = t ? String(t).length : 0; return l ? Math.max(1, Math.ceil(l / 4)) : 0; }
function formatTok(n) { return n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n); }
function getItemTokenEstimate(kind, key, cfg) {
    const ctx = globalThis.SillyTavern?.getContext?.(), s = getSettings();
    if (!ctx) return 0;
    if (kind === 'lore') {
        const p = parseLoreKey(key), raw = p ? loreBookCache.get(p.bookName)?.entries?.[p.uid] : null;
        return estimateTokens(raw?.content || '');
    }
    const ch = getFullCharObject(key);
    if (!ch) return 0;
    const ud = !cfg.field || cfg.field === 'default';
    const fk = ud ? (s.defaultPlacement?.field || s.defaultField) : cfg.field;
    const cb = ud ? (s.defaultPlacement?.customCombo || s.defaultMacroCombo) : (cfg.customCombo || s.defaultPlacement?.customCombo);
    const ck = `${key}|${fk}|${Array.isArray(cb) ? cb.join(',') : ''}|${s.replaceCharMacro ? 1 : 0}|${s.replaceUserMacro ? 1 : 0}`;
    if (tokenCache.has(ck)) return tokenCache.get(ck);
    const tok = estimateTokens(resolveCardContent(ch, fk, ctx, s, cb) || '');
    tokenCache.set(ck, tok);
    return tok;
}
function computeBudgetSummary(items) {
    let constant = 0, keyword = 0;
    for (const it of items) {
        if (!it.entry.cfg.enabled) continue;
        const t = getItemTokenEstimate(it.kind, it.key, it.entry.cfg);
        if (it.entry.cfg.strategy === 'keyword') keyword += t; else constant += t;
    }
    return { constant, keyword };
}

function getLorebookIcon(b) {
    const icons = getSettings().loreIcons;
    return (icons && Object.prototype.hasOwnProperty.call(icons, b))
        ? String(icons[b] ?? '').trim()
        : DEFAULT_LORE_ICON;
}
function getPresetColor(p) { return String(p?.color ?? '').trim() || getSettings().theme.srcPreset || DEFAULT_THEME.srcPreset; }
function pickRandomPresetColor() {
    const used = new Set(getSettings().presets.map(p => String(p.color || '').toLowerCase()));
    const pool = PRESET_COLOR_PALETTE.filter(c => !used.has(c.toLowerCase()));
    const arr = pool.length ? pool : PRESET_COLOR_PALETTE;
    return arr[Math.floor(Math.random() * arr.length)];
}
function getUniqueName(raw, list, fb) {
    const b = String(raw ?? '').trim() || fb;
    const set = new Set(list.map(n => String(n ?? '').trim().toLowerCase()));
    if (!set.has(b.toLowerCase())) return b;
    let n = 2;
    while (set.has(`${b} (${n})`.toLowerCase())) n++;
    return `${b} (${n})`;
}

// ---------- Hidden Items Helpers ----------

function isItemHidden(kind, key) {
    const s = getSettings();
    return kind === 'lore' ? s.hiddenLore.includes(key) : s.hiddenCards.includes(key);
}

function toggleItemHidden(kind, key) {
    const s = getSettings();
    const arrKey = kind === 'lore' ? 'hiddenLore' : 'hiddenCards';
    const idx = s[arrKey].indexOf(key);
    if (idx === -1) s[arrKey].push(key);
    else s[arrKey].splice(idx, 1);
    SillyTavern.getContext().saveSettingsDebounced();
    return idx === -1;
}

// ---------- Multi-Preset Pulse Keyframes ----------

function ensurePulseStyleEl() {
    let el = document.getElementById('cr_pulse_keyframes');
    if (!el) {
        el = document.createElement('style');
        el.id = 'cr_pulse_keyframes';
        document.head.appendChild(el);
    }
    return el;
}

function getPulseClassForColors(colors) {
    const distinct = [];
    const seen = new Set();
    for (const raw of colors) {
        const c = String(raw || '').trim();
        if (!c) continue;
        const lo = c.toLowerCase();
        if (!seen.has(lo)) { seen.add(lo); distinct.push(c); }
    }
    if (distinct.length < 2) return '';
    const sig = distinct.map(c => c.toLowerCase()).join('|');
    const hash = hashStringToUid(sig).toString(36);
    const cls = `cr-pulse-${hash}`;
    if (!registeredPulseClasses.has(cls)) {
        const kf = `crPulse_${hash}`;
        const dur = Math.min(12, Math.max(4.4, distinct.length * 2.2)).toFixed(1);
        const stops = distinct.map((c, i) => `${((i / distinct.length) * 100).toFixed(2)}% { --cr-item-color: ${c}; }`);
        stops.push(`100% { --cr-item-color: ${distinct[0]}; }`);
        const rule = `
@keyframes ${kf} { ${stops.join(' ')} }
.${cls} { --cr-item-color: ${distinct[0]}; animation: ${kf} ${dur}s ease-in-out infinite; }
#cr_card_popover.${cls}.cr-open { animation: crPopFree 0.14s cubic-bezier(0.2, 0.85, 0.3, 1), ${kf} ${dur}s ease-in-out infinite; }`;
        ensurePulseStyleEl().appendChild(document.createTextNode(rule));
        registeredPulseClasses.add(cls);
    }
    return cls;
}

function clearPulseClasses($el) {
    if (!$el?.length) return;
    const toRemove = [...$el[0].classList].filter(c => c.startsWith('cr-pulse-') || c === 'is-multi-preset');
    if (toRemove.length) $el.removeClass(toRemove.join(' '));
}

function applyEntryColorAndPulse($el, entry) {
    if (!$el?.length) return;
    clearPulseClasses($el);
    if (entry?.source !== 'override' && entry?.pulseClass) {
        $el[0].style.removeProperty('--cr-item-color');
        $el.addClass(`is-multi-preset ${entry.pulseClass}`);
    } else if (entry?.source === 'preset' && entry.sourceColor) {
        $el[0].style.setProperty('--cr-item-color', entry.sourceColor);
    } else {
        $el[0].style.removeProperty('--cr-item-color');
    }
}

// ---------- Server File Uploads ----------

async function uploadImageToSTFiles(dataUrl, prefix = 'img') {
    const ctx = globalThis.SillyTavern?.getContext?.();
    if (!ctx?.getRequestHeaders || !String(dataUrl).startsWith('data:')) return dataUrl;
    try {
        const r = await fetch('/api/files/upload', {
            method: 'POST', headers: ctx.getRequestHeaders(),
            body: JSON.stringify({ name: `character-recaller_${prefix}_${Date.now()}_${Math.floor(Math.random() * 1e4)}.jpg`, data: String(dataUrl).split(',')[1] }),
        });
        return r.ok ? ((await r.json())?.path || dataUrl) : dataUrl;
    } catch { return dataUrl; }
}
async function deleteUploadedFileIfOwned(path) {
    if (!path || !String(path).includes('character-recaller_')) return;
    const ctx = globalThis.SillyTavern?.getContext?.();
    if (!ctx?.getRequestHeaders) return;
    try { await fetch('/api/files/delete', { method: 'POST', headers: ctx.getRequestHeaders(), body: JSON.stringify({ path }) }); } catch {}
}

function isMobileDevice() {
    return Boolean(window.matchMedia?.('(max-width: 768px)').matches || (window.matchMedia?.('(pointer: coarse)').matches && window.innerWidth <= 1024));
}
function isDragEnabledNow() {
    const m = getSettings().dragMode || 'disabled';
    return m === 'enabled' ? true : m === 'disabled' ? false : (m === 'desktop' ? !isMobileDevice() : isMobileDevice());
}
function getEffectivePageSize() {
    const s = getSettings(), m = String(s.pageSizeMode || '25');
    if (m === 'all') return Infinity;
    const n = Number.parseInt(m === 'custom' ? s.pageSizeCustom : m, 10);
    return Number.isFinite(n) && n >= 1 ? n : 25;
}

function cleanupOrphanData() {
    const ctx = globalThis.SillyTavern?.getContext?.();
    if (!ctx) return 0;
    const s = getSettings();
    let rem = 0;
    const fc = obj => {
        if (!obj) return;
        if (obj.field === 'description_personality') {
            obj.field = 'custom_combo';
            if (!Array.isArray(obj.customCombo) || !obj.customCombo.length) obj.customCombo = [...DEFAULT_COMBO];
            rem++;
        } else if (String(obj.field || '').startsWith('combo:') && !s.customCombos.some(c => c.id === String(obj.field).slice(6))) {
            obj.field = 'description';
            rem++;
        }
    };
    if (s.defaultField === 'description_personality') { s.defaultField = 'custom_combo'; s.defaultMacroCombo = [...DEFAULT_COMBO]; rem++; }
    else if (String(s.defaultField || '').startsWith('combo:') && !s.customCombos.some(c => c.id === s.defaultField.slice(6))) { s.defaultField = 'description'; rem++; }
    fc(s.defaultPlacement);

    const valid = new Set((ctx.characters || []).map(c => c?.avatar).filter(Boolean));
    if (valid.size > 0) {
        for (const [k, m] of Object.entries(s.chats)) {
            if (!m || typeof m !== 'object') { delete s.chats[k]; rem++; continue; }
            for (const [a, e] of Object.entries(m)) { if (!valid.has(a)) { delete m[a]; rem++; } else fc(e); }
            if (!Object.keys(m).length) delete s.chats[k];
        }
        for (const [sa, m] of Object.entries(s.scenarios)) {
            if (!valid.has(sa) || !m || typeof m !== 'object') { delete s.scenarios[sa]; rem++; continue; }
            for (const [a, e] of Object.entries(m)) { if (!valid.has(a) || !e?.enabled) { delete m[a]; rem++; } else fc(e); }
            if (!Object.keys(m).length) delete s.scenarios[sa];
        }
        for (const sa of Object.keys(s.scenarioLore)) if (!valid.has(sa)) { delete s.scenarioLore[sa]; rem++; }
        for (const sa of Object.keys(s.scenarioPresets)) if (!valid.has(sa)) { delete s.scenarioPresets[sa]; rem++; }
        for (const p of s.presets) {
            if (!p?.entries) continue;
            for (const [a, e] of Object.entries(p.entries)) { if (!valid.has(a) || !e?.enabled) { delete p.entries[a]; rem++; } else fc(e); }
        }
        const prevH = s.hiddenCards.length;
        s.hiddenCards = s.hiddenCards.filter(a => valid.has(a));
        rem += prevH - s.hiddenCards.length;
    }

    const pset = new Set(s.pinnedLorebooks);
    const lv = wk => {
        const p = parseLoreKey(wk);
        if (!p || !pset.has(p.bookName)) return false;
        const bd = loreBookCache.get(p.bookName);
        return (bd === undefined || bd === null) ? true : Boolean(bd.entries?.[p.uid]);
    };
    for (const sn of ['chatLore', 'scenarioLore']) {
        for (const [k, m] of Object.entries(s[sn])) {
            if (!m || typeof m !== 'object') { delete s[sn][k]; rem++; continue; }
            for (const [wk, e] of Object.entries(m)) if (!lv(wk) || (sn === 'scenarioLore' && !e?.enabled)) { delete m[wk]; rem++; }
            if (!Object.keys(m).length) delete s[sn][k];
        }
    }
    for (const [wk, u] of Object.entries(s.loreImages)) if (!lv(wk)) { deleteUploadedFileIfOwned(u); delete s.loreImages[wk]; rem++; }
    const prevHL = s.hiddenLore.length;
    s.hiddenLore = s.hiddenLore.filter(wk => lv(wk));
    rem += prevHL - s.hiddenLore.length;

    if (rem > 0) ctx.saveSettingsDebounced?.();
    return rem;
}

function purgeLorebookData(b) {
    const s = getSettings(), pref = `wi::${b}::`;
    for (const sn of ['chatLore', 'scenarioLore']) {
        for (const [k, m] of Object.entries(s[sn])) {
            for (const wk of Object.keys(m || {})) if (wk.startsWith(pref)) delete m[wk];
            if (!Object.keys(m || {}).length) delete s[sn][k];
        }
    }
    for (const [wk, u] of Object.entries(s.loreImages)) if (wk.startsWith(pref)) { deleteUploadedFileIfOwned(u); delete s.loreImages[wk]; }
    s.hiddenLore = s.hiddenLore.filter(wk => !wk.startsWith(pref));
    delete s.loreIcons[b];
    loreBookCache.delete(b);
    s.pinnedLorebooks = s.pinnedLorebooks.filter(x => x !== b);
}

function getCurrentScenarioAvatar() {
    const c = globalThis.SillyTavern?.getContext?.();
    return (!c || c.characterId == null) ? null : (c.characters?.[c.characterId]?.avatar || null);
}
function getCurrentChatKey() {
    const ctx = globalThis.SillyTavern?.getContext?.();
    if (!ctx) return null;
    const cid = ctx.getCurrentChatId?.();
    if (!cid) return null;
    const intg = ctx.chatMetadata?.integrity;
    if (intg && typeof intg === 'string') {
        const k = `integrity:${intg}`, lk = `chatid:${cid}`, s = getSettings();
        let m = false;
        for (const n of ['chats', 'chatLore', 'chatPresets']) {
            if (!s[n][k] && s[n][lk]) { s[n][k] = s[n][lk]; delete s[n][lk]; m = true; }
        }
        if (m) ctx.saveSettingsDebounced();
        return k;
    }
    return `chatid:${cid}`;
}

function escapeHtml(s) {
    return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function renderSafeMarkdown(raw) {
    let t = escapeHtml(String(raw ?? '').trim());
    if (!t) return '';
    const toks = [];
    t = t.replace(/```[^\n]*\n?([\s\S]*?)```/g, (_, code) => `\u0000${toks.push(`<pre><code>${code.replace(/\n$/, '')}</code></pre>`) - 1}\u0000`);
    t = t.replace(/`([^`\n]+)`/g, (_, code) => `\u0000${toks.push(`<code>${code}</code>`) - 1}\u0000`)
        .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
        .replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>').replace(/__([^_\n]+)__/g, '<strong>$1</strong>')
        .replace(/\*([^*\n]+)\*/g, '<em>$1</em>').replace(/~~([^~\n]+)~~/g, '<del>$1</del>');
    const out = [];
    let inL = false;
    for (const line of t.split('\n')) {
        if (/^\u0000\d+\u0000$/.test(line.trim())) { if (inL) { out.push('</ul>'); inL = false; } out.push(line.trim()); continue; }
        const h = line.match(/^(#{1,3})\s+(.+)$/), li = line.match(/^\s*[-*]\s+(.+)$/), bq = line.match(/^&gt;\s?(.*)$/);
        if (li) { if (!inL) { out.push('<ul>'); inL = true; } out.push(`<li>${li[1]}</li>`); }
        else {
            if (inL) { out.push('</ul>'); inL = false; }
            if (h) out.push(`<h${h[1].length + 2}>${h[2]}</h${h[1].length + 2}>`);
            else if (bq) out.push(`<blockquote>${bq[1]}</blockquote>`);
            else if (!line.trim()) out.push('<div class="cr-md-gap"></div>');
            else out.push(`<p>${line}</p>`);
        }
    }
    if (inL) out.push('</ul>');
    return out.join('\n').replace(/\u0000(\d+)\u0000/g, (_, i) => toks[Number(i)]);
}

function cssColorToHex(s) {
    s = String(s ?? '').trim();
    if (/^#[0-9a-f]{6}$/i.test(s)) return s.toLowerCase();
    const sh = s.match(/^#([0-9a-f])([0-9a-f])([0-9a-f])$/i);
    if (sh) return `#${sh[1]}${sh[1]}${sh[2]}${sh[2]}${sh[3]}${sh[3]}`.toLowerCase();
    const rgb = s.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
    return rgb ? `#${[rgb[1], rgb[2], rgb[3]].map(n => Math.min(255, Math.max(0, Number(n))).toString(16).padStart(2, '0')).join('')}` : '#b06cff';
}

function hashStringToUid(str) {
    let h = 2166136261, s = String(str ?? '');
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return 900000000 + (Math.abs(h >>> 0) % 99999999);
}

function buildAvatarImgHtml(ctx, av, alt, cls = '') {
    if (!av) return '';
    const full = `/characters/${encodeURIComponent(av)}`;
    let p = full, fb = '';
    if (getSettings().imageQuality !== 'full') {
        const th = typeof ctx.getThumbnailUrl === 'function' ? ctx.getThumbnailUrl('avatar', av) : full;
        p = th;
        if (th !== full) fb = full;
    }
    return `<img${cls ? ` class="${escapeHtml(cls)}"` : ''} src="${escapeHtml(p)}"${fb ? ` data-fallback="${escapeHtml(fb)}"` : ''} alt="${escapeHtml(alt)}" loading="lazy" decoding="async" draggable="false" onerror="if(this.dataset.fallback&&!this.dataset.triedFallback){this.dataset.triedFallback='1';this.src=this.dataset.fallback;}else{this.style.visibility='hidden';}" />`;
}

function buildCircleToggleHtml(id, key, checked, lbl) {
    return `<button type="button" id="${escapeHtml(id)}" class="cr-check-row${checked ? ' is-checked' : ''}" role="checkbox" aria-checked="${checked ? 'true' : 'false'}" data-setting-toggle="${escapeHtml(key)}"><span class="cr-circle-check"><i class="fa-solid fa-check"></i></span><span>${lbl}</span></button>`;
}

function applyTheme() {
    const s = getSettings(), t = s.theme, sz = Math.min(400, Math.max(60, Number.parseInt(s.galleryCardSize, 10) || 126));
    const vars = {
        '--cr-src-chat': t.srcChat, '--cr-src-scenario': t.srcScenario, '--cr-src-preset': t.srcPreset,
        '--cr-src-override': t.srcOverride, '--cr-default-preset-title': t.presetTitle || '#eef0f7',
        '--cr-bg': s.solidNoBlur ? 'rgb(12, 13, 18)' : t.bg, '--cr-text': t.text, '--cr-muted': t.muted,
        '--cr-accent': t.accent, '--cr-accent-dim': t.accentDim, '--cr-accent-bg': t.accentBg,
        '--cr-header-bg': t.headerBg, '--cr-input-bg': t.inputBg, '--cr-danger': t.danger,
        '--cr-border': t.border, '--cr-radius': t.radius, '--cr-blur': s.solidNoBlur ? 'none' : t.blur,
        '--cr-font': t.font, '--cr-card-size': `${sz}px`,
    };
    for (const sel of ['#cr_floating_panel', '#cr_floating_launcher', '#cr_card_popover', '#cr_active_list_popover', '#cr_macros_modal', '#cr_inline_dialog', '#cr_preset_editor_modal', '#cr_lore_picker_modal']) {
        const el = document.querySelector(sel);
        if (!el) continue;
        for (const [p, v] of Object.entries(vars)) el.style.setProperty(p, String(v));
        el.classList.toggle('cr-no-anim', !s.animationsEnabled);
        el.classList.toggle('is-solid', Boolean(s.solidNoBlur));
    }
}

function positionFixedPanel() {
    const $p = $('#cr_floating_panel');
    if (!$p.length || !$p.hasClass('cr-open') || isDragEnabledNow()) return;
    const vv = window.visualViewport, vw = vv ? vv.width : window.innerWidth, vh = vv ? vv.height : window.innerHeight;
    const ox = vv ? vv.offsetLeft : 0, oy = vv ? vv.offsetTop : 0;
    const exp = getSettings().panelSize === 'expanded', mob = vw <= 640;
    const w = exp ? Math.round(vw * 0.98) : (mob ? Math.round(vw * 0.96) : Math.min(940, Math.round(vw * 0.95)));
    const h = exp ? Math.round(vh * (mob ? 0.95 : 0.94)) : (mob ? Math.round(vh * 0.84) : Math.min(760, Math.round(vh * 0.88)));
    const st = $p[0].style;
    st.setProperty('position', 'fixed', 'important'); st.setProperty('transform', 'none', 'important'); st.setProperty('margin', '0', 'important');
    st.setProperty('right', 'auto', 'important'); st.setProperty('bottom', 'auto', 'important');
    st.setProperty('width', `${w}px`, 'important'); st.setProperty('height', `${h}px`, 'important');
    st.setProperty('left', `${Math.round(ox + Math.max(4, (vw - w) / 2))}px`, 'important');
    st.setProperty('top', `${Math.round(oy + Math.max(4, (vh - h) / 2))}px`, 'important');
    st.setProperty('animation-name', getSettings().animationsEnabled ? 'crPopFree' : 'none', 'important');
}

function applyPanelLayout({ recenter = false } = {}) {
    const $p = $('#cr_floating_panel');
    if (!$p.length) return;
    const s = getSettings(), dr = isDragEnabledNow();
    $p.toggleClass('is-expanded', s.panelSize === 'expanded');
    if (!dr) { $p.removeClass('is-draggable'); positionFixedPanel(); return; }
    if (recenter || !$p.hasClass('is-draggable') || !$p[0].style.left) {
        $p.addClass('is-draggable');
        if ($p.hasClass('cr-open')) {
            const vv = window.visualViewport, vw = vv ? vv.width : window.innerWidth, vh = vv ? vv.height : window.innerHeight;
            const exp = s.panelSize === 'expanded';
            const w = Math.min(exp ? 1240 : 940, Math.round(vw * (exp ? 0.98 : 0.95)));
            const h = Math.min(exp ? Math.round(vh * 0.94) : 760, Math.round(vh * 0.88));
            const st = $p[0].style;
            st.setProperty('transform', 'none', 'important'); st.setProperty('margin', '0', 'important');
            st.setProperty('right', 'auto', 'important'); st.setProperty('bottom', 'auto', 'important');
            st.setProperty('left', `${Math.max(6, Math.round((vw - w) / 2))}px`, 'important');
            st.setProperty('top', `${Math.max(6, Math.round((vh - h) / 2))}px`, 'important');
            st.setProperty('width', `${w}px`, 'important'); st.setProperty('height', `${h}px`, 'important');
        }
    } else clampPanelInBounds();
}

function clampPanelInBounds() {
    const $p = $('#cr_floating_panel');
    if (!$p.length || !$p.hasClass('cr-open') || !isDragEnabledNow()) return;
    const r = $p[0].getBoundingClientRect();
    const w = Math.min(r.width, Math.max(300, window.innerWidth - 12));
    const h = Math.min(r.height, Math.max(280, window.innerHeight - 12));
    $p.css({
        left: `${Math.round(Math.min(Math.max(6, window.innerWidth - w - 6), Math.max(6, r.left)))}px`,
        top: `${Math.round(Math.min(Math.max(6, window.innerHeight - h - 6), Math.max(6, r.top)))}px`,
        width: `${Math.round(w)}px`, height: `${Math.round(h)}px`,
    });
}

function clampPopoverInBounds($p) {
    if (!$p?.length || !$p.hasClass('cr-open')) return;
    const r = $p[0].getBoundingClientRect();
    let l = r.left, t = r.top;
    if (l + r.width > window.innerWidth - 10) l = Math.max(10, window.innerWidth - r.width - 10);
    if (t + r.height > window.innerHeight - 10) t = Math.max(10, window.innerHeight - r.height - 10);
    if (l !== r.left || t !== r.top) $p.css({ left: `${l}px`, top: `${t}px` });
}

function applyFloatingButtonPosition() {
    const $b = $('#cr_floating_launcher'), pos = getSettings().floatingButtonPos;
    if (!$b.length) return;
    if (!pos) { $b.css({ left: 'auto', top: 'auto', right: '16px', bottom: '260px' }); return; }
    const bw = $b.outerWidth() || 42, bh = $b.outerHeight() || 42, pad = 6;
    const l = pos.anchorX === 'right' && typeof pos.right === 'number' ? window.innerWidth - pos.right - bw : (typeof pos.left === 'number' ? pos.left : window.innerWidth - 16 - bw);
    const t = pos.anchorY === 'bottom' && typeof pos.bottom === 'number' ? window.innerHeight - pos.bottom - bh : (typeof pos.top === 'number' ? pos.top : window.innerHeight - 260 - bh);
    $b.css({
        right: 'auto', bottom: 'auto',
        left: `${Math.min(Math.max(pad, window.innerWidth - bw - pad), Math.max(pad, l))}px`,
        top: `${Math.min(Math.max(pad, window.innerHeight - bh - pad), Math.max(pad, t))}px`,
    });
}

// ---------- Outlet Helpers ----------

function getDefaultOutletName(kind, key) {
    if (kind === 'char') {
        const c = getFullCharObject(key) || getCharByAvatarMap().get(key);
        return String(readRawField(c, 'name') || String(key).replace(/\.png$/i, '')).trim();
    }
    const p = parseLoreKey(key), raw = p ? loreBookCache.get(p.bookName)?.entries?.[p.uid] : null;
    return String(getLoreEntryTitle(raw) || p?.uid || 'outlet').trim();
}

function getEffectiveOutletName(kind, key, cfg) {
    const custom = String(cfg?.outletName ?? '').trim();
    return custom || getDefaultOutletName(kind, key);
}

// ---------- Lorebook Helpers ----------

function makeLoreKey(b, uid) { return `wi::${b}::${String(uid)}`; }
function parseLoreKey(k) {
    if (!String(k).startsWith('wi::')) return null;
    const r = String(k).slice(4), i = r.lastIndexOf('::');
    return i === -1 ? null : { bookName: r.slice(0, i), uid: r.slice(i + 2) };
}
function getAvailableLorebooks() {
    const ctx = globalThis.SillyTavern?.getContext?.();
    if (typeof ctx?.getWorldInfoNames === 'function') return ctx.getWorldInfoNames().filter(Boolean).sort((a, b) => a.localeCompare(b));
    return [...new Set($('#world_editor_select option, #world_info option').map((_, o) => $(o).text().trim()).get().filter(n => n && !n.startsWith('--')))].sort((a, b) => a.localeCompare(b));
}
async function fetchLorebook(b, force = false) {
    if (!b) return null;
    if (!force && loreBookCache.has(b)) return loreBookCache.get(b);
    const ctx = globalThis.SillyTavern?.getContext?.();
    if (typeof ctx?.loadWorldInfo !== 'function') { loreBookCache.set(b, null); return null; }
    try {
        const d = await ctx.loadWorldInfo(b);
        if (d && typeof d === 'object' && d.entries) { loreBookCache.set(b, d); return d; }
    } catch {}
    loreBookCache.set(b, null);
    return null;
}
async function ensureLorebooksCached(ns) {
    await Promise.all([...new Set((ns || []).filter(Boolean))].filter(n => !loreBookCache.has(n)).map(n => fetchLorebook(n)));
}

// Copies full ST Lorebook placement config (including Outlet, Depth, Order, Strategy, Keywords, Trigger %)
function loreRawToConfig(raw, en = false) {
    const ext = raw?.extensions || {};
    const pn = Number(raw?.position ?? ext.position ?? 0);
    let position = WI_NUM_TO_POS[pn] || 'before_char';
    if (pn === 4) {
        const role = Number(raw?.role ?? ext.role ?? 0);
        position = role === 1 ? 'at_depth_user' : (role === 2 ? 'at_depth_assistant' : 'at_depth_system');
    }
    const useProb = raw?.useProbability;
    const rawProb = raw?.probability ?? ext.probability;
    const pr = useProb === false ? 100 : Number.parseInt(rawProb, 10);
    const ord = Number.parseInt(raw?.order ?? raw?.insertion_order ?? 100, 10);
    const dep = Number.parseInt(raw?.depth ?? ext.depth ?? 4, 10);
    const keys = Array.isArray(raw?.key) ? raw.key : (Array.isArray(raw?.keys) ? raw.keys : null);
    return {
        enabled: Boolean(en),
        strategy: raw?.constant ? 'constant' : 'keyword',
        keywords: keys ? keys.join(', ') : String(raw?.key ?? ''),
        position,
        depth: Number.isFinite(dep) ? Math.max(0, dep) : 4,
        order: Number.isFinite(ord) ? Math.max(0, ord) : 100,
        trigger: Number.isFinite(pr) ? Math.min(100, Math.max(0, pr)) : 100,
        outletName: String(raw?.outletName ?? ext.outlet_name ?? '').trim(),
    };
}

function getLoreEntryTitle(raw) {
    return String(raw?.comment ?? '').trim() || ((Array.isArray(raw?.key) && raw.key.length) ? raw.key.join(', ') : `Entry #${raw?.uid ?? '?'}`);
}
function getActiveLorebooksInST(scope = 'chat') {
    const ctx = globalThis.SillyTavern?.getContext?.(), act = new Set();
    if (!ctx) return act;
    $('#world_info option:selected').each((_, o) => { const t = $(o).text().trim(); if (t) act.add(t); });
    const g = ctx.extensionSettings?.world_info?.globalSelect || ctx.worldInfo?.globalSelect;
    if (Array.isArray(g)) for (const b of g) if (b) act.add(b);
    const ch = ctx.characterId != null ? ctx.characters?.[ctx.characterId] : null;
    if (ch?.data?.extensions?.world) act.add(ch.data.extensions.world);
    if (Array.isArray(ch?.data?.extensions?.extra_worlds)) for (const b of ch.data.extensions.extra_worlds) if (b) act.add(b);
    if (scope === 'chat') {
        if (ctx.chatMetadata?.world_info) act.add(ctx.chatMetadata.world_info);
        if (ctx.powerUserSettings?.persona_description_lorebook) act.add(ctx.powerUserSettings.persona_description_lorebook);
    }
    return act;
}
function isLoreEntryActiveInST(b, uid, raw, sc = 'chat') {
    return Boolean(raw && raw.disable !== true && (lastActiveSTEntries.has(makeLoreKey(b, uid)) || getActiveLorebooksInST(sc).has(b)));
}
function showAlreadyActiveInSTWarning(t) {
    const m = `"${t}" is already turned on and active in SillyTavern's Lorebooks for this chat/scenario. Disable it in ST's Lorebook Manager first to manage it here.`;
    if (globalThis.toastr?.warning) toastr.warning(m, 'Character Recaller', { timeOut: 6000, extendedTimeOut: 2000 });
    else openInlineDialog({ title: 'Already Active in ST', message: m, confirmLabel: 'OK', onConfirm: () => {} });
}

// ---------- Resolution & Grouping ----------

function defaultEntryConfig() {
    const dp = getSettings().defaultPlacement || DEFAULT_PLACEMENT;
    return {
        enabled: false,
        strategy: dp.strategy || 'constant',
        keywords: '',
        position: dp.position || 'before_char',
        depth: Number.isFinite(Number(dp.depth)) ? Number(dp.depth) : 4,
        order: Number.isFinite(Number(dp.order)) ? Number(dp.order) : 100,
        trigger: Number.isFinite(Number(dp.trigger)) ? Number(dp.trigger) : 100,
        outletName: String(dp.outletName ?? '').trim(),
        field: 'default',
        customCombo: [...(dp.customCombo || DEFAULT_COMBO)],
    };
}

function configsEqual(a, b, isLore = false) {
    if (!a || !b) return false;
    const norm = c => {
        const st = c.strategy || 'constant', p = c.position || 'before_char', f = c.field || 'default';
        return {
            e: Boolean(c.enabled), st, kw: st === 'keyword' ? String(c.keywords ?? '').trim() : '',
            p, d: p.startsWith('at_depth_') ? (Number.parseInt(c.depth, 10) || 0) : 0,
            on: p === 'outlet' ? String(c.outletName ?? '').trim() : '',
            o: Number.parseInt(c.order, 10) || 0, tr: Number.parseInt(c.trigger, 10) || 0,
            f: isLore ? '' : f, cb: (!isLore && f === 'custom_combo') ? normalizeComboArray(c.customCombo).join(',') : '',
        };
    };
    const x = norm(a), y = norm(b);
    return x.e === y.e && x.st === y.st && x.kw === y.kw && x.p === y.p && x.d === y.d && x.on === y.on && x.o === y.o && x.tr === y.tr && x.f === y.f && x.cb === y.cb;
}

function getLinkedPresets(sc, k) {
    const s = getSettings();
    const ids = sc === 'chat' ? (k ? (s.chatPresets?.[k] || []) : []) : (k ? (s.scenarioPresets?.[k] || []) : []);
    return Array.isArray(ids) && ids.length ? ids.map(id => s.presets.find(p => p.id === id)).filter(Boolean) : [];
}

function collectBaseSources(av) {
    const s = getSettings(), ck = getCurrentChatKey(), sa = getCurrentScenarioAvatar(), src = [];
    const sr = sa ? s.scenarios?.[sa]?.[av] : null;
    if (sr?.enabled) {
        src.push({ type: 'scenario', label: 'Scenario', color: s.theme.srcScenario, presetId: null, presetName: null, cfg: { ...defaultEntryConfig(), ...sr } });
    }
    const seen = new Set();
    for (const p of [...getLinkedPresets('chat', ck), ...getLinkedPresets('scenario', sa)]) {
        if (seen.has(p.id)) continue;
        seen.add(p.id);
        const r = p.entries?.[av];
        if (r?.enabled) {
            src.push({ type: 'preset', label: p.name, color: getPresetColor(p), presetId: p.id, presetName: p.name, cfg: { ...defaultEntryConfig(), ...r } });
        }
    }
    return src;
}

function getActivePresetOrderMap(s, ck, sa) {
    const map = new Map();
    let idx = 0;
    for (const p of [...getLinkedPresets('chat', ck), ...getLinkedPresets('scenario', sa)]) {
        if (!map.has(p.id)) map.set(p.id, idx++);
    }
    for (const p of s.presets) {
        if (!map.has(p.id)) map.set(p.id, idx++);
    }
    return map;
}

function resolveEffectiveChatEntry(av) {
    const s = getSettings(), ck = getCurrentChatKey(), cr = ck ? (s.chats?.[ck]?.[av] || null) : null;
    const bs = collectBaseSources(av), tb = bs[0] || null;
    const presetSources = bs.filter(x => x.type === 'preset');

    if (cr) {
        const cfg = { ...defaultEntryConfig(), ...cr };
        if (tb && !configsEqual(cfg, tb.cfg)) {
            return {
                cfg, source: 'override', sourceColor: s.theme.srcOverride,
                presetName: tb.presetName, presetId: tb.presetId || null,
                baseSources: bs, presetSources, activeSources: bs, pulseClass: '',
                hasChatOverride: true, hasBase: true,
            };
        }
        if (tb) {
            const activeSources = [
                { type: 'chat', label: 'Chat', color: s.theme.srcChat, presetId: null, presetName: null, cfg },
                ...bs,
            ];
            return {
                cfg: { ...tb.cfg }, source: tb.type, sourceColor: tb.color,
                presetName: tb.presetName, presetId: tb.presetId || null,
                baseSources: bs, presetSources, activeSources,
                pulseClass: getPulseClassForColors(activeSources.map(x => x.color)),
                        hasChatOverride: true, hasBase: true,
            };
        }
        if (cfg.enabled) {
            const chatSrc = { type: 'chat', label: 'Chat', color: s.theme.srcChat, presetId: null, presetName: null, cfg };
            return {
                cfg, source: 'chat', sourceColor: s.theme.srcChat,
                presetName: null, presetId: null, baseSources: [], presetSources: [], activeSources: [chatSrc], pulseClass: '',
                hasChatOverride: true, hasBase: false,
            };
        }
    } else if (tb) {
        return {
            cfg: { ...tb.cfg }, source: tb.type, sourceColor: tb.color,
            presetName: tb.presetName, presetId: tb.presetId || null,
            baseSources: bs, presetSources, activeSources: bs,
            pulseClass: bs.length >= 2 ? getPulseClassForColors(bs.map(x => x.color)) : '',
                        hasChatOverride: false, hasBase: true,
        };
    }
    return {
        cfg: defaultEntryConfig(), source: 'none', sourceColor: null,
                        presetName: null, presetId: null, baseSources: [], presetSources: [], activeSources: [], pulseClass: '',
                        hasChatOverride: false, hasBase: false,
    };
}

function resolveEffectiveLoreEntry(wk, raw) {
    const s = getSettings(), ck = getCurrentChatKey(), sa = getCurrentScenarioAvatar();
    const cr = ck ? (s.chatLore?.[ck]?.[wk] || null) : null, sr = sa ? (s.scenarioLore?.[sa]?.[wk] || null) : null;
    const bc = loreRawToConfig(raw, false), saOn = Boolean(sr?.enabled);
    const bs = saOn ? [{ type: 'scenario', label: 'Scenario', color: s.theme.srcScenario, presetId: null, presetName: null, cfg: { ...bc, ...sr } }] : [];
    if (cr) {
        const cfg = { ...bc, ...cr };
        if (saOn && !configsEqual(cfg, bs[0].cfg, true)) {
            return { cfg, source: 'override', sourceColor: s.theme.srcOverride, presetName: null, presetId: null, baseSources: bs, presetSources: [], activeSources: bs, pulseClass: '', hasChatOverride: true, hasBase: true };
        }
        if (saOn) {
            const activeSources = [{ type: 'chat', label: 'Chat', color: s.theme.srcChat, presetId: null, presetName: null, cfg }, ...bs];
            return { cfg: { ...bs[0].cfg }, source: 'scenario', sourceColor: s.theme.srcScenario, presetName: null, presetId: null, baseSources: bs, presetSources: [], activeSources, pulseClass: getPulseClassForColors(activeSources.map(x => x.color)), hasChatOverride: true, hasBase: true };
        }
        if (cfg.enabled) {
            return { cfg, source: 'chat', sourceColor: s.theme.srcChat, presetName: null, presetId: null, baseSources: [], presetSources: [], activeSources: [{ type: 'chat', label: 'Chat', color: s.theme.srcChat, cfg }], pulseClass: '', hasChatOverride: true, hasBase: false };
        }
    } else if (saOn) {
        return { cfg: { ...bs[0].cfg }, source: 'scenario', sourceColor: s.theme.srcScenario, presetName: null, presetId: null, baseSources: bs, presetSources: [], activeSources: bs, pulseClass: '', hasChatOverride: false, hasBase: true };
    }
    return { cfg: bc, source: 'none', sourceColor: null, presetName: null, presetId: null, baseSources: [], presetSources: [], activeSources: [], pulseClass: '', hasChatOverride: false, hasBase: false };
}

function getEffectiveActiveCast() {
    const ctx = globalThis.SillyTavern?.getContext?.(), s = getSettings();
    if (!ctx || !s.enabled) return [];
    const cmap = getCharByAvatarMap(), ck = getCurrentChatKey(), sa = getCurrentScenarioAvatar();
    const avs = new Set([...Object.keys((sa && s.scenarios?.[sa]) || {}), ...Object.keys((ck && s.chats?.[ck]) || {})]);
    for (const p of [...getLinkedPresets('chat', ck), ...getLinkedPresets('scenario', sa)]) {
        for (const a of Object.keys(p.entries || {})) avs.add(a);
    }
    const active = [];
    for (const av of avs) {
        const c = getFullCharObject(av);
        if (!c || !cmap.has(av)) continue;
        const e = resolveEffectiveChatEntry(av);
        if (e.cfg.enabled) active.push({ kind: 'char', key: av, avatar: av, name: readRawField(c, 'name') || av, char: c, ...e });
    }
    const wks = new Set([...Object.keys((sa && s.scenarioLore?.[sa]) || {}), ...Object.keys((ck && s.chatLore?.[ck]) || {})]);
    const pset = new Set(s.pinnedLorebooks);
    for (const wk of wks) {
        const p = parseLoreKey(wk);
        if (!p || !pset.has(p.bookName)) continue;
        const raw = loreBookCache.get(p.bookName)?.entries?.[p.uid];
        if (!raw) continue;
        const e = resolveEffectiveLoreEntry(wk, raw);
        if (e.cfg.enabled) active.push({ kind: 'lore', key: wk, bookName: p.bookName, uid: p.uid, rawEntry: raw, name: getLoreEntryTitle(raw), ...e });
    }
    return active.sort((a, b) => a.name.localeCompare(b.name));
}

function getActiveSessionGroups() {
    const act = getEffectiveActiveCast(), chatItems = [], scenItems = [], bp = new Map();
    for (const it of act) {
        if (it.source === 'override') { chatItems.push(it); continue; }
        const srcs = it.activeSources?.length ? it.activeSources : [{ type: it.source, presetName: it.presetName, color: it.sourceColor }];
        for (const src of srcs) {
            if (src.type === 'chat') chatItems.push(it);
            else if (src.type === 'scenario') scenItems.push(it);
            else if (src.type === 'preset') {
                const pn = src.presetName || src.label || 'Preset';
                if (!bp.has(pn)) bp.set(pn, { color: src.color, items: [] });
                bp.get(pn).items.push(it);
            }
        }
    }
    const gs = [];
    if (chatItems.length) gs.push({ title: 'This Chat', cls: 'is-chat', color: '', items: chatItems });
    if (scenItems.length) gs.push({ title: 'This Scenario', cls: 'is-scenario', color: '', items: scenItems });
    for (const [pn, d] of bp.entries()) gs.push({ title: `Preset: ${pn}`, cls: 'is-preset', color: d.color || '', items: d.items });
    return gs;
}

function updateLauncherBadge() {
    const $b = $('#cr_launcher_badge');
    if (!$b.length) return;
    const n = getEffectiveActiveCast().length;
    $b.text(String(n)).toggleClass('cr-hidden', n === 0);
}
function applyFloatingButtonVisibility() {
    const s = getSettings(), $b = $('#cr_floating_launcher');
    if (!$b.length) return;
    $b.toggleClass('cr-hidden', !s.enabled || !s.showFloatingButton);
    applyFloatingButtonPosition();
    updateLauncherBadge();
}
function togglePresetLink(sc, k, id) {
    if (!k || !id) return;
    const s = getSettings(), st = sc === 'chat' ? s.chatPresets : s.scenarioPresets;
    st[k] ??= [];
    const i = st[k].indexOf(id);
    if (i === -1) st[k].push(id); else st[k].splice(i, 1);
    if (!st[k].length) delete st[k];
    SillyTavern.getContext().saveSettingsDebounced();
    updateLauncherBadge();
}
function isPresetLinked(sc, k, id) {
    const st = sc === 'chat' ? getSettings().chatPresets : getSettings().scenarioPresets;
    return Boolean(k && id && Array.isArray(st?.[k]) && st[k].includes(id));
}
function purgePresetLinks(id) {
    const s = getSettings();
    for (const st of [s.chatPresets, s.scenarioPresets]) {
        for (const k of Object.keys(st || {})) {
            st[k] = (st[k] || []).filter(x => x !== id);
            if (!st[k].length) delete st[k];
        }
    }
}

function autoSizeSelect(el) {
    if (!el || el.tagName !== 'SELECT') return;
    const opt = el.options[el.selectedIndex];
    if (!opt) return;
    const st = window.getComputedStyle(el);
    measureCtx.font = `${st.fontWeight} ${st.fontSize} ${st.fontFamily}`;
    el.style.width = `${Math.ceil(measureCtx.measureText(opt.text).width + (parseFloat(st.paddingLeft) || 7) + (parseFloat(st.paddingRight) || 20) + (parseFloat(st.borderLeftWidth) || 0) + (parseFloat(st.borderRightWidth) || 0) + 8)}px`;
}
function autoSizeAllSelects(r) { $(r).find('select.cr-autosize').each(function () { autoSizeSelect(this); }); }
function getSourceClass(s) {
    return s === 'chat' ? 'src-chat' : s === 'scenario' ? 'src-scenario' : s === 'preset' ? 'src-preset' : s === 'override' ? 'src-override' : 'src-none';
}
function getSortRank(e, isChat) {
    if (!isChat) return e.cfg.enabled ? 0 : 6;
    if (e.cfg.enabled && e.source !== 'override' && (e.activeSources?.length || 0) >= 2) return 3;
    if (e.source === 'chat' && e.cfg.enabled) return 0;
    if (e.source === 'scenario' && e.cfg.enabled) return 1;
    if (e.source === 'preset' && e.cfg.enabled) return 2;
    if (e.source === 'override' && e.cfg.enabled) return 4;
    if (e.source === 'override') return 5;
    return 6;
}
function compareItems(a, b, isChat, presetOrderMap) {
    const rDiff = getSortRank(a.entry, isChat) - getSortRank(b.entry, isChat);
    if (rDiff !== 0) return rDiff;
    if (isChat && a.entry.source === 'preset' && a.entry.cfg.enabled && (a.entry.activeSources?.length || 0) < 2) {
        const ao = presetOrderMap.get(a.entry.presetId) ?? 99999;
        const bo = presetOrderMap.get(b.entry.presetId) ?? 99999;
        if (ao !== bo) return ao - bo;
    }
    return a.name.localeCompare(b.name);
}

// ---------- Card Content, Macros & Active-Macro Detection ----------

function readRawField(c, k) {
    if (!c) return '';
    const d = c.data || {};
    switch (k) {
        case 'name': return String(d.name ?? c.name ?? '');
        case 'description': return String(d.description ?? c.description ?? '');
        case 'personality': return String(d.personality ?? c.personality ?? '');
        case 'scenario': return String(d.scenario ?? c.scenario ?? '');
        case 'first_mes': return String(d.first_mes ?? c.first_mes ?? '');
        case 'mes_example': return String(d.mes_example ?? c.mes_example ?? '');
        case 'creator_notes': return String(d.creator_notes ?? c.creatorcomment ?? '');
        case 'system_prompt': return String(d.system_prompt ?? '');
        case 'post_history_instructions': return String(d.post_history_instructions ?? '');
        case 'tags': { const t = d.tags ?? c.tags; return Array.isArray(t) ? t.join(', ') : String(t ?? ''); }
        default: return '';
    }
}

function findCharacterRecord(chars, q) {
    q = String(q ?? '').trim();
    if (!q || !Array.isArray(chars)) return null;
    const ql = q.toLowerCase(), strip = s => String(s ?? '').replace(/\.png$/i, '').toLowerCase();
    return getCharByAvatarMap().get(q)
        || chars.find(c => readRawField(c, 'name') === q)
        || chars.find(c => readRawField(c, 'name').toLowerCase() === ql)
        || chars.find(c => String(c?.avatar ?? '').toLowerCase() === ql)
        || chars.find(c => strip(c?.avatar) === strip(q))
        || null;
}

function findCharacter(chars, q) {
    const hit = findCharacterRecord(chars, q);
    return hit ? getFullCharObject(hit.avatar) : null;
}

function formatComboFields(c, rk) {
    const keys = normalizeComboArray(rk);
    if (!keys.length) return '';
    if (keys.length === 1) return readRawField(c, keys[0]);
    const p = [];
    for (const k of keys) {
        const m = COMBO_FIELDS.find(f => f.key === k), v = readRawField(c, k).trim();
        if (v && m) p.push((k === 'name' || k === 'tags') ? `${m.heading}: ${v}` : `${m.heading}:\n${v}`);
    }
    return p.join('\n\n');
}

function resolveCardContent(c, rf, ctx, s, cc = null) {
    const rs = String(rf ?? s.defaultField).trim(), lo = rs.toLowerCase(), cn = readRawField(c, 'name') || String(c.avatar ?? '');
    const wrap = t => {
        let o = t;
        if (s.replaceCharMacro && cn) o = o.replace(/\{\{char\}\}/gi, cn);
        if (s.replaceUserMacro) o = o.replace(/\{\{user\}\}/gi, String(ctx.name1 ?? 'User'));
        return o;
    };
    const sv = lo.startsWith('combo:') ? s.customCombos.find(x => x.id === rs.slice(6)) : s.customCombos.find(x => String(x.name ?? '').trim().toLowerCase() === lo);
    if (lo.startsWith('combo:') && !sv) return wrap(readRawField(c, 'description'));
    if (sv) {
        const gk = `${c.avatar || cn}::c::${sv.id}`;
        if (activeStack.has(gk)) return '';
        activeStack.add(gk);
        try { return wrap(formatComboFields(c, sv.fields)); } finally { activeStack.delete(gk); }
    }
    if (lo.includes('+')) {
        const ik = lo.split('+').map(x => FIELD_ALIASES[x.trim()]).filter(Boolean);
        if (!ik.length) return null;
        const gk = `${c.avatar || cn}::${ik.join('+')}`;
        if (activeStack.has(gk)) return '';
        activeStack.add(gk);
        try { return wrap(formatComboFields(c, ik)); } finally { activeStack.delete(gk); }
    }
    const fk = FIELD_ALIASES[lo];
    if (!fk) return null;
    const gk = `${c.avatar || cn}::${fk}`;
    if (activeStack.has(gk)) return '';
    activeStack.add(gk);
    try {
        return wrap(
            fk === 'custom_combo' ? formatComboFields(c, cc || s.defaultMacroCombo)
                : fk === 'description_personality' ? formatComboFields(c, ['description', 'personality'])
                : fk === 'all' ? formatComboFields(c, ['name', 'description', 'personality', 'scenario'])
                : readRawField(c, fk),
        );
    } finally { activeStack.delete(gk); }
}

function describeMacroField(rawField, s) {
    const rs = String(rawField ?? s.defaultField ?? 'description').trim(), lo = rs.toLowerCase();
    const shortMap = new Map(COMBO_FIELDS.map(f => [f.key, f.short]));
    const fullMap = new Map(COMBO_FIELDS.map(f => [f.key, f.heading]));
    const sv = lo.startsWith('combo:')
        ? s.customCombos.find(x => x.id === rs.slice(6))
        : s.customCombos.find(x => String(x.name ?? '').trim().toLowerCase() === lo);
    if (sv) return { short: sv.name, full: sv.name };
    if (lo.startsWith('combo:')) return { short: 'Desc', full: 'Description' };
    if (lo.includes('+')) {
        const keys = normalizeComboArray(lo.split('+').map(x => x.trim()));
        if (keys.length) return { short: keys.map(k => shortMap.get(k) || k).join('+'), full: keys.map(k => fullMap.get(k) || k).join(' + ') };
    }
    const fk = FIELD_ALIASES[lo];
    if (!fk) return { short: rs, full: rs };
    if (fk === 'all') return { short: 'Full', full: 'Full Profile' };
    if (fk === 'description_personality') return { short: 'Desc+Pers', full: 'Desc + Pers' };
    if (fk === 'custom_combo') {
        const keys = normalizeComboArray(s.defaultMacroCombo);
        if (!keys.length) return { short: 'Custom', full: 'Custom Combo' };
        return { short: keys.map(k => shortMap.get(k) || k).join('+'), full: keys.map(k => fullMap.get(k) || k).join(' + ') };
    }
    return { short: shortMap.get(fk) || fk, full: fullMap.get(fk) || fk };
}

function getMacroContextSources(ctx, s) {
    const sources = [];
    const note = String($('#extension_floating_prompt').val?.() ?? '').trim() || String(ctx.chatMetadata?.note_prompt ?? '').trim();
    if (String(note).trim()) sources.push({ label: "Author's Note", text: String(note) });

    const activeChar = ctx.characterId != null ? ctx.characters?.[ctx.characterId] : null;
    if (activeChar) {
        const cardFields = [
            ['description', 'Card Desc'], ['personality', 'Card Pers'], ['scenario', 'Card Scen'],
            ['first_mes', 'First Mes'], ['mes_example', 'Examples'],
            ['system_prompt', 'Card Sys Prompt'], ['post_history_instructions', 'Post-History'],
        ];
        for (const [k, lbl] of cardFields) {
            const val = readRawField(activeChar, k);
            if (val && val.includes('{{')) sources.push({ label: lbl, text: val });
        }
    }

    const persona = ctx.powerUserSettings?.persona_description;
    if (typeof persona === 'string' && persona.includes('{{')) sources.push({ label: 'Persona', text: persona });

    const sysp = ctx.powerUserSettings?.sysprompt?.content;
    if (typeof sysp === 'string' && sysp.includes('{{')) sources.push({ label: 'System Prompt', text: sysp });

    // Only scan Prompt Manager blocks that are currently enabled in prompt_order
    const ccPrompts = ctx.chatCompletionSettings?.prompts;
    const ccOrder = ctx.chatCompletionSettings?.prompt_order;
    if (Array.isArray(ccPrompts) && Array.isArray(ccOrder)) {
        const orderBucket = ccOrder.find(o => o?.character_id === 100001) || ccOrder[0];
        if (Array.isArray(orderBucket?.order)) {
            const enabledIds = new Set(orderBucket.order.filter(e => e?.enabled !== false).map(e => e.identifier));
            for (const pr of ccPrompts) {
                if (pr?.identifier && enabledIds.has(pr.identifier) && typeof pr.content === 'string' && pr.content.includes('{{')) {
                    sources.push({ label: `Prompt: ${pr.name || pr.identifier}`, text: pr.content });
                }
            }
        }
    }

    // Active ST Lorebooks (cached) + enabled CR pinned lorebook entries
    const activeBooks = getActiveLorebooksInST('chat');
    for (const [bookName, bd] of loreBookCache.entries()) {
        if (!bd?.entries) continue;
        const isSTActive = activeBooks.has(bookName);
        for (const raw of Object.values(bd.entries)) {
            if (!raw || typeof raw.content !== 'string' || !raw.content.includes('{{')) continue;
            const wk = makeLoreKey(bookName, raw.uid);
            const stOn = isSTActive && raw.disable !== true;
            const crOn = !stOn && s.pinnedLorebooks.includes(bookName) && resolveEffectiveLoreEntry(wk, raw).cfg.enabled;
            if (stOn || crOn) sources.push({ label: `Lore: ${getLoreEntryTitle(raw)}`, text: raw.content });
        }
    }
    return sources;
}

function detectActiveCardMacros(ctx, s) {
    const map = new Map();
    if (!ctx || !Array.isArray(ctx.characters) || !ctx.characters.length) { lastMacroMap = map; return map; }
    const regex = /\{\{(card|cardfield)::((?:(?!::|\}\}).)+)(?:::((?:(?!\}\}).)+))?\}\}/gi;
    const rawHits = new Map();

    for (const src of getMacroContextSources(ctx, s)) {
        regex.lastIndex = 0;
        let m;
        while ((m = regex.exec(src.text)) !== null) {
            const charQuery = String(m[2] ?? '').trim();
            const hit = findCharacterRecord(ctx.characters, charQuery);
            if (!hit?.avatar) continue;
            const fieldArg = m[1].toLowerCase() === 'cardfield' && m[3] ? String(m[3]).trim() : s.defaultField;
            const desc = describeMacroField(fieldArg, s);
            if (!rawHits.has(hit.avatar)) rawHits.set(hit.avatar, new Map());
            const byField = rawHits.get(hit.avatar);
            if (!byField.has(desc.full)) byField.set(desc.full, { short: desc.short, full: desc.full, sources: new Set() });
            byField.get(desc.full).sources.add(src.label);
        }
    }

    for (const [av, byField] of rawHits.entries()) {
        const items = [...byField.values()];
        const shorts = items.map(i => i.short);
        const fulls = items.map(i => i.full);
        const shortJoined = shorts.join(', ');
        const shortLabel = items.length === 1 ? shorts[0] : (shortJoined.length <= 18 ? shortJoined : `${items.length} fields`);
        const fullLabel = fulls.join(', ');
        const lines = items.map(i => `• ${i.full} (in ${[...i.sources].join(', ')})`);
        map.set(av, {
            shortLabel,
            fullLabel,
            tooltip: `Macro Active! Pulling:\n${lines.join('\n')}\nTip: Enable with Outlet to manage trigger/order without double-injecting.`,
        });
    }
    lastMacroMap = map;
    return map;
}

function shouldShowMacroWarning(kind, key, entry, macroMap) {
    if (kind !== 'char' || !macroMap?.has(key)) return false;
    return !(entry?.cfg?.enabled && entry?.cfg?.position === 'outlet');
}

function resolveCardMacro(name, field) {
    const ctx = globalThis.SillyTavern?.getContext?.(), s = getSettings(), q = String(name ?? '').trim();
    if (!ctx || !s.enabled || !q) return '';
    const c = findCharacter(ctx.characters, q);
    if (!c) return s.missingMode === 'placeholder' ? `[Missing card: ${q}]` : '';
    const o = resolveCardContent(c, field, ctx, s, s.defaultMacroCombo);
    return o === null ? (s.missingMode === 'placeholder' ? `[Unknown field: ${field}]` : '') : o;
}

function registerCardMacros() {
    if (macrosRegistered) return;
    const m = globalThis.SillyTavern?.getContext?.()?.macros;
    if (!m?.register) return;
    const cat = m.category?.CHARACTER ?? m.category?.UTILITY;
    m.register('card', {
        description: 'Inserts a character card field (read-only).', category: cat,
        unnamedArgs: [{ name: 'character', description: 'Character name or avatar' }],
        handler: ({ unnamedArgs }) => resolveCardMacro(unnamedArgs[0], getSettings().defaultField),
    });
    m.register('cardfield', {
        description: 'Inserts a field, saved combo, or + combo (read-only).', category: cat,
        unnamedArgs: [{ name: 'character', description: 'Character name or avatar' }, { name: 'field', description: 'Field, combo name, or + combo' }],
        handler: ({ unnamedArgs }) => resolveCardMacro(unnamedArgs[0], unnamedArgs[1]),
    });
    macrosRegistered = true;
}

// ---------- World Info Injection ----------

function buildVirtualLoreEntries(stActive) {
    const ctx = globalThis.SillyTavern?.getContext?.(), s = getSettings();
    if (!ctx || !s.enabled) return [];
    const entries = [];
    for (const it of getEffectiveActiveCast()) {
        const { cfg, source, name } = it;
        const ps = POSITION_TO_WI[cfg.position] || POSITION_TO_WI.before_char;
        const kw = cfg.strategy === 'keyword';
        const keys = kw ? String(cfg.keywords ?? '').split(',').map(k => k.trim()).filter(Boolean) : [];
        const pP = Number.parseInt(cfg.trigger, 10), pO = Number.parseInt(cfg.order, 10), pD = Number.parseInt(cfg.depth, 10);
        const prob = Number.isFinite(pP) ? Math.min(100, Math.max(0, pP)) : 100;
        const ord = Number.isFinite(pO) ? Math.max(0, pO) : 100;
        const dep = Number.isFinite(pD) ? Math.max(0, pD) : 4;
        const outletName = ps.position === 7 ? getEffectiveOutletName(it.kind, it.key, cfg) : '';

        if (it.kind === 'char') {
            const ud = !cfg.field || cfg.field === 'default';
            const fk = ud ? (s.defaultPlacement?.field || s.defaultField) : cfg.field;
            const cb = ud ? (s.defaultPlacement?.customCombo || s.defaultMacroCombo) : (cfg.customCombo || s.defaultPlacement?.customCombo);
            const content = resolveCardContent(it.char, fk, ctx, s, cb);
            if (!content || !content.trim()) continue;
            const uid = hashStringToUid(it.avatar);
            entries.push({
                uid, key: keys, keysecondary: [], comment: `[Character Recaller:${source}] ${name}`, content,
                constant: !kw, vectorized: false, selective: false, selectiveLogic: 0, addMemo: true,
                order: ord, position: ps.position, disable: false, ignoreBudget: false,
                excludeRecursion: false, preventRecursion: false, delayUntilRecursion: false,
                probability: prob, useProbability: true, depth: dep, role: ps.role, outletName,
                group: '', groupOverride: false, groupWeight: 100, scanDepth: null,
                caseSensitive: null, matchWholeWords: null, useGroupScoring: null, automationId: '',
                sticky: 0, cooldown: 0, delay: 0, displayIndex: uid, world: '',
                _crVirtual: true, _crStripActivated: true,
            });
        } else {
            if (stActive.has(makeLoreKey(it.bookName, it.uid)) || isLoreEntryActiveInST(it.bookName, it.uid, it.rawEntry, 'chat')) continue;
            const content = String(it.rawEntry.content ?? '');
            if (!content.trim()) continue;
            entries.push({
                ...it.rawEntry, uid: it.rawEntry.uid, key: keys, content, constant: !kw,
                order: ord, position: ps.position, depth: dep, role: ps.role, outletName,
                probability: prob, useProbability: true, disable: false,
                sticky: 0, cooldown: 0, delay: 0, world: it.bookName, _crVirtual: true,
            });
        }
    }
    return entries;
}

function installActivatedEntriesGuard() {
    const ctx = globalThis.SillyTavern?.getContext?.(), evt = ctx?.event_types?.WORLD_INFO_ACTIVATED, evObj = ctx?.eventSource?.events;
    if (!ctx?.eventSource || !evt || !evObj) return;
    if (!evObj[evt]) evObj[evt] = [];
    const list = evObj[evt], ex = list.find(fn => fn?._crGuard);
    if (ex) { if (list[0] !== ex) { list.splice(list.indexOf(ex), 1); list.unshift(ex); } return; }
    const guard = arr => { if (Array.isArray(arr)) for (let i = arr.length - 1; i >= 0; i--) if (arr[i]?._crStripActivated) arr.splice(i, 1); };
    guard._crGuard = true;
    list.unshift(guard);
}

function registerWorldInfoHook() {
    if (wiHookRegistered) return;
    const ctx = globalThis.SillyTavern?.getContext?.(), evt = ctx?.event_types?.WORLDINFO_ENTRIES_LOADED;
    if (!ctx?.eventSource || !evt) return;
    ctx.eventSource.on(evt, async data => {
        if (!data || typeof data !== 'object') return;
        if (!Array.isArray(data.chatLore)) data.chatLore = [];
        for (let i = data.chatLore.length - 1; i >= 0; i--) if (data.chatLore[i]?._crVirtual) data.chatLore.splice(i, 1);
        const s = getSettings();
        await Promise.all([s.pinnedLorebooks.length ? ensureLorebooksCached(s.pinnedLorebooks) : null, ensureActiveCharsPrefetched()]);
        const stA = new Set();
        for (const arr of [data.globalLore, data.characterLore, data.chatLore, data.personaLore]) {
            if (!Array.isArray(arr)) continue;
            for (const e of arr) if (e && !e._crVirtual && !e.disable && e.world && e.uid !== undefined) stA.add(makeLoreKey(e.world, e.uid));
        }
        lastActiveSTEntries = stA;
        installActivatedEntriesGuard();
        const ve = buildVirtualLoreEntries(stA);
        if (ve.length) data.chatLore.push(...ve);
    });
    if (ctx.event_types?.WORLDINFO_UPDATED) {
        ctx.eventSource.on(ctx.event_types.WORLDINFO_UPDATED, b => {
            if (b) loreBookCache.delete(b); else loreBookCache.clear();
            if ($('#cr_floating_panel').hasClass('cr-open') && uiState.tab.startsWith('lore:')) {
                fetchLorebook(uiState.tab.slice(5), true).then(() => renderRecallerPanel());
            }
        });
    }
    if (ctx.event_types?.CHARACTER_EDITED) {
        ctx.eventSource.on(ctx.event_types.CHARACTER_EDITED, () => { tokenCache.clear(); lazyCharCache.clear(); });
    }
    wiHookRegistered = true;
}

// ---------- Item Read / Write ----------

function isLoreTab() { return String(uiState.tab).startsWith('lore:'); }
function getTabLoreBookName() { return isLoreTab() ? String(uiState.tab).slice(5) : null; }
function getTargetScopeForEdits() {
    return (uiState.tab === 'chat' || uiState.tab === 'scenario' || uiState.tab === 'presets')
        ? uiState.tab
        : (uiState.loreScope === 'scenario' ? 'scenario' : 'chat');
}

function getDisplayItem(kind, key) {
    let res;
    if (kind === 'lore') {
        const p = parseLoreKey(key), raw = p ? loreBookCache.get(p.bookName)?.entries?.[p.uid] : null;
        if (getTargetScopeForEdits() === 'chat') res = resolveEffectiveLoreEntry(key, raw);
        else {
            const sa = getCurrentScenarioAvatar(), st = sa ? getSettings().scenarioLore?.[sa]?.[key] : null;
            const bc = loreRawToConfig(raw, false);
            res = st?.enabled
            ? { cfg: { ...bc, ...st }, source: 'scenario', sourceColor: null, presetName: null, presetId: null, baseSources: [], presetSources: [], activeSources: [], pulseClass: '', hasChatOverride: false, hasBase: false }
            : { cfg: bc, source: 'none', sourceColor: null, presetName: null, presetId: null, baseSources: [], presetSources: [], activeSources: [], pulseClass: '', hasChatOverride: false, hasBase: false };
        }
    } else if (uiState.tab === 'chat') {
        res = resolveEffectiveChatEntry(key);
    } else if (uiState.tab === 'scenario') {
        const sa = getCurrentScenarioAvatar(), st = sa ? getSettings().scenarios?.[sa]?.[key] : null;
        res = st?.enabled
        ? { cfg: { ...defaultEntryConfig(), ...st }, source: 'scenario', sourceColor: null, presetName: null, presetId: null, baseSources: [], presetSources: [], activeSources: [], pulseClass: '', hasChatOverride: false, hasBase: false }
        : { cfg: defaultEntryConfig(), source: 'none', sourceColor: null, presetName: null, presetId: null, baseSources: [], presetSources: [], activeSources: [], pulseClass: '', hasChatOverride: false, hasBase: false };
    } else {
        const p = getSettings().presets.find(x => x.id === uiState.editingPresetId), st = p?.entries?.[key];
        res = st?.enabled
        ? { cfg: { ...defaultEntryConfig(), ...st }, source: 'preset', sourceColor: getPresetColor(p), presetName: p.name, presetId: p.id, baseSources: [], presetSources: [], activeSources: [], pulseClass: '', hasChatOverride: false, hasBase: false }
        : { cfg: defaultEntryConfig(), source: 'none', sourceColor: p ? getPresetColor(p) : null, presetName: null, presetId: null, baseSources: [], presetSources: [], activeSources: [], pulseClass: '', hasChatOverride: false, hasBase: false };
    }
    if (!res.cfg.enabled && !res.hasBase) {
        const draft = draftPlacementMap.get(getDraftKey(kind, key));
        if (draft) res = { ...res, cfg: { ...res.cfg, ...draft, enabled: false } };
    }
    return res;
}

function getWriteMap(kind, sc, cr = false) {
    const s = getSettings();
    if (sc === 'presets') return (uiState.editingPresetId && kind === 'char') ? (s.presets.find(x => x.id === uiState.editingPresetId)?.entries || null) : null;
    const sn = kind === 'lore' ? (sc === 'chat' ? 'chatLore' : 'scenarioLore') : (sc === 'chat' ? 'chats' : 'scenarios');
    const k = sc === 'chat' ? getCurrentChatKey() : getCurrentScenarioAvatar();
    if (!k) return null;
    if (!s[sn][k] && cr) s[sn][k] = {};
    return s[sn][k] || null;
}

function cleanupWriteMap(kind, sc) {
    if (sc === 'presets') return;
    const s = getSettings();
    const sn = kind === 'lore' ? (sc === 'chat' ? 'chatLore' : 'scenarioLore') : (sc === 'chat' ? 'chats' : 'scenarios');
    const k = sc === 'chat' ? getCurrentChatKey() : getCurrentScenarioAvatar();
    if (k && s[sn][k] && !Object.keys(s[sn][k]).length) delete s[sn][k];
}

function writeDisplayItem(kind, key, upd) {
    const sc = getTargetScopeForEdits(), m = getWriteMap(kind, sc, true), dk = getDraftKey(kind, key);
    if (!m) return getDisplayItem(kind, key);
    if (!m[key]) {
        const b = getDisplayItem(kind, key).cfg;
        m[key] = { ...b, customCombo: [...(b.customCombo || DEFAULT_COMBO)] };
    }
    upd(m[key]);
    if (m[key].enabled) draftPlacementMap.delete(dk);

    if (kind === 'lore') {
        const p = parseLoreKey(key), raw = p ? loreBookCache.get(p.bookName)?.entries?.[p.uid] : null;
        if (m[key].enabled && raw && isLoreEntryActiveInST(p.bookName, p.uid, raw, sc)) {
            delete m[key]; cleanupWriteMap('lore', sc);
            SillyTavern.getContext().saveSettingsDebounced(); updateLauncherBadge();
            showAlreadyActiveInSTWarning(getLoreEntryTitle(raw));
            return getDisplayItem('lore', key);
        }
        if (sc === 'chat') {
            const sa = getCurrentScenarioAvatar(), sr = sa ? getSettings().scenarioLore?.[sa]?.[key] : null;
            const top = sr?.enabled ? { ...loreRawToConfig(raw, false), ...sr } : null;
            if (top && configsEqual(m[key], top, true)) { delete m[key]; cleanupWriteMap('lore', 'chat'); }
            else if (!top && !m[key].enabled) { draftPlacementMap.set(dk, { ...m[key] }); delete m[key]; cleanupWriteMap('lore', 'chat'); }
        } else if (!m[key].enabled) { draftPlacementMap.set(dk, { ...m[key] }); delete m[key]; cleanupWriteMap('lore', 'scenario'); }
    } else if (sc === 'chat') {
        const top = collectBaseSources(key)[0] || null;
        if (top && configsEqual(m[key], top.cfg)) { delete m[key]; cleanupWriteMap('char', 'chat'); }
        else if (!top && !m[key].enabled) { draftPlacementMap.set(dk, { ...m[key], customCombo: [...(m[key].customCombo || DEFAULT_COMBO)] }); delete m[key]; cleanupWriteMap('char', 'chat'); }
    } else if (!m[key].enabled) {
        draftPlacementMap.set(dk, { ...m[key], customCombo: [...(m[key].customCombo || DEFAULT_COMBO)] });
        delete m[key];
        if (sc === 'scenario') cleanupWriteMap('char', 'scenario');
    }
    SillyTavern.getContext().saveSettingsDebounced();
    updateLauncherBadge();
    return getDisplayItem(kind, key);
}

function resetItemOverride(kind, key) {
    if (getTargetScopeForEdits() !== 'chat') return getDisplayItem(kind, key);
    const m = getWriteMap(kind, 'chat', false);
    if (!m || !Object.prototype.hasOwnProperty.call(m, key)) return getDisplayItem(kind, key);
    delete m[key];
    cleanupWriteMap(kind, 'chat');
    SillyTavern.getContext().saveSettingsDebounced();
    updateLauncherBadge();
    return getDisplayItem(kind, key);
}

// ---------- UI HTML Builders ----------

function buildFieldSelectHtml(sel, incDef = true) {
    const sv = (getSettings().customCombos || []).map(c => ({ value: `combo:${c.id}`, label: c.name }));
    const b = (incDef ? BASE_FIELD_OPTIONS : BASE_FIELD_OPTIONS.filter(o => o.value !== 'default'))
        .map(o => `<option value="${escapeHtml(o.value)}"${sel === o.value ? ' selected' : ''}>${escapeHtml(o.label)}</option>`).join('');
    return `${b}${sv.length ? `<optgroup label="Saved Combos">${sv.map(o => `<option value="${escapeHtml(o.value)}"${sel === o.value ? ' selected' : ''}>${escapeHtml(o.label)}</option>`).join('')}</optgroup>` : ''}<option value="custom_combo"${sel === 'custom_combo' ? ' selected' : ''}>Custom</option>`;
}

function canResetItem(e) { return getTargetScopeForEdits() === 'chat' && e.hasChatOverride && e.hasBase; }

function buildMacroTagHtml(macroInfo, compact = false) {
    if (!macroInfo) return '';
    return compact
        ? `<span class="cr-gallery-chip is-macro-warn" title="${escapeHtml(macroInfo.tooltip)}">⚠ Macro: ${escapeHtml(macroInfo.shortLabel)}</span>`
        : `<span class="cr-source-tag is-macro-warn" title="${escapeHtml(macroInfo.tooltip)}">⚠ Macro Active! (${escapeHtml(macroInfo.fullLabel)})</span>`;
}

function buildSourceTagHtml(e, cur, lore, macroInfo = null, isHidden = false) {
    const p = [];
    if (getTargetScopeForEdits() === 'chat') {
        const cnt = e.activeSources?.length || 0;
        if (e.source === 'override') p.push('<span class="cr-source-tag is-override">Overwritten</span>');
        else if (cnt >= 2) {
            const allP = e.activeSources.every(x => x.type === 'preset');
            p.push(`<span class="cr-source-tag ${allP ? 'is-preset' : 'is-multi'}">${escapeHtml(allP ? `Presets (${cnt})` : `${cnt} Sources`)}</span>`);
        } else if (e.source === 'chat' && e.cfg.enabled) p.push('<span class="cr-source-tag is-chat">Chat</span>');
        else if (e.source === 'scenario') p.push('<span class="cr-source-tag is-scenario">Scenario</span>');
        else if (e.source === 'preset') p.push(`<span class="cr-source-tag is-preset">${escapeHtml(e.presetName ? `Preset: ${e.presetName}` : 'Preset')}</span>`);
    }
    if (macroInfo) p.push(buildMacroTagHtml(macroInfo, false));
    if (isHidden) p.push('<span class="cr-source-tag">Hidden</span>');
    if (lore) p.push('<span class="cr-source-tag">Lore</span>');
    if (cur) p.push('<span class="cr-source-tag">Current</span>');
    return p.join('');
}

function buildOverridingSourcesHtml(e) {
    if (getTargetScopeForEdits() !== 'chat' || e.source !== 'override' || !e.baseSources?.length) return '';
    return `<div class="cr-overriding-box"><span class="cr-overriding-label">Overriding:</span>${e.baseSources.map((s, i) => `<span class="cr-ovr-src-pill" style="--cr-pill-color:${escapeHtml(s.color)};" title="${i === 0 ? 'Reset reverts to this source' : 'Also includes this item'}">${escapeHtml(s.type === 'preset' ? `Preset: ${s.label}` : s.label)}</span>`).join('')}</div>`;
}

function buildPresetSourcesHtml(e) {
    if (getTargetScopeForEdits() !== 'chat' || e.source === 'override' || !e.activeSources || e.activeSources.length < 2) return '';
    const allP = e.activeSources.every(x => x.type === 'preset');
    const hdr = allP ? `Active in ${e.activeSources.length} Presets:` : `Active in ${e.activeSources.length} Sources:`;
    return `<div class="cr-preset-sources-box"><span class="cr-preset-sources-label">${escapeHtml(hdr)}</span>${e.activeSources.map(p => `<span class="cr-ovr-src-pill" style="--cr-pill-color:${escapeHtml(p.color)};">${escapeHtml(p.type === 'preset' ? `Preset: ${p.label}` : p.label)}</span>`).join('')}</div>`;
}

function buildPosChipHtml(cfg) {
    const pos = POSITION_OPTIONS.find(p => p.value === cfg.position)?.label || '';
    const isKw = cfg.strategy === 'keyword';
    return `<span class="cr-gallery-chip ${isKw ? 'is-key' : 'is-const'}">${isKw ? '🟢' : '🔵'} ${escapeHtml(pos)}</span>`;
}

function buildComboPillsHtml(sel, attr = 'data-combo-field') {
    const act = new Set(normalizeComboArray(sel));
    return COMBO_FIELDS.map(f => `<button type="button" class="cr-combo-pill${act.has(f.key) ? ' cr-active' : ''}" ${attr}="${escapeHtml(f.key)}">${escapeHtml(f.short)}</button>`).join('');
}

function buildControlsHtml(cfg, kind = 'char', key = '') {
    const isD = cfg.position.startsWith('at_depth_'), isOut = cfg.position === 'outlet';
    const isKw = cfg.strategy === 'keyword', isCb = kind === 'char' && cfg.field === 'custom_combo';
    const defOut = key ? getDefaultOutletName(kind, key) : 'Name';
    const posOpts = POSITION_OPTIONS.map(o => `<option value="${o.value}"${cfg.position === o.value ? ' selected' : ''}>${escapeHtml(o.label)}</option>`).join('');
    const fb = kind === 'char'
        ? `<div class="cr-ctrl"><label>Field</label><select class="cr-autosize" data-prop="field">${buildFieldSelectHtml(cfg.field, true)}</select></div><div class="cr-combo-tray cr-ctrl-combo${isCb ? '' : ' cr-hidden'}"><span class="cr-combo-tray-label">Fields:</span>${buildComboPillsHtml(cfg.customCombo || getSettings().defaultPlacement?.customCombo || DEFAULT_COMBO)}</div>`
        : '';
    const outletHtml = `<div class="cr-ctrl cr-ctrl-outlet${isOut ? '' : ' cr-hidden'}"><label>Outlet Name (paste macro anywhere; Trigger/Order still apply)</label><div class="cr-outlet-row"><input type="text" data-prop="outletName" placeholder="${escapeHtml(defOut)}" value="${escapeHtml(cfg.outletName || '')}" /><button type="button" class="cr-pill-btn cr-copy-outlet-btn" title="Copy {{outlet::...}} macro"><i class="fa-regular fa-copy"></i> <span>Copy Macro</span></button></div></div>`;
    return `<div class="cr-controls"><div class="cr-ctrl"><label>Strategy</label><select class="cr-autosize" data-prop="strategy"><option value="constant"${cfg.strategy === 'constant' ? ' selected' : ''}>🔵 Constant</option><option value="keyword"${cfg.strategy === 'keyword' ? ' selected' : ''}>🟢 Keyword</option></select></div><div class="cr-ctrl"><label>Position</label><select class="cr-autosize" data-prop="position">${posOpts}</select></div><div class="cr-ctrl cr-ctrl-depth${isD ? '' : ' cr-hidden'}"><label>Depth</label><input type="number" min="0" max="1000" data-prop="depth" value="${escapeHtml(cfg.depth)}" /></div><div class="cr-ctrl"><label>Order</label><input class="cr-num-wide" type="number" min="0" step="1" data-prop="order" value="${escapeHtml(cfg.order)}" /></div><div class="cr-ctrl"><label>Trigger %</label><input type="number" min="0" max="100" step="1" data-prop="trigger" value="${escapeHtml(cfg.trigger)}" /></div>${fb}${outletHtml}<div class="cr-ctrl cr-ctrl-keywords${isKw ? '' : ' cr-hidden'}"><label>Keywords (comma-separated, empty = won't trigger)</label><input type="text" data-prop="keywords" placeholder="e.g., FBI, Fallen Angel" value="${escapeHtml(cfg.keywords)}" /></div></div>`;
}

// ---------- Clear Selection / Clear All ----------

function getClearActionsState() {
    if (uiState.showTheme) return { showClearPage: false, pageLabel: '', showClearAll: false };
    const s = getSettings(), ck = getCurrentChatKey(), sa = getCurrentScenarioAvatar();
    const lb = getTabLoreBookName();

    if (uiState.tab === 'chat') {
        if (!ck) return { showClearPage: false, pageLabel: 'Clear Chat Selection', showClearAll: false };
        const hasChatOwn = Boolean(Object.keys(s.chats?.[ck] || {}).length > 0 || Object.keys(s.chatLore?.[ck] || {}).length > 0);
        let hasAnyActive = false;
        const avs = new Set([...Object.keys((sa && s.scenarios?.[sa]) || {}), ...Object.keys(s.chats?.[ck] || {})]);
        for (const p of [...getLinkedPresets('chat', ck), ...getLinkedPresets('scenario', sa)]) {
            for (const a of Object.keys(p.entries || {})) avs.add(a);
        }
        for (const av of avs) { if (resolveEffectiveChatEntry(av).cfg.enabled) { hasAnyActive = true; break; } }
        if (!hasAnyActive) {
            const wks = new Set([...Object.keys((sa && s.scenarioLore?.[sa]) || {}), ...Object.keys(s.chatLore?.[ck] || {})]);
            for (const wk of wks) {
                const p = parseLoreKey(wk), raw = p ? loreBookCache.get(p.bookName)?.entries?.[p.uid] : null;
                if (raw && s.pinnedLorebooks.includes(p.bookName) && resolveEffectiveLoreEntry(wk, raw).cfg.enabled) { hasAnyActive = true; break; }
            }
        }
        return { showClearPage: hasChatOwn, pageLabel: 'Clear Chat Selection', showClearAll: hasAnyActive };
    }
    if (uiState.tab === 'scenario') {
        const hasScen = Boolean(sa && (Object.values(s.scenarios?.[sa] || {}).some(e => e?.enabled) || Object.values(s.scenarioLore?.[sa] || {}).some(e => e?.enabled)));
        return { showClearPage: hasScen, pageLabel: 'Clear Scenario Selection', showClearAll: false };
    }
    if (uiState.tab === 'presets') {
        if (uiState.editingPresetId) {
            const ep = s.presets.find(p => p.id === uiState.editingPresetId);
            const hasCards = Boolean(ep && Object.values(ep.entries || {}).some(e => e?.enabled));
            return { showClearPage: hasCards, pageLabel: 'Clear Preset Selection', showClearAll: false };
        }
        const hasLinked = Boolean((ck && s.chatPresets?.[ck]?.length > 0) || (sa && s.scenarioPresets?.[sa]?.length > 0));
        return { showClearPage: hasLinked, pageLabel: 'Clear Preset Selection', showClearAll: false };
    }
    if (lb) {
        const pref = `wi::${lb}::`, sc = uiState.loreScope === 'scenario' ? 'scenario' : 'chat';
        const k = sc === 'chat' ? ck : sa, map = k ? (sc === 'chat' ? s.chatLore?.[k] : s.scenarioLore?.[k]) : null;
        const hasEntries = Boolean(map && Object.entries(map).some(([wk, e]) => wk.startsWith(pref) && (sc === 'chat' || e?.enabled)));
        return { showClearPage: hasEntries, pageLabel: 'Clear Lorebook Selection', showClearAll: false };
    }
    return { showClearPage: false, pageLabel: '', showClearAll: false };
}

function renderFooterClearActions() {
    const $wrap = $('#cr_footer_clear_actions');
    if (!$wrap.length) return;
    const st = getClearActionsState();
    const btns = [];
    if (st.showClearPage) {
        btns.push(`<button type="button" class="cr-pill-btn cr-danger-btn cr-clear-btn" data-clear-action="page">${escapeHtml(st.pageLabel)}</button>`);
    }
    if (st.showClearAll) {
        btns.push('<button type="button" class="cr-danger-outline-btn cr-clear-btn" data-clear-action="all">Clear All</button>');
    }
    $wrap.toggleClass('cr-hidden', !btns.length).html(btns.join(''));
}

function executeClearAction(mode) {
    const s = getSettings(), ck = getCurrentChatKey(), sa = getCurrentScenarioAvatar(), lb = getTabLoreBookName();
    if (mode === 'all' && uiState.tab === 'chat' && ck) {
        openInlineDialog({
            title: 'Clear All Active Cards',
            message: 'Turns off all active cards and lore in this chat. Global Scenarios and Presets stay safe.',
            confirmLabel: 'Clear All', danger: true,
            onConfirm: () => {
                delete s.chats[ck]; delete s.chatLore[ck]; delete s.chatPresets[ck]; draftPlacementMap.clear();
                const remAvs = new Set(Object.keys((sa && s.scenarios?.[sa]) || {}));
                for (const p of getLinkedPresets('scenario', sa)) for (const a of Object.keys(p.entries || {})) remAvs.add(a);
                for (const av of remAvs) {
                    const top = collectBaseSources(av)[0];
                    if (top) { s.chats[ck] ??= {}; s.chats[ck][av] = { ...top.cfg, enabled: false }; }
                }
                for (const wk of Object.keys((sa && s.scenarioLore?.[sa]) || {})) {
                    const p = parseLoreKey(wk), raw = p ? loreBookCache.get(p.bookName)?.entries?.[p.uid] : null;
                    if (raw && s.scenarioLore[sa][wk]?.enabled) {
                        s.chatLore[ck] ??= {};
                        s.chatLore[ck][wk] = { ...loreRawToConfig(raw, false), ...s.scenarioLore[sa][wk], enabled: false };
                    }
                }
                SillyTavern.getContext().saveSettingsDebounced(); updateLauncherBadge(); renderRecallerPanel();
            },
        });
        return;
    }
    if (uiState.tab === 'chat' && ck) {
        openInlineDialog({
            title: 'Clear Chat Selection',
            message: 'Clears this chat\'s picks and overrides. Scenario and Preset cards stay active.',
            confirmLabel: 'Clear', danger: true,
            onConfirm: () => { delete s.chats[ck]; delete s.chatLore[ck]; draftPlacementMap.clear(); SillyTavern.getContext().saveSettingsDebounced(); updateLauncherBadge(); renderRecallerPanel(); },
        });
    } else if (uiState.tab === 'scenario' && sa) {
        openInlineDialog({
            title: 'Clear Scenario Selection',
            message: 'Clears all baseline cards and lore saved for this Scenario.',
            confirmLabel: 'Clear', danger: true,
            onConfirm: () => { delete s.scenarios[sa]; delete s.scenarioLore[sa]; draftPlacementMap.clear(); SillyTavern.getContext().saveSettingsDebounced(); updateLauncherBadge(); renderRecallerPanel(); },
        });
    } else if (uiState.tab === 'presets') {
        if (uiState.editingPresetId) {
            const ep = s.presets.find(p => p.id === uiState.editingPresetId);
            if (!ep) return;
            openInlineDialog({
                title: 'Clear Preset Selection',
                message: `Removes all selected cards from "${ep.name}".`,
                confirmLabel: 'Clear', danger: true,
                onConfirm: () => { ep.entries = {}; draftPlacementMap.clear(); SillyTavern.getContext().saveSettingsDebounced(); updateLauncherBadge(); renderRecallerPanel(); },
            });
        } else {
            openInlineDialog({
                title: 'Clear Preset Selection',
                message: 'Unlinks active presets from this Chat and Scenario. Presets are not deleted.',
                confirmLabel: 'Clear', danger: true,
                onConfirm: () => { if (ck) delete s.chatPresets[ck]; if (sa) delete s.scenarioPresets[sa]; SillyTavern.getContext().saveSettingsDebounced(); updateLauncherBadge(); renderRecallerPanel(); },
            });
        }
    } else if (lb) {
        const sc = uiState.loreScope === 'scenario' ? 'scenario' : 'chat', k = sc === 'chat' ? ck : sa;
        if (!k) return;
        const sn = sc === 'chat' ? 'chatLore' : 'scenarioLore', pref = `wi::${lb}::`;
        openInlineDialog({
            title: 'Clear Lorebook Selection',
            message: `Clears ${sc === 'chat' ? 'Chat' : 'Scenario'} picks from "${lb}".`,
            confirmLabel: 'Clear', danger: true,
            onConfirm: () => {
                const map = s[sn][k];
                if (map) { for (const wk of Object.keys(map)) if (wk.startsWith(pref)) delete map[wk]; if (!Object.keys(map).length) delete s[sn][k]; }
                draftPlacementMap.clear(); SillyTavern.getContext().saveSettingsDebounced(); updateLauncherBadge(); renderRecallerPanel();
            },
        });
    }
}

// ---------- Modals & Popovers ----------

function closeCardPopover() { uiState.popoverItem = null; const $p = $('#cr_card_popover'); clearPulseClasses($p); $p.removeClass('cr-open'); }
function closeActiveListPopover() { $('#cr_active_list_popover').removeClass('cr-open'); $('#cr_floating_launcher').removeClass('cr-suppress-tooltip'); }
function closeMacrosModal() { $('#cr_macros_modal').removeClass('cr-open'); }
function closeInlineDialog() { inlineDialogCallback = null; $('#cr_inline_dialog').removeClass('cr-open'); $('#cr_dlg_extra').empty(); }
function closePresetEditorModal() { uiState.editorPresetId = null; $('#cr_preset_editor_modal').removeClass('cr-open'); }
function closeLorePickerModal() { $('#cr_lore_picker_modal').removeClass('cr-open'); }

function openInlineDialog({ title, message = '', inputValue = null, placeholder = '', confirmLabel = 'OK', danger = false, extraHtml = '', onConfirm }) {
    const $d = $('#cr_inline_dialog'); inlineDialogCallback = onConfirm;
    $d.find('#cr_dlg_title').text(title);
    $d.find('#cr_dlg_msg').text(message).toggleClass('cr-hidden', !message);
    $d.find('#cr_dlg_extra').html(extraHtml);
    const $in = $d.find('#cr_dlg_input');
    if (inputValue !== null) $in.removeClass('cr-hidden').attr('placeholder', placeholder).val(inputValue); else $in.addClass('cr-hidden');
    $d.find('#cr_dlg_ok').text(confirmLabel).toggleClass('cr-danger-solid-btn', Boolean(danger)).toggleClass('cr-accent-btn', !danger);
    $d.addClass('cr-open'); applyTheme();
    setTimeout(() => { if (inputValue !== null) { $in[0].focus(); $in[0].select(); } else $d.find('#cr_dlg_ok')[0].focus(); }, 10);
}
function doubleConfirmDialog({ title, firstMessage, secondMessage, confirmLabel = 'Yes, Clear', onConfirmed }) {
    openInlineDialog({
        title, message: firstMessage, confirmLabel: 'Continue', danger: true,
        onConfirm: () => openInlineDialog({ title: 'Final Confirmation', message: secondMessage, confirmLabel, danger: true, onConfirm: onConfirmed }),
    });
}
function compressImageFile(file, maxDim = 640) {
    return new Promise((res, rej) => {
        const rd = new FileReader();
        rd.onerror = () => rej(new Error('Failed to read file'));
        rd.onload = () => {
            const img = new Image();
            img.onerror = () => rej(new Error('Invalid image'));
            img.onload = () => {
                let w = img.width, h = img.height;
                if (w > maxDim || h > maxDim) { const s = maxDim / Math.max(w, h); w = Math.round(w * s); h = Math.round(h * s); }
                const c = document.createElement('canvas'); c.width = w; c.height = h;
                c.getContext('2d').drawImage(img, 0, 0, w, h);
                res(c.toDataURL('image/jpeg', 0.84));
            };
            img.src = String(rd.result);
        };
        rd.readAsDataURL(file);
    });
}
function openLoreIconEditor(book) {
    openInlineDialog({
        title: `Icon for "${book}"`, message: 'Enter any emoji/symbol, or leave blank for no icon:',
        inputValue: getLorebookIcon(book), placeholder: 'None', confirmLabel: 'Save',
                     extraHtml: `<div class="cr-emoji-quick-row"><button type="button" class="cr-pill-btn" data-pick-emoji="" style="height:32px;padding:0 9px;">None</button>${QUICK_EMOJIS.map(em => `<button type="button" class="cr-emoji-btn" data-pick-emoji="${em}">${em}</button>`).join('')}</div>`,
                     onConfirm: v => {
                         const s = getSettings(), i = String(v ?? '').trim();
                         if (i === DEFAULT_LORE_ICON) delete s.loreIcons[book];
                         else s.loreIcons[book] = i;
                         SillyTavern.getContext().saveSettingsDebounced(); renderRecallerPanel();
                     },
    });
    $('#cr_dlg_extra').off('click', '[data-pick-emoji]').on('click', '[data-pick-emoji]', function () { $('#cr_dlg_input').val(String($(this).attr('data-pick-emoji'))); });
}
function openLorePickerModal() {
    closeCardPopover(); closeMacrosModal(); closePresetEditorModal(); closeInlineDialog();
    const books = getAvailableLorebooks(), s = getSettings(), $m = $('#cr_lore_picker_modal');
    const rList = (q = '') => {
        const ql = q.trim().toLowerCase(), sh = books.filter(b => !ql || b.toLowerCase().includes(ql));
        $('#cr_lp_list').html(!sh.length
            ? '<div style="text-align:center;padding:20px;color:var(--cr-muted);">No lorebooks found.</div>'
            : sh.map(b => {
                const pin = s.pinnedLorebooks.includes(b);
                return `<div class="cr-lore-picker-row"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${getLorebookIcon(b) ? `${escapeHtml(getLorebookIcon(b))} ` : ''}${escapeHtml(b)}</span><button type="button" class="${pin ? 'cr-pill-btn cr-active' : 'cr-accent-btn'}" data-pick-lore="${escapeHtml(b)}">${pin ? 'Pinned ✓' : '+ Add Tab'}</button></div>`;
            }).join(''));
    };
    $m.html(`<div class="cr-header" style="cursor:default;"><div class="cr-title-wrap"><i class="fa-solid fa-book-open cr-title-icon"></i><span class="cr-title">Add Lorebook Tab</span></div><button type="button" id="cr_lp_close" class="cr-icon-btn cr-close-btn">✕</button></div><div class="cr-modal-body"><input id="cr_lp_search" class="cr-search" type="search" placeholder="Search lorebooks..." /><div id="cr_lp_list" style="display:flex;flex-direction:column;gap:6px;max-height:48vh;overflow-y:auto;"></div><div style="font-size:0.8em;color:var(--cr-muted);">Read-only to Lorebook files. Entries inherit their existing ST placement config by default.</div></div>`).addClass('cr-open');
    applyTheme(); rList(''); setTimeout(() => $('#cr_lp_search')[0]?.focus(), 10);
    $('#cr_lp_close').on('click', closeLorePickerModal);
    $('#cr_lp_search').on('input', function () { rList(String($(this).val() ?? '')); });
    $('#cr_lp_list').on('click', '[data-pick-lore]', async function () {
        const b = String($(this).attr('data-pick-lore'));
        if (!s.pinnedLorebooks.includes(b)) {
            s.pinnedLorebooks.push(b); SillyTavern.getContext().saveSettingsDebounced();
            await fetchLorebook(b); closeLorePickerModal();
            uiState.showTheme = false; uiState.tab = `lore:${b}`; uiState.page = 1; renderRecallerPanel();
        } else {
            openInlineDialog({
                title: 'Remove Lorebook Tab',
                message: `Remove "${b}" and forget all saved selections, overrides, custom images, and icon settings for it?`,
                confirmLabel: 'Remove & Clear', danger: true,
                onConfirm: () => {
                    purgeLorebookData(b);
                    if (uiState.tab === `lore:${b}`) uiState.tab = 'chat';
                    SillyTavern.getContext().saveSettingsDebounced(); updateLauncherBadge();
                    rList(String($('#cr_lp_search').val() ?? '')); renderRecallerPanel();
                },
            });
        }
    });
}
function renderPresetEditorDescSection(desc) {
    const $w = $('#cr_pe_desc_wrap');
    if (!$w.length) return;
    if (uiState.editorDescMode === 'edit') {
        $w.html(`<textarea id="cr_pe_desc_input" class="cr-md-textarea" placeholder="Supports **bold**, *italic*, \`inline code\`, \`\`\`code blocks\`\`\`, > quotes, - lists, # headings..."></textarea>`);
        $('#cr_pe_desc_input').val(desc);
        $('#cr_pe_desc_toggle').text('Preview');
    } else {
        $w.html(`<div class="cr-md-box cr-md">${renderSafeMarkdown(desc) || '<span style="opacity:0.5;">No description. Click Edit to add one.</span>'}</div>`);
        $('#cr_pe_desc_toggle').text('Edit');
    }
}

function openPresetEditorModal(pid) {
    const s = getSettings(), p = s.presets.find(x => x.id === pid);
    if (!p) return;
    closeCardPopover(); closeMacrosModal(); closeInlineDialog(); closeLorePickerModal();
    uiState.editorPresetId = pid; uiState.editorImageDraft = String(p.customImage ?? '');
    const curD = String(p.description ?? ''), curC = getPresetColor(p);
    uiState.editorDescMode = curD.trim() ? 'preview' : 'edit';
    let showMode = p.showcaseImageMode || 'banner', compMode = p.compactImageMode || 'background';
    const defTitle = s.theme.presetTitle || '#eef0f7';

    const $m = $('#cr_preset_editor_modal');
    const cField = (id, lbl, val, ph) => `<div class="cr-theme-row"><label>${escapeHtml(lbl)}</label><div class="cr-theme-input-wrap"><input type="color" id="${id}_sw" class="cr-color-swatch" value="${escapeHtml(cssColorToHex(val || curC))}" /><input type="text" id="${id}_tx" class="cr-theme-text" value="${escapeHtml(val || '')}" placeholder="${escapeHtml(ph)}" /><button type="button" id="${id}_rs" class="cr-theme-reset-btn" title="Reset">↺</button></div></div>`;
    const mkMode = (arr, cur, attr) => arr.map(b => `<button type="button" class="cr-pill-btn${cur === b.v ? ' cr-active' : ''}" ${attr}="${b.v}">${b.l}</button>`).join('');

    $m.css('border-color', curC).html(`
        <div class="cr-header" style="cursor:default;"><div class="cr-title-wrap"><i class="fa-solid fa-pen cr-title-icon" style="color:${escapeHtml(curC)};"></i><span class="cr-title">Edit Preset</span></div><button type="button" id="cr_pe_close" class="cr-icon-btn cr-close-btn">✕</button></div>
        <div class="cr-modal-body">
            <div class="cr-theme-row"><label for="cr_pe_name">Preset Name</label><input id="cr_pe_name" class="cr-dialog-input" type="text" placeholder="Group Preset" /></div>
            <div class="cr-pe-color-grid">
                ${cField('cr_pe_col', 'Preset Accent Color', p.color || '', `Default (${s.theme.srcPreset})`)}
                ${cField('cr_pe_ttl', 'Title Color', p.titleColor || '', `Default (${defTitle})`)}
                ${cField('cr_pe_cbt', 'Chat Button Color', p.chatBtnColor || '', 'Lighter Preset Color')}
                ${cField('cr_pe_sbt', 'Scenario Button Color', p.scenBtnColor || '', 'Darker Preset Color')}
            </div>
            <div class="cr-theme-row">
                <label>Custom Image</label>
                <div id="cr_pe_cover_preview" class="cr-preset-cover-preview"></div>
                <div style="display:flex;flex-wrap:wrap;gap:6px;"><input id="cr_pe_file" type="file" accept="image/*" class="cr-hidden" /><button type="button" id="cr_pe_upload_btn" class="cr-pill-btn"><i class="fa-solid fa-upload"></i> Upload</button><button type="button" id="cr_pe_img_remove" class="cr-pill-btn cr-danger-btn"><i class="fa-solid fa-xmark"></i> Remove</button></div>
                <input id="cr_pe_img_url" class="cr-theme-text" type="text" placeholder="Or paste image URL (https://...)" />
            </div>
            <div class="cr-pe-color-grid">
                <div class="cr-theme-row"><label>Showcase Image Mode</label><div class="cr-btn-group" id="cr_pe_show_mode">${mkMode([{ v: 'none', l: 'None' }, { v: 'banner', l: 'Banner' }, { v: 'background', l: 'Background' }], showMode, 'data-show-mode')}</div></div>
                <div class="cr-theme-row"><label>Compact Image Mode</label><div class="cr-btn-group" id="cr_pe_comp_mode">${mkMode([{ v: 'none', l: 'None' }, { v: 'background', l: 'Background' }], compMode, 'data-comp-mode')}</div></div>
            </div>
            <div class="cr-theme-row"><div style="display:flex;align-items:center;justify-content:space-between;"><label style="font-size:0.72em;letter-spacing:0.5px;text-transform:uppercase;color:var(--cr-muted);">Description (Markdown)</label><button type="button" id="cr_pe_desc_toggle" class="cr-pill-btn" style="height:24px;padding:2px 9px;font-size:0.76em;"></button></div><div id="cr_pe_desc_wrap"></div></div>
        </div>
        <div class="cr-modal-footer"><button type="button" id="cr_pe_cancel" class="cr-pill-btn">Cancel</button><button type="button" id="cr_pe_save" class="cr-accent-btn">Save Changes</button></div>
    `).addClass('cr-open');
    applyTheme(); $('#cr_pe_name').val(p.name); let dd = curD;

    const bindCol = (id, fb, onChg) => {
        $(`#${id}_sw`).on('input', function () { const h = String($(this).val()); $(`#${id}_tx`).val(h); onChg?.(h); });
        $(`#${id}_tx`).on('input change', function () { const v = String($(this).val() ?? ''); if (v.trim()) $(`#${id}_sw`).val(cssColorToHex(v)); onChg?.(v); });
        $(`#${id}_rs`).on('click', () => { $(`#${id}_tx`).val(''); $(`#${id}_sw`).val(cssColorToHex(fb)); onChg?.(''); });
    };
    bindCol('cr_pe_col', s.theme.srcPreset, v => { const eff = String(v || '').trim() || s.theme.srcPreset; $m.css('border-color', eff); $m.find('.cr-title-icon').css('color', eff); });
    bindCol('cr_pe_ttl', defTitle); bindCol('cr_pe_cbt', curC); bindCol('cr_pe_sbt', curC);

    $('#cr_pe_show_mode').on('click', '[data-show-mode]', function () { showMode = String($(this).attr('data-show-mode')); $('#cr_pe_show_mode [data-show-mode]').removeClass('cr-active'); $(this).addClass('cr-active'); });
    $('#cr_pe_comp_mode').on('click', '[data-comp-mode]', function () { compMode = String($(this).attr('data-comp-mode')); $('#cr_pe_comp_mode [data-comp-mode]').removeClass('cr-active'); $(this).addClass('cr-active'); });

    const rp = () => {
        const src = String(uiState.editorImageDraft ?? '').trim();
        $('#cr_pe_cover_preview').html(src ? `<img src="${escapeHtml(src)}" alt="Cover" decoding="async" onerror="this.parentElement.textContent='Failed to load';" />` : 'No custom image set');
        $('#cr_pe_img_remove').prop('disabled', !src);
    };
    if (!uiState.editorImageDraft.startsWith('data:')) $('#cr_pe_img_url').val(uiState.editorImageDraft);
    rp(); renderPresetEditorDescSection(dd);
    $('#cr_pe_upload_btn').on('click', () => $('#cr_pe_file').trigger('click'));
    $('#cr_pe_file').on('change', async function () {
        const f = this.files?.[0]; if (!f) return;
        try {
            uiState.editorImageDraft = await uploadImageToSTFiles(await compressImageFile(f), `preset_${p.id}`);
            $('#cr_pe_img_url').val(uiState.editorImageDraft.startsWith('data:') ? '' : uiState.editorImageDraft); rp();
        } catch (e) { toastr?.error?.(e.message, 'Character Recaller'); }
    });
    $('#cr_pe_img_url').on('input change', function () {
        const u = String($(this).val() ?? '').trim();
        if (u) uiState.editorImageDraft = u; else if (!uiState.editorImageDraft.startsWith('data:')) uiState.editorImageDraft = '';
        rp();
    });
    $('#cr_pe_img_remove').on('click', () => { uiState.editorImageDraft = ''; $('#cr_pe_img_url').val(''); $('#cr_pe_file').val(''); rp(); });
    $('#cr_pe_desc_toggle').on('click', () => {
        if (uiState.editorDescMode === 'edit') { dd = String($('#cr_pe_desc_input').val() ?? ''); uiState.editorDescMode = 'preview'; }
        else uiState.editorDescMode = 'edit';
        renderPresetEditorDescSection(dd);
    });
    $('#cr_pe_close, #cr_pe_cancel').on('click', closePresetEditorModal);
    $('#cr_pe_save').on('click', () => {
        if (uiState.editorDescMode === 'edit') dd = String($('#cr_pe_desc_input').val() ?? '');
        const nx = String(uiState.editorImageDraft ?? '').trim();
        if (p.customImage && p.customImage !== nx) deleteUploadedFileIfOwned(p.customImage);
        p.name = getUniqueName(String($('#cr_pe_name').val() ?? '').trim() || 'Group Preset', s.presets.filter(x => x.id !== p.id).map(x => x.name), 'Group Preset');
        p.color = String($('#cr_pe_col_tx').val() ?? '').trim();
        p.titleColor = String($('#cr_pe_ttl_tx').val() ?? '').trim();
        p.chatBtnColor = String($('#cr_pe_cbt_tx').val() ?? '').trim();
        p.scenBtnColor = String($('#cr_pe_sbt_tx').val() ?? '').trim();
        p.showcaseImageMode = showMode; p.compactImageMode = compMode; p.customImage = nx; p.description = dd;
        SillyTavern.getContext().saveSettingsDebounced();
        closePresetEditorModal(); updateLauncherBadge(); renderRecallerPanel();
    });
}

function openActiveListPopover() {
    const $pop = $('#cr_active_list_popover'), $btn = $('#cr_floating_launcher');
    if (!$pop.length || !$btn.length) return;
    $btn.addClass('cr-suppress-tooltip');
    const gs = getActiveSessionGroups();
    const bh = !gs.length
        ? '<div style="font-size:0.82em;color:var(--cr-muted);padding:4px 0;">No characters or lore enabled.</div>'
        : gs.map(g => `<div><div class="cr-active-section-title ${g.cls}"${g.color ? ` style="--cr-item-color:${escapeHtml(g.color)};"` : ''}>${escapeHtml(g.title)}</div>${g.items.map(it => `<div class="cr-active-row"><span class="cr-active-dot ${it.cfg.strategy === 'keyword' ? 'is-keyword' : 'is-constant'}"></span><span class="cr-active-name">${escapeHtml(it.name)}</span><span class="cr-active-pos">${escapeHtml(it.cfg.position.startsWith('at_depth_') ? `@D${it.cfg.depth}` : (POSITION_OPTIONS.find(p => p.value === it.cfg.position)?.label || ''))}</span></div>`).join('')}</div>`).join('');
    $pop.html(`<div class="cr-popover-head" style="padding-bottom:6px;"><span class="cr-popover-title">Active Cast &amp; Lore</span><button type="button" class="cr-icon-btn cr-close-btn" id="cr_active_list_close" style="width:24px;height:24px;font-size:0.8em;">✕</button></div>${bh}`).addClass('cr-open');
    applyTheme();
    const br = $btn[0].getBoundingClientRect(), pr = $pop[0].getBoundingClientRect();
    $pop.css({
        left: `${(br.left - pr.width - 10) < 10 ? Math.min(window.innerWidth - pr.width - 10, br.right + 10) : (br.left - pr.width - 10)}px`,
        top: `${Math.max(10, Math.min(window.innerHeight - pr.height - 10, br.top + br.height / 2 - pr.height / 2))}px`,
    });
}

function buildMacrosModalHtml() {
    const combos = getSettings().customCombos || [];
    const exs = [
        { code: '{{card::Amy Rose}}', desc: 'Default macro field' },
        { code: '{{cardfield::Amy Rose::pers}}', desc: 'Personality field' },
        { code: '{{cardfield::Amy Rose::pers+scen+examples}}', desc: 'Inline + combo' },
        { code: '{{cardfield::Amy Rose::custom}}', desc: 'Default Macro Combo' },
        { code: '{{cardfield::Amy Rose::all}}', desc: 'Name + Desc + Pers + Scen' },
        { code: '{{card::Amy Rose.png}}', desc: 'Disambiguate by filename' },
        { code: '{{outlet::Amy Rose}}', desc: 'Outlet slot (uses panel Trigger/Order/Strategy)' },
    ];
    const comboRows = combos.length
        ? `<div class="cr-macros-section-title">Your Saved Combos</div><div style="display:flex;flex-direction:column;gap:6px;">${combos.map(c => `<div class="cr-macro-example"><code>${escapeHtml(`{{cardfield::Amy Rose::${c.name}}}`)}</code><span class="cr-macro-desc">${escapeHtml(normalizeComboArray(c.fields).map(k => COMBO_FIELDS.find(f => f.key === k)?.short || k).join(' + ') || 'Empty')}</span><button type="button" class="cr-pill-btn cr-copy-btn" data-copy="${escapeHtml(`{{cardfield::Amy Rose::${c.name}}}`)}"><i class="fa-regular fa-copy"></i></button></div>`).join('')}</div>`
        : '';
    return `<div class="cr-header" style="cursor:default;"><div class="cr-title-wrap"><i class="fa-solid fa-code cr-title-icon"></i><span class="cr-title">Macros Cheatsheet</span></div><button type="button" id="cr_macros_close" class="cr-icon-btn cr-close-btn">✕</button></div>
    <div class="cr-macros-body">
        <div class="cr-macros-section-title">Examples &amp; Outlets</div>
        <div style="display:flex;flex-direction:column;gap:6px;">${exs.map(ex => `<div class="cr-macro-example"><code>${escapeHtml(ex.code)}</code><span class="cr-macro-desc">${escapeHtml(ex.desc)}</span><button type="button" class="cr-pill-btn cr-copy-btn" data-copy="${escapeHtml(ex.code)}"><i class="fa-regular fa-copy"></i></button></div>`).join('')}</div>
        ${comboRows}
        <div class="cr-macros-section-title">Available Fields</div>
        <table class="cr-macros-table"><thead><tr><th>Field</th><th>Aliases</th><th>Pulls</th></tr></thead><tbody>
            <tr><td><code>description</code></td><td><code>desc</code></td><td>Description</td></tr>
            <tr><td><code>personality</code></td><td><code>pers</code></td><td>Personality</td></tr>
            <tr><td><code>scenario</code></td><td><code>scen</code></td><td>Scenario</td></tr>
            <tr><td><code>first_mes</code></td><td><code>first</code>, <code>greeting</code></td><td>First Message</td></tr>
            <tr><td><code>mes_example</code></td><td><code>examples</code>, <code>dialogue</code></td><td>Examples</td></tr>
            <tr><td><code>creator_notes</code></td><td><code>notes</code></td><td>Creator's Notes</td></tr>
            <tr><td><code>system_prompt</code></td><td><code>system</code></td><td>System Prompt</td></tr>
            <tr><td><code>post_history_instructions</code></td><td><code>phi</code>, <code>jailbreak</code></td><td>Post-History Inst.</td></tr>
            <tr><td><code>tags</code></td><td>—</td><td>Tags</td></tr>
            <tr><td><code>name</code></td><td>—</td><td>Display name</td></tr>
            <tr><td><code>custom_combo</code></td><td><code>custom</code></td><td>Default Macro Combo</td></tr>
            <tr><td><code>all</code></td><td><code>profile</code>, <code>summary</code></td><td>Name / Desc / Pers / Scen</td></tr>
        </tbody></table>
        <div style="font-size:0.78em;color:var(--cr-muted);line-height:1.45;">Tip: Cards using <code>{{card::...}}</code> or <code>{{cardfield::...}}</code> in your Author's Note, active Card, Persona, System Prompt, Prompt Manager, or active Lorebooks automatically get an amber <b>Macro Active!</b> tag unless enabled with <b>Outlet</b>.</div>
    </div>`;
}

function openMacrosModal() {
    closeCardPopover(); closeInlineDialog(); closePresetEditorModal(); closeLorePickerModal();
    $('#cr_macros_modal').html(buildMacrosModalHtml()).addClass('cr-open');
    applyTheme();
}

function getVisualCardEl(k, key) {
    return $('#cr_body').find('.cr-gallery-card, .cr-card-row').filter((_, el) => $(el).attr('data-kind') === k && $(el).attr('data-key') === key);
}

function syncListRowUi($r, k, key, e, macroMap = null) {
    const isH = isItemHidden(k, key);
    const mInfo = shouldShowMacroWarning(k, key, e, macroMap) ? macroMap.get(key) : null;
    $r.removeClass('src-chat src-scenario src-preset src-override src-none')
        .addClass(getSourceClass(e.source))
        .toggleClass('is-enabled', e.cfg.enabled)
        .toggleClass('is-disabled', !e.cfg.enabled);
    applyEntryColorAndPulse($r, e);
    $r.find('.cr-tags-slot').html(buildSourceTagHtml(e, k === 'char' && key === getCurrentScenarioAvatar(), k === 'lore', mInfo, isH));
    $r.find('.cr-tok-chip').text(`~${formatTok(getItemTokenEstimate(k, key, e.cfg))}t`);
    $r.find('.cr-reset-override-btn').toggleClass('cr-hidden', !canResetItem(e));
    const $hb = $r.find('.cr-hide-btn');
    $hb.toggleClass('is-unhide', isH).attr('title', isH ? 'Unhide item' : 'Hide item')
        .html(`<i class="fa-solid ${isH ? 'fa-eye' : 'fa-eye-slash'}"></i>`);

    const ovr = buildOverridingSourcesHtml(e), $exO = $r.find('.cr-overriding-box');
    if (ovr) { if ($exO.length) $exO.replaceWith(ovr); else $r.find('.cr-card-top').after(ovr); } else $exO.remove();
    const ps = buildPresetSourcesHtml(e), $exP = $r.find('.cr-preset-sources-box');
    if (ps) { if ($exP.length) $exP.replaceWith(ps); else $r.find('.cr-card-top').after(ps); } else $exP.remove();
}

function updateCardChips($c, k, key, e, macroMap = null) {
    applyEntryColorAndPulse($c, e);
    let srcC = '';
    if (getTargetScopeForEdits() === 'chat') {
        const cnt = e.activeSources?.length || 0;
        if (e.source === 'override') srcC = '<span class="cr-gallery-chip is-override">Overwritten</span>';
        else if (cnt >= 2) {
            const allP = e.activeSources.every(x => x.type === 'preset');
            srcC = `<span class="cr-gallery-chip ${allP ? 'is-preset' : 'is-multi'}">${allP ? `Preset (${cnt})` : `${cnt} Sources`}</span>`;
        } else if (e.source === 'chat' && e.cfg.enabled) srcC = '<span class="cr-gallery-chip is-chat">Chat</span>';
        else if (e.source === 'scenario') srcC = '<span class="cr-gallery-chip is-scenario">Scenario</span>';
        else if (e.source === 'preset') srcC = '<span class="cr-gallery-chip is-preset">Preset</span>';
    }
    const mInfo = shouldShowMacroWarning(k, key, e, macroMap) ? macroMap.get(key) : null;
    const curC = (k === 'char' && key === getCurrentScenarioAvatar()) ? '<span class="cr-gallery-chip">Current</span>' : '';
    const hidC = isItemHidden(k, key) ? '<span class="cr-gallery-chip is-hidden-tag">Hidden</span>' : '';
    $c.removeClass('src-chat src-scenario src-preset src-override src-none').addClass(getSourceClass(e.source))
    .find('.cr-gallery-meta').html(`${e.cfg.enabled ? buildPosChipHtml(e.cfg) : ''}${srcC}${buildMacroTagHtml(mInfo, true)}${hidC}${curC}`);
}

function syncPopoverUi($p, k, key, e, macroMap = null) {
    const isH = isItemHidden(k, key);
    const mInfo = shouldShowMacroWarning(k, key, e, macroMap) ? macroMap.get(key) : null;
    $p.removeClass('src-chat src-scenario src-preset src-override src-none')
        .addClass(getSourceClass(e.source))
        .toggleClass('is-enabled', e.cfg.enabled)
        .toggleClass('is-disabled', !e.cfg.enabled);
    applyEntryColorAndPulse($p, e);
    $p.find('.cr-tags-slot').html(buildSourceTagHtml(e, k === 'char' && key === getCurrentScenarioAvatar(), k === 'lore', mInfo, isH));
    $p.find('.cr-tok-chip').text(`~${formatTok(getItemTokenEstimate(k, key, e.cfg))} tok`);
    $p.find('#cr_pop_reset_ovr').toggleClass('cr-hidden', !canResetItem(e));
    $p.find('#cr_pop_hide_btn').toggleClass('is-unhide', isH)
        .attr('title', isH ? 'Unhide item' : 'Hide item')
        .html(`<i class="fa-solid ${isH ? 'fa-eye' : 'fa-eye-slash'}"></i> <span>${isH ? 'Unhide' : 'Hide'}</span>`);
    const ovr = buildOverridingSourcesHtml(e), $exO = $p.find('.cr-overriding-box');
    if (ovr) { if ($exO.length) $exO.replaceWith(ovr); else $p.find('.cr-toggle-group').after(ovr); } else $exO.remove();
    const ps = buildPresetSourcesHtml(e), $exP = $p.find('.cr-preset-sources-box');
    if (ps) { if ($exP.length) $exP.replaceWith(ps); else $p.find('.cr-toggle-group').after(ps); } else $exP.remove();
}

function openItemPopover(kind, key, el) {
    const ctx = SillyTavern.getContext(), s = getSettings();
    let title = '';
    if (kind === 'char') {
        const c = getFullCharObject(key); if (!c) return;
        title = readRawField(c, 'name') || key;
        if (isLazyStub(c)) prefetchCharIfStub(key).then(() => {
            if (uiState.popoverItem?.kind === kind && uiState.popoverItem?.key === key) {
                syncPopoverUi($('#cr_card_popover'), kind, key, getDisplayItem(kind, key), detectActiveCardMacros(ctx, s));
            }
        });
    } else {
        const p = parseLoreKey(key), raw = p ? loreBookCache.get(p.bookName)?.entries?.[p.uid] : null;
        if (!raw) return; title = getLoreEntryTitle(raw);
    }
    const e = getDisplayItem(kind, key), macroMap = detectActiveCardMacros(ctx, s);
    uiState.popoverItem = { kind, key };
    const hi = kind === 'lore' && Boolean(s.loreImages?.[key]);
    const lb = kind === 'lore'
        ? `<div class="cr-lore-img-bar"><input id="cr_pop_lore_file" type="file" accept="image/*" class="cr-hidden" /><button type="button" id="cr_pop_lore_img_btn" class="cr-pill-btn"><i class="fa-solid fa-image"></i> ${hi ? 'Change Image' : 'Attach Image'}</button><button type="button" id="cr_pop_lore_img_del" class="cr-pill-btn cr-danger-btn${hi ? '' : ' cr-hidden'}"><i class="fa-solid fa-xmark"></i> Remove Image</button></div><div class="cr-lore-readonly-note">Entry text is read-only — edit content in ST's Lorebooks panel.</div>`
        : '';
    const $p = $('#cr_card_popover');
    $p.html(`<div class="cr-popover-head"><div class="cr-name-wrap"><span class="cr-popover-title" title="${escapeHtml(key)}">${escapeHtml(title)}</span><span class="cr-tags-slot"></span><span class="cr-tok-chip"></span></div><button type="button" class="cr-icon-btn cr-close-btn" id="cr_popover_close">✕</button></div><div class="cr-toggle-group"><button type="button" class="cr-state-btn cr-btn-enabled" data-pop-action="enable">Enabled</button><button type="button" class="cr-state-btn cr-btn-disabled" data-pop-action="disable">Disabled</button><button type="button" class="cr-reset-override-btn${canResetItem(e) ? '' : ' cr-hidden'}" id="cr_pop_reset_ovr">↺ Reset</button><button type="button" class="cr-pill-btn" id="cr_pop_hide_btn" style="height:26px;padding:2px 8px;margin-left:auto;"></button></div>${buildControlsHtml(e.cfg, kind, key)}${lb}`).addClass('cr-open');
    applyTheme(); syncPopoverUi($p, kind, key, e, macroMap); autoSizeAllSelects($p);
    const r = el.getBoundingClientRect(), pr = $p[0].getBoundingClientRect();
    let l = r.right + 8;
    if (l + pr.width > window.innerWidth - 10) l = r.left - pr.width - 8;
    if (l < 10) l = Math.max(10, Math.min(window.innerWidth - pr.width - 10, r.left));
    $p.css({ left: `${l}px`, top: `${Math.max(10, Math.min(window.innerHeight - pr.height - 10, r.top))}px` });
}

// ---------- Rendering Tabs, Settings, Presets & Grid ----------

function renderTabsBar() {
    const s = getSettings();
    const pin = s.pinnedLorebooks.map(b => { const ico = getLorebookIcon(b); return `<button type="button" class="cr-tab${!uiState.showTheme && uiState.tab === `lore:${b}` ? ' cr-active' : ''}" data-tab="${escapeHtml(`lore:${b}`)}"><span>${ico ? `${escapeHtml(ico)} ` : ''}${escapeHtml(b)}</span><span class="cr-tab-unpin" data-unpin-lore="${escapeHtml(b)}" title="Remove tab">✕</span></button>`; }).join('');
    $('#cr_tabs').html(`<button type="button" class="cr-tab${!uiState.showTheme && uiState.tab === 'chat' ? ' cr-active' : ''}" data-tab="chat">This Chat</button><button type="button" class="cr-tab${!uiState.showTheme && uiState.tab === 'scenario' ? ' cr-active' : ''}" data-tab="scenario">This Scenario</button><button type="button" class="cr-tab${!uiState.showTheme && uiState.tab === 'presets' ? ' cr-active' : ''}" data-tab="presets">Presets</button>${pin}<button type="button" id="cr_add_lore_tab" class="cr-tab-add" title="Add Lorebook tab">+</button>`);
}

function renderPresetStrip() {
    const $st = $('#cr_preset_strip'), s = getSettings();
    if (uiState.tab !== 'chat' || !s.presets.length) { $st.addClass('cr-hidden').empty(); return; }
    const ck = getCurrentChatKey();
    $st.removeClass('cr-hidden').html(`<span class="cr-preset-strip-label">Presets:</span>${s.presets.map(p => `<button type="button" class="cr-preset-toggle-pill${isPresetLinked('chat', ck, p.id) ? ' cr-active' : ''}" style="--cr-item-color:${escapeHtml(getPresetColor(p))};" data-strip-preset="${escapeHtml(p.id)}" title="${isPresetLinked('chat', ck, p.id) ? 'Active in this Chat — click to unlink' : 'Link to this Chat'}">${escapeHtml(p.name)}</button>`).join('')}`);
}

function populatePresetCharFilter(s) {
    const $sel = $('#cr_preset_char_filter');
    if (!$sel.length) return;
    const prev = uiState.presetCharFilter, cmap = getCharByAvatarMap(), used = new Set();
    for (const p of s.presets) for (const [av, e] of Object.entries(p.entries || {})) if (e?.enabled) used.add(av);
    $sel.empty().append($('<option>').val('').text('All characters'));
    for (const i of [...used].map(av => ({ avatar: av, name: cmap.has(av) ? (readRawField(cmap.get(av), 'name') || av) : av })).sort((a, b) => a.name.localeCompare(b.name))) {
        $sel.append($('<option>').val(i.avatar).text(i.name));
    }
    if (prev && used.has(prev)) $sel.val(prev); else { uiState.presetCharFilter = ''; $sel.val(''); }
    $('#cr_preset_filter_clear').toggleClass('cr-hidden', !Boolean(uiState.presetSearch.trim() || uiState.presetCharFilter));
}

function renderPaginationBar(total, ps) {
    const $b = $('#cr_pagination');
    if (!Number.isFinite(ps) || total <= ps) { $b.addClass('cr-hidden').empty(); return { startIdx: 0, endIdx: total }; }
    const tp = Math.max(1, Math.ceil(total / ps));
    uiState.page = Math.min(tp, Math.max(1, uiState.page));
    const s = (uiState.page - 1) * ps, e = Math.min(total, s + ps);
    $b.removeClass('cr-hidden').html(`<button type="button" class="cr-pill-btn" data-page-nav="first" ${uiState.page <= 1 ? 'disabled' : ''}>«</button><button type="button" class="cr-pill-btn" data-page-nav="prev" ${uiState.page <= 1 ? 'disabled' : ''}>‹</button><span class="cr-page-info">${s + 1}–${e} of ${total} · Page ${uiState.page} / ${tp}</span><button type="button" class="cr-pill-btn" data-page-nav="next" ${uiState.page >= tp ? 'disabled' : ''}>›</button><button type="button" class="cr-pill-btn" data-page-nav="last" ${uiState.page >= tp ? 'disabled' : ''}>»</button>`);
    return { startIdx: s, endIdx: e };
}

function renderSavedCombosList() {
    const combos = getSettings().customCombos || [];
    $('#cr_combos_count').text(`${combos.length} / ${MAX_CUSTOM_COMBOS}`);
    $('#cr_combo_create_btn').prop('disabled', combos.length >= MAX_CUSTOM_COMBOS);
    $('#cr_saved_combos_list').html(!combos.length
        ? '<div style="font-size:0.82em;color:var(--cr-muted);padding:4px 0;">No saved combos yet. Create up to 10 to select from any card\'s Field menu.</div>'
        : combos.map(c => `<div class="cr-saved-combo-card" data-saved-combo-id="${escapeHtml(c.id)}"><div class="cr-saved-combo-head"><input type="text" class="cr-theme-text" data-saved-combo-name="${escapeHtml(c.id)}" value="${escapeHtml(c.name)}" placeholder="Combo name" /><button type="button" class="cr-pill-btn cr-danger-btn" data-saved-combo-del="${escapeHtml(c.id)}"><i class="fa-solid fa-trash"></i></button></div><div class="cr-combo-tray" style="margin-top:0;">${buildComboPillsHtml(c.fields, 'data-saved-combo-pill')}</div></div>`).join(''));
}

function refreshThemeFieldDropdowns() {
    const s = getSettings();
    const btns = [
        { value: 'description', label: 'Description' }, { value: 'personality', label: 'Personality' },
        { value: 'scenario', label: 'Scenario' }, { value: 'all', label: 'Full Profile' },
        ...(s.customCombos || []).map(c => ({ value: `combo:${c.id}`, label: c.name })),
        { value: 'custom_combo', label: 'Custom' },
    ];
    $('#cr_default_macro_field_group').html(btns.map(b => `<button type="button" class="cr-pill-btn${s.defaultField === b.value ? ' cr-active' : ''}" data-default-field="${escapeHtml(b.value)}">${escapeHtml(b.label)}</button>`).join(''));
    const $dp = $('#cr_dp_field');
    if ($dp.length) { $dp.html(buildFieldSelectHtml(s.defaultPlacement.field, false)); autoSizeSelect($dp[0]); }
}

function updatePresetDescOverflow() {
    $('#cr_body .cr-preset-desc-wrap').each(function () {
        const $wrap = $(this);
        const id = String($wrap.attr('data-preset-desc-id') || '');
        const $body = $wrap.find('.cr-preset-desc-body');
        const $btn = $wrap.find('.cr-preset-desc-more');
        const el = $body[0];
        if (!el || !$btn.length) return;
        if (expandedPresetDescs.has(id)) {
            $body.removeClass('is-clamped').addClass('is-expanded');
            $btn.removeClass('cr-hidden').text('Show less');
            return;
        }
        $body.removeClass('is-expanded').addClass('is-clamped');
        if (el.scrollHeight > el.clientHeight + 2) {
            $btn.removeClass('cr-hidden').text('Show more');
        } else {
            $body.removeClass('is-clamped');
            $btn.addClass('cr-hidden');
        }
    });
}

function renderThemeView($body) {
    const s = getSettings(), { saveSettingsDebounced } = SillyTavern.getContext(), dp = s.defaultPlacement, st = uiState.settingsTab || 'general';
    const mk = (arr, cur, attr) => arr.map(b => `<button type="button" class="cr-pill-btn${cur === b.value ? ' cr-active' : ''}" ${attr}="${escapeHtml(b.value)}">${escapeHtml(b.label)}</button>`).join('');
    const subTabs = `<div class="cr-settings-subtabs">${mk([{ value: 'general', label: 'General' }, { value: 'macros', label: 'Macros & Combos' }, { value: 'appearance', label: 'Appearance & Data' }], st, 'data-settings-tab')}</div>`;
    let sectionHtml = '';
    if (st === 'general') {
        const sz = Math.min(400, Math.max(60, Number.parseInt(s.galleryCardSize, 10) || 126));
        const posOpts = POSITION_OPTIONS.map(o => `<option value="${o.value}">${escapeHtml(o.label)}</option>`).join('');
        sectionHtml = `
            <div class="cr-theme-section"><div class="cr-theme-heading"><span><i class="fa-solid fa-sliders"></i>&nbsp; General &amp; Layout</span></div>
                <div class="cr-theme-row"><label>Default View Mode</label><div class="cr-btn-group" id="cr_default_view_group">${mk([{ value: 'remember', label: 'Remember last' }, { value: 'list', label: 'List' }, { value: 'gallery', label: 'Gallery' }], s.defaultViewMode, 'data-default-view')}</div></div>
                <div class="cr-theme-row"><label>Gallery Card Size (px)</label><div class="cr-slider-wrap"><input id="cr_card_size_slider" class="cr-slider" type="range" min="84" max="240" step="2" value="${Math.min(240, Math.max(84, sz))}" /><input id="cr_card_size_num" class="cr-slider-num" type="number" min="60" max="400" value="${sz}" /><button type="button" id="cr_card_size_reset" class="cr-theme-reset-btn">↺</button></div></div>
                <div class="cr-theme-row"><label>Image Quality (Thumbnails fall back to full PNG)</label><div class="cr-btn-group" id="cr_img_quality_group">${mk([{ value: 'thumbnail', label: 'Thumbnails' }, { value: 'full', label: 'Full PNG' }], s.imageQuality, 'data-img-quality')}</div></div>
                <div class="cr-theme-row"><label>Cards Per Page</label><div class="cr-btn-group" id="cr_page_size_group">${mk([{ value: '25', label: '25' }, { value: '50', label: '50' }, { value: '100', label: '100' }, { value: '200', label: '200' }, { value: 'all', label: 'All' }, { value: 'custom', label: 'Custom' }], s.pageSizeMode, 'data-page-size')}<input id="cr_page_size_custom" class="cr-page-size-custom${s.pageSizeMode === 'custom' ? '' : ' cr-hidden'}" type="number" min="1" max="9999" value="${escapeHtml(s.pageSizeCustom)}" /></div></div>
                <div class="cr-theme-row"><label>Panel Size</label><div class="cr-btn-group" id="cr_panel_size_group">${mk([{ value: 'default', label: 'Default' }, { value: 'expanded', label: 'Expanded' }], s.panelSize, 'data-panel-size')}</div></div>
                <div class="cr-theme-row"><label>Allow Dragging &amp; Resizing</label><div class="cr-btn-group" id="cr_drag_mode_group">${mk([{ value: 'enabled', label: 'Enabled' }, { value: 'desktop', label: 'Desktop only' }, { value: 'mobile', label: 'Mobile only' }, { value: 'disabled', label: 'Disabled' }], s.dragMode, 'data-drag-mode')}</div></div>
                ${buildCircleToggleHtml('cr_set_animations', 'animationsEnabled', Boolean(s.animationsEnabled), 'Enable animations &amp; multi-preset color pulse')}
                ${buildCircleToggleHtml('cr_set_outside_close', 'closeOnOutsideClick', Boolean(s.closeOnOutsideClick), 'Close menu when clicking outside')}
            </div>
            <div class="cr-theme-section"><div class="cr-theme-heading"><span><i class="fa-solid fa-location-dot"></i>&nbsp; Default Character Placement</span></div>
                <div class="cr-controls" style="background:rgba(0,0,0,0.22);"><div class="cr-ctrl"><label>Strategy</label><select id="cr_dp_strategy" class="cr-autosize"><option value="constant">🔵 Constant</option><option value="keyword">🟢 Keyword</option></select></div><div class="cr-ctrl"><label>Position</label><select id="cr_dp_position" class="cr-autosize">${posOpts}</select></div><div class="cr-ctrl" id="cr_dp_depth_wrap"><label>Depth</label><input id="cr_dp_depth" type="number" min="0" max="1000" value="${escapeHtml(dp.depth)}" /></div><div class="cr-ctrl"><label>Order</label><input id="cr_dp_order" class="cr-num-wide" type="number" min="0" value="${escapeHtml(dp.order)}" /></div><div class="cr-ctrl"><label>Trigger %</label><input id="cr_dp_trigger" type="number" min="0" max="100" value="${escapeHtml(dp.trigger)}" /></div><div class="cr-ctrl"><label>Field</label><select id="cr_dp_field" class="cr-autosize"></select></div><div id="cr_dp_combo_tray" class="cr-combo-tray${dp.field === 'custom_combo' ? '' : ' cr-hidden'}"><span class="cr-combo-tray-label">Default Combo:</span>${buildComboPillsHtml(dp.customCombo, 'data-dp-combo-field')}</div></div>
            </div>`;
    } else if (st === 'macros') {
        sectionHtml = `
            <div class="cr-theme-section"><div class="cr-theme-heading"><span><i class="fa-solid fa-code"></i>&nbsp; Macro Defaults</span></div>
                <div class="cr-theme-row"><label>Default field for <code>{{card::Name}}</code> macro</label><div class="cr-btn-group" id="cr_default_macro_field_group"></div><div id="cr_macro_combo_tray" class="cr-combo-tray${s.defaultField === 'custom_combo' ? '' : ' cr-hidden'}"><span class="cr-combo-tray-label">Macro Combo:</span>${buildComboPillsHtml(s.defaultMacroCombo, 'data-macro-combo-field')}</div></div>
                ${buildCircleToggleHtml('cr_set_rep_char', 'replaceCharMacro', Boolean(s.replaceCharMacro), 'Replace <code>{{char}}</code> inside pulled text with that character\'s name')}
                ${buildCircleToggleHtml('cr_set_rep_user', 'replaceUserMacro', Boolean(s.replaceUserMacro), 'Replace <code>{{user}}</code> inside pulled text with your persona name')}
            </div>
            <div class="cr-theme-section"><div class="cr-theme-heading"><span><i class="fa-solid fa-layer-group"></i>&nbsp; Saved Custom Combos (<span id="cr_combos_count"></span>)</span><button type="button" id="cr_combo_create_btn" class="cr-accent-btn">+ New Combo</button></div><div id="cr_saved_combos_list" style="display:flex;flex-direction:column;gap:8px;"></div></div>`;
    } else {
        const cRow = (f, sw = true) => {
            const v = s.theme[f.key] ?? DEFAULT_THEME[f.key];
            return `<div class="cr-theme-row"><label>${escapeHtml(f.label)}</label><div class="cr-theme-input-wrap">${sw ? `<input type="color" class="cr-color-swatch" data-theme-swatch="${f.key}" value="${escapeHtml(cssColorToHex(v))}" />` : ''}<input type="text" class="cr-theme-text" data-theme-key="${f.key}" value="${escapeHtml(v)}" /><button type="button" class="cr-theme-reset-btn" data-theme-reset="${f.key}">↺</button></div></div>`;
        };
        sectionHtml = `
            <div class="cr-theme-section"><div class="cr-theme-heading"><span><i class="fa-solid fa-swatchbook"></i>&nbsp; Source &amp; Title Colors</span><button type="button" id="cr_source_colors_reset" class="cr-pill-btn">Reset Colors</button></div>
                ${buildCircleToggleHtml('cr_set_solid_noblur', 'solidNoBlur', Boolean(s.solidNoBlur), 'Solid Dark Mode (no blur)')}
                ${SOURCE_COLOR_FIELDS.map(f => cRow(f, true)).join('')}
            </div>
            <div class="cr-theme-section"><div class="cr-theme-heading"><span><i class="fa-solid fa-palette"></i>&nbsp; Interface Theme</span><button type="button" id="cr_theme_reset_all" class="cr-pill-btn">Reset Theme</button></div>${THEME_FIELDS.map(f => cRow(f, f.isColor)).join('')}</div>
            <div class="cr-theme-section"><div class="cr-theme-heading"><span><i class="fa-solid fa-file-export"></i>&nbsp; Backup (Presets &amp; Custom Combos)</span></div><div class="cr-danger-grid"><button type="button" id="cr_export_btn" class="cr-pill-btn"><i class="fa-solid fa-download"></i> Export JSON</button><input id="cr_import_file" type="file" accept=".json,application/json" class="cr-hidden" /><button type="button" id="cr_import_btn" class="cr-pill-btn"><i class="fa-solid fa-upload"></i> Import JSON</button></div></div>
            <div class="cr-theme-section"><div class="cr-theme-heading"><span><i class="fa-solid fa-triangle-exclamation"></i>&nbsp; Reset &amp; Data Management</span></div><div class="cr-danger-grid"><button type="button" id="cr_cleanup_orphans_btn" class="cr-pill-btn">Clean Up Orphaned Data</button><button type="button" id="cr_reset_settings_btn" class="cr-pill-btn">Reset Settings to Default</button><button type="button" id="cr_clear_chats_btn" class="cr-danger-outline-btn">Clear Per-Chat</button><button type="button" id="cr_clear_scenarios_btn" class="cr-danger-outline-btn">Clear Per-Scenario</button><button type="button" id="cr_clear_presets_btn" class="cr-danger-outline-btn">Clear All Presets</button></div><div style="font-size:0.74em;color:var(--cr-muted);">Config is stored in <code>extension_settings.character_recaller</code> inside ST's <code>settings.json</code>. Uploaded images live in <code>/user/files/</code>.</div></div>`;
    }
    $body.html(`${subTabs}${sectionHtml}`);
    $body.find('[data-settings-tab]').on('click', function () { uiState.settingsTab = String($(this).attr('data-settings-tab')); renderThemeView($body); });
    $body.find('[data-setting-toggle]').on('click', function () {
        const k = String($(this).attr('data-setting-toggle')), nx = !s[k];
        s[k] = nx; $(this).toggleClass('is-checked', nx).attr('aria-checked', String(nx));
        tokenCache.clear(); applyTheme(); saveSettingsDebounced();
    });
    if (st === 'general') {
        $('#cr_default_view_group').on('click', '[data-default-view]', function () { s.defaultViewMode = String($(this).attr('data-default-view')); $('#cr_default_view_group [data-default-view]').removeClass('cr-active'); $(this).addClass('cr-active'); saveSettingsDebounced(); });
        const aSz = v => { const c = Math.min(400, Math.max(60, Number.parseInt(v, 10) || 126)); s.galleryCardSize = c; $('#cr_card_size_slider').val(Math.min(240, Math.max(84, c))); $('#cr_card_size_num').val(c); applyTheme(); saveSettingsDebounced(); };
        $('#cr_card_size_slider').on('input', function () { aSz($(this).val()); });
        $('#cr_card_size_num').on('change input', function () { const n = Number.parseInt($(this).val(), 10); if (Number.isFinite(n) && n >= 60) aSz(n); });
        $('#cr_card_size_reset').on('click', () => aSz(126));
        $('#cr_img_quality_group').on('click', '[data-img-quality]', function () { s.imageQuality = String($(this).attr('data-img-quality')); $('#cr_img_quality_group [data-img-quality]').removeClass('cr-active'); $(this).addClass('cr-active'); saveSettingsDebounced(); });
        $('#cr_page_size_group').on('click', '[data-page-size]', function () { const m = String($(this).attr('data-page-size')); s.pageSizeMode = m; uiState.page = 1; $('#cr_page_size_group [data-page-size]').removeClass('cr-active'); $(this).addClass('cr-active'); $('#cr_page_size_custom').toggleClass('cr-hidden', m !== 'custom'); saveSettingsDebounced(); });
        $('#cr_page_size_custom').on('change input', function () { const n = Number.parseInt($(this).val(), 10); if (Number.isFinite(n) && n >= 1) { s.pageSizeCustom = Math.min(9999, n); uiState.page = 1; saveSettingsDebounced(); } });
        $('#cr_panel_size_group').on('click', '[data-panel-size]', function () { s.panelSize = String($(this).attr('data-panel-size')); $('#cr_panel_size_group [data-panel-size]').removeClass('cr-active'); $(this).addClass('cr-active'); applyPanelLayout({ recenter: true }); saveSettingsDebounced(); });
        $('#cr_drag_mode_group').on('click', '[data-drag-mode]', function () { s.dragMode = String($(this).attr('data-drag-mode')); $('#cr_drag_mode_group [data-drag-mode]').removeClass('cr-active'); $(this).addClass('cr-active'); applyPanelLayout({ recenter: true }); saveSettingsDebounced(); });
        refreshThemeFieldDropdowns();
        $('#cr_dp_strategy').val(dp.strategy).on('change', function () { dp.strategy = String($(this).val()); autoSizeSelect(this); saveSettingsDebounced(); });
        $('#cr_dp_position').val(dp.position).on('change', function () { dp.position = String($(this).val()); $('#cr_dp_depth_wrap').toggleClass('cr-hidden', !dp.position.startsWith('at_depth_')); autoSizeSelect(this); saveSettingsDebounced(); });
        $('#cr_dp_depth_wrap').toggleClass('cr-hidden', !String(dp.position).startsWith('at_depth_'));
        $('#cr_dp_depth').on('change input', function () { const n = Number.parseInt($(this).val(), 10); dp.depth = Number.isFinite(n) ? Math.max(0, n) : 4; saveSettingsDebounced(); });
        $('#cr_dp_order').on('change input', function () { const n = Number.parseInt($(this).val(), 10); dp.order = Number.isFinite(n) ? Math.max(0, n) : 100; saveSettingsDebounced(); });
        $('#cr_dp_trigger').on('change input', function () { const n = Number.parseInt($(this).val(), 10); dp.trigger = Number.isFinite(n) ? Math.min(100, Math.max(0, n)) : 100; saveSettingsDebounced(); });
        $('#cr_dp_field').on('change', function () { dp.field = String($(this).val()); tokenCache.clear(); $('#cr_dp_combo_tray').toggleClass('cr-hidden', dp.field !== 'custom_combo'); autoSizeSelect(this); saveSettingsDebounced(); });
        $('#cr_dp_combo_tray').on('click', '[data-dp-combo-field]', function () { const f = String($(this).attr('data-dp-combo-field')), set = new Set(dp.customCombo || DEFAULT_COMBO); if (set.has(f)) set.delete(f); else set.add(f); dp.customCombo = normalizeComboArray([...set]); tokenCache.clear(); $(this).toggleClass('cr-active', set.has(f)); saveSettingsDebounced(); });
        autoSizeAllSelects($body);
    } else if (st === 'macros') {
        renderSavedCombosList(); refreshThemeFieldDropdowns();
        $('#cr_default_macro_field_group').on('click', '[data-default-field]', function () { s.defaultField = String($(this).attr('data-default-field')); $('#cr_default_macro_field_group [data-default-field]').removeClass('cr-active'); $(this).addClass('cr-active'); $('#cr_macro_combo_tray').toggleClass('cr-hidden', s.defaultField !== 'custom_combo'); saveSettingsDebounced(); });
        $('#cr_macro_combo_tray').on('click', '[data-macro-combo-field]', function () { const f = String($(this).attr('data-macro-combo-field')), set = new Set(s.defaultMacroCombo || DEFAULT_COMBO); if (set.has(f)) set.delete(f); else set.add(f); s.defaultMacroCombo = normalizeComboArray([...set]); tokenCache.clear(); $(this).toggleClass('cr-active', set.has(f)); saveSettingsDebounced(); });
        $('#cr_combo_create_btn').on('click', () => { if (s.customCombos.length >= MAX_CUSTOM_COMBOS) return; s.customCombos.push({ id: `combo_${Date.now()}`, name: getUniqueName('Custom Combo', s.customCombos.map(c => c.name), 'Custom Combo'), fields: [...DEFAULT_COMBO] }); saveSettingsDebounced(); renderSavedCombosList(); refreshThemeFieldDropdowns(); });
        $('#cr_saved_combos_list').on('change', '[data-saved-combo-name]', function () { const id = String($(this).attr('data-saved-combo-name')), c = s.customCombos.find(x => x.id === id); if (!c) return; c.name = getUniqueName($(this).val(), s.customCombos.filter(x => x.id !== id).map(x => x.name), 'Custom Combo'); $(this).val(c.name); saveSettingsDebounced(); refreshThemeFieldDropdowns(); });
        $('#cr_saved_combos_list').on('click', '[data-saved-combo-del]', function () { const id = String($(this).attr('data-saved-combo-del')); s.customCombos = s.customCombos.filter(x => x.id !== id); if (s.defaultField === `combo:${id}`) s.defaultField = 'description'; if (dp.field === `combo:${id}`) dp.field = 'description'; tokenCache.clear(); saveSettingsDebounced(); renderSavedCombosList(); refreshThemeFieldDropdowns(); });
        $('#cr_saved_combos_list').on('click', '[data-saved-combo-pill]', function () { const id = String($(this).closest('.cr-saved-combo-card').attr('data-saved-combo-id')), c = s.customCombos.find(x => x.id === id); if (!c) return; const f = String($(this).attr('data-saved-combo-pill')), set = new Set(c.fields || []); if (set.has(f)) set.delete(f); else set.add(f); c.fields = normalizeComboArray([...set]); tokenCache.clear(); $(this).toggleClass('cr-active', set.has(f)); saveSettingsDebounced(); });
    } else {
        $('#cr_source_colors_reset').on('click', () => { for (const f of SOURCE_COLOR_FIELDS) s.theme[f.key] = DEFAULT_THEME[f.key]; applyTheme(); saveSettingsDebounced(); renderThemeView($body); });
        $('#cr_theme_reset_all').on('click', () => { s.theme = { ...DEFAULT_THEME }; s.solidNoBlur = false; applyTheme(); saveSettingsDebounced(); renderThemeView($body); });
        $('#cr_export_btn').on('click', () => { const u = URL.createObjectURL(new Blob([JSON.stringify({ app: 'character_recaller', version: '3.2.0', presets: s.presets, customCombos: s.customCombos }, null, 2)], { type: 'application/json' })), a = document.createElement('a'); a.href = u; a.download = 'character-recaller-backup.json'; a.click(); URL.revokeObjectURL(u); });
        $('#cr_import_btn').on('click', () => $('#cr_import_file').trigger('click'));
        $('#cr_import_file').on('change', async function () {
            const f = this.files?.[0]; if (!f) return;
            try {
                const j = JSON.parse(await f.text()); let ap = 0, ac = 0;
                if (Array.isArray(j.presets)) for (const p of j.presets) if (p && typeof p === 'object') { s.presets.push({ id: `preset_${Date.now()}_${Math.floor(Math.random() * 1e4)}`, name: getUniqueName(p.name, s.presets.map(x => x.name), 'Imported Preset'), color: p.color || pickRandomPresetColor(), titleColor: p.titleColor || '', chatBtnColor: p.chatBtnColor || '', scenBtnColor: p.scenBtnColor || '', showcaseImageMode: p.showcaseImageMode || 'banner', compactImageMode: p.compactImageMode || 'background', description: String(p.description || ''), customImage: String(p.customImage || ''), entries: (p.entries && typeof p.entries === 'object') ? p.entries : {} }); ap++; }
                if (Array.isArray(j.customCombos)) for (const c of j.customCombos) if (c && s.customCombos.length < MAX_CUSTOM_COMBOS) { s.customCombos.push({ id: `combo_${Date.now()}_${Math.floor(Math.random() * 1e4)}`, name: getUniqueName(c.name, s.customCombos.map(x => x.name), 'Custom Combo'), fields: normalizeComboArray(c.fields) }); ac++; }
                saveSettingsDebounced(); updateLauncherBadge(); toastr?.success?.(`Imported ${ap} preset(s) and ${ac} combo(s).`, 'Character Recaller');
            } catch { toastr?.error?.('Invalid backup JSON file.', 'Character Recaller'); }
            $(this).val('');
        });
        $('#cr_cleanup_orphans_btn').on('click', async () => { if (s.pinnedLorebooks.length) await ensureLorebooksCached(s.pinnedLorebooks); const n = cleanupOrphanData(); toastr?.info?.(n > 0 ? `Cleaned up ${n} orphaned record(s).` : 'No orphaned data found!', 'Character Recaller'); updateLauncherBadge(); });
        $('#cr_reset_settings_btn').on('click', () => doubleConfirmDialog({ title: 'Reset Settings to Default', firstMessage: 'Reset theme, colors, layout, readability, and placement defaults?', secondMessage: 'Final confirmation?', confirmLabel: 'Reset Settings', onConfirmed: () => { Object.assign(s, { defaultField: 'description', defaultMacroCombo: [...DEFAULT_COMBO], replaceCharMacro: true, replaceUserMacro: true, defaultViewMode: 'remember', lastViewMode: 'list', imageQuality: 'thumbnail', galleryCardSize: 126, animationsEnabled: true, solidNoBlur: false, presetDensity: 'showcase', pageSizeMode: '25', pageSizeCustom: 25, panelSize: 'default', dragMode: 'disabled', closeOnOutsideClick: false, defaultPlacement: { ...DEFAULT_PLACEMENT, customCombo: [...DEFAULT_COMBO] }, theme: { ...DEFAULT_THEME }, floatingButtonPos: null }); uiState.page = 1; applyTheme(); applyPanelLayout({ recenter: true }); applyFloatingButtonVisibility(); saveSettingsDebounced(); renderThemeView($body); } }));
        $('#cr_clear_chats_btn').on('click', () => doubleConfirmDialog({ title: 'Clear All Per-Chat', firstMessage: 'Delete all per-chat character & lore overrides and preset links?', secondMessage: 'Final confirmation?', confirmLabel: 'Delete All', onConfirmed: () => { s.chats = {}; s.chatLore = {}; s.chatPresets = {}; saveSettingsDebounced(); updateLauncherBadge(); } }));
        $('#cr_clear_scenarios_btn').on('click', () => doubleConfirmDialog({ title: 'Clear All Per-Scenario', firstMessage: 'Delete all per-scenario baselines and preset links?', secondMessage: 'Final confirmation?', confirmLabel: 'Delete All', onConfirmed: () => { s.scenarios = {}; s.scenarioLore = {}; s.scenarioPresets = {}; saveSettingsDebounced(); updateLauncherBadge(); } }));
        $('#cr_clear_presets_btn').on('click', () => doubleConfirmDialog({ title: 'Clear All Presets', firstMessage: `Delete all ${s.presets.length} preset(s)?`, secondMessage: 'Final confirmation?', confirmLabel: 'Delete All', onConfirmed: () => { for (const p of s.presets) deleteUploadedFileIfOwned(p.customImage); s.presets = []; s.chatPresets = {}; s.scenarioPresets = {}; uiState.editingPresetId = null; saveSettingsDebounced(); updateLauncherBadge(); } }));
    }
}

function buildPresetAvatarGridHtml(ctx, cmap, avs, hasDesc, isCompact) {
    if (!avs.length) return '<div class="cr-preset-empty-avatars">No cards added yet</div>';
    let cols = 4, maxShow = 4, gridCls = 'is-single-row';
    if (isCompact) { gridCls = 'is-compact-row'; cols = Math.min(4, avs.length); maxShow = 4; }
    else if (hasDesc) { gridCls = 'is-single-row'; cols = Math.min(4, avs.length); maxShow = 4; }
    else {
        gridCls = 'is-full-grid';
        if (avs.length === 1) { cols = 1; maxShow = 1; }
        else if (avs.length === 2) { cols = 2; maxShow = 2; }
        else if (avs.length === 3) { cols = 3; maxShow = 3; }
        else if (avs.length === 4) { cols = 2; maxShow = 4; }
        else if (avs.length <= 6) { cols = 3; maxShow = 6; }
        else { cols = 4; maxShow = 8; }
    }
    const overflow = avs.length > maxShow, shownCount = overflow ? maxShow - 1 : avs.length;
    const thumbs = avs.slice(0, shownCount).map(av => cmap.has(av) ? buildAvatarImgHtml(ctx, av, readRawField(cmap.get(av), 'name'), 'cr-preset-grid-thumb') : '').join('');
    const moreTile = overflow ? `<div class="cr-preset-overflow-tile">+${avs.length - shownCount}</div>` : '';
    return `<div class="cr-preset-avatar-grid cols-${cols} ${gridCls}">${thumbs}${moreTile}</div>`;
}

function renderPresetsOverview($body, ctx, s) {
    const cmap = getCharByAvatarMap(), allP = s.presets, ck = getCurrentChatKey(), sa = getCurrentScenarioAvatar(), isCompact = s.presetDensity === 'compact';
    populatePresetCharFilter(s);
    if (!allP.length) {
        $body.html(`<div class="cr-empty"><i class="fa-solid fa-layer-group" style="font-size:2em;opacity:0.5;"></i><div class="cr-empty-title">No Presets Created</div><div class="cr-empty-sub">Group character cards into reusable showcase sets to link live into any chat or scenario.</div><button type="button" class="cr-accent-btn" id="cr_preset_create_btn">+ New Preset</button></div>`);
        renderFooterClearActions();
        return;
    }
    const q = uiState.presetSearch.trim().toLowerCase(), cf = uiState.presetCharFilter;
    const flt = allP.filter(p => (!q || String(p.name ?? '').toLowerCase().includes(q) || String(p.description ?? '').toLowerCase().includes(q)) && (!cf || p.entries?.[cf]?.enabled));
    const head = `<div class="cr-presets-header"><span style="font-size:0.85em;color:var(--cr-muted);">${flt.length === allP.length ? `${allP.length} preset${allP.length === 1 ? '' : 's'}` : `${flt.length} of ${allP.length} presets`}</span><div style="display:flex;gap:6px;align-items:center;"><div class="cr-btn-group"><button type="button" class="cr-pill-btn${isCompact ? ' cr-active' : ''}" data-preset-density="compact">Compact</button><button type="button" class="cr-pill-btn${!isCompact ? ' cr-active' : ''}" data-preset-density="showcase">Showcase</button></div><button type="button" class="cr-accent-btn" id="cr_preset_create_btn">+ New Preset</button></div></div>`;
    if (!flt.length) { $body.html(`${head}<div class="cr-empty"><div class="cr-empty-sub">No presets match your search or filter.</div></div>`); renderFooterClearActions(); return; }

    const cards = flt.map(p => {
        const avs = Object.entries(p.entries || {}).filter(([, c]) => c?.enabled).map(([a]) => a);
        const cl = isPresetLinked('chat', ck, p.id), sl = isPresetLinked('scenario', sa, p.id);
        const pc = getPresetColor(p), ci = String(p.customImage ?? '').trim(), dr = String(p.description ?? '').trim();
        const imgMode = ci ? (isCompact ? (p.compactImageMode || 'background') : (p.showcaseImageMode || 'banner')) : 'none';
        const styleParts = [`--cr-item-color:${pc}`];
        if (p.titleColor) styleParts.push(`--cr-preset-title-color:${p.titleColor}`);
        if (p.chatBtnColor) styleParts.push(`--cr-chat-btn-color:${p.chatBtnColor}`);
        if (p.scenBtnColor) styleParts.push(`--cr-scen-btn-color:${p.scenBtnColor}`);
        const cntPill = `<span class="cr-preset-count">${avs.length} card${avs.length === 1 ? '' : 's'}</span>`;
        const bgEl = imgMode === 'background' ? `<div class="cr-preset-bg"><img src="${escapeHtml(ci)}" alt="" loading="lazy" decoding="async" onerror="this.parentElement.remove();" /></div>` : '';
        const banner = imgMode === 'banner' ? `<div class="cr-preset-card-banner"><img src="${escapeHtml(ci)}" alt="${escapeHtml(p.name)}" loading="lazy" decoding="async" onerror="this.parentElement.style.display='none';" /><div class="cr-preset-banner-overlay"><span class="cr-preset-name">${escapeHtml(p.name)}</span>${cntPill}</div></div>` : '';
        const topRow = !banner ? `<div class="cr-preset-card-top"><span class="cr-preset-name">${escapeHtml(p.name)}</span>${cntPill}</div>` : '';
        const hasDesc = !isCompact && Boolean(dr);
        const gridHtml = buildPresetAvatarGridHtml(ctx, cmap, avs, hasDesc, isCompact);
        const isExp = expandedPresetDescs.has(p.id);
        const desc = hasDesc ? `<div class="cr-preset-desc-wrap" data-preset-desc-id="${escapeHtml(p.id)}"><div class="cr-preset-desc-body cr-md${isExp ? ' is-expanded' : ' is-clamped'}">${renderSafeMarkdown(dr)}</div><button type="button" class="cr-preset-desc-more${isExp ? '' : ' cr-hidden'}" data-preset-desc-toggle="${escapeHtml(p.id)}">${isExp ? 'Show less' : 'Show more'}</button></div>` : '';
        return `<div class="cr-preset-card${(cl || sl) ? ' is-linked' : ''}${imgMode === 'background' ? ' has-bg-image' : ''}" style="${escapeHtml(styleParts.join(';'))};" data-preset-id="${escapeHtml(p.id)}">${bgEl}${banner}<div class="cr-preset-inner">${topRow}${gridHtml}${desc}<div class="cr-preset-footer"><div class="cr-preset-row-manage"><button type="button" class="cr-pill-btn cr-preset-card-sel-btn" data-preset-action="edit">Cards</button><button type="button" class="cr-pill-btn" data-preset-action="details" title="Edit preset details"><i class="fa-solid fa-pen"></i></button><button type="button" class="cr-pill-btn cr-danger-btn" data-preset-action="delete" title="Delete preset"><i class="fa-solid fa-trash"></i></button></div><div class="cr-preset-row-activate"><span class="cr-preset-activate-label">Activate:</span><button type="button" class="cr-pill-btn cr-act-chat${cl ? ' cr-active' : ''}" data-preset-action="toggle-chat" title="${cl ? 'Active in this Chat — click to unlink' : 'Link to this Chat'}" ${ck ? '' : 'disabled'}>Chat</button><button type="button" class="cr-pill-btn cr-act-scen${sl ? ' cr-active' : ''}" data-preset-action="toggle-scenario" title="${sl ? 'Active on this Scenario — click to unlink' : 'Link to this Scenario'}" ${sa ? '' : 'disabled'}>Scenario</button></div></div></div></div>`;
    }).join('');
    $body.html(`${head}<div class="cr-preset-grid">${cards}</div>`);
    renderFooterClearActions();
    requestAnimationFrame(() => updatePresetDescOverflow());
}

function renderRecallerPanel() {
    const $panel = $('#cr_floating_panel');
    if (!$panel.length) return;
    closeCardPopover(); renderTabsBar();
    const ctx = SillyTavern.getContext(), s = getSettings(), chars = Array.isArray(ctx.characters) ? ctx.characters : [];
    const activeAv = getCurrentScenarioAvatar() || '', activeChar = getCharByAvatarMap().get(activeAv) || null;
    const chatLabel = ctx.getCurrentChatId?.() || 'No active chat', ck = getCurrentChatKey();
    const scenLabel = activeChar ? readRawField(activeChar, 'name') : 'No active scenario card';

    $('#cr_theme_toggle_btn').toggleClass('cr-active', uiState.showTheme);
    $('#cr_lazy_banner').toggleClass('cr-hidden', uiState.showTheme || !hasUnloadedLazyStubs());
    const $body = $('#cr_body').empty();
    $('#cr_preset_toolbar, #cr_lore_scope_bar, #cr_preset_strip, #cr_preset_edit_bar').addClass('cr-hidden');

    if (uiState.showTheme) {
        $('#cr_context_bar, #cr_toolbar').addClass('cr-hidden');
        $('#cr_pagination').addClass('cr-hidden').empty();
        renderFooterClearActions();
        renderThemeView($body);
        return;
    }
    $('#cr_context_bar').removeClass('cr-hidden');
    const loreBook = getTabLoreBookName();

    if (uiState.tab === 'chat') { $('#cr_context_label').text('Current Chat:'); $('#cr_context_value').text(chatLabel); renderPresetStrip(); }
    else if (uiState.tab === 'scenario') { $('#cr_context_label').text('Current Scenario:'); $('#cr_context_value').text(scenLabel); }
    else if (uiState.tab === 'presets') {
        const ep = uiState.editingPresetId ? s.presets.find(p => p.id === uiState.editingPresetId) : null;
        if (!ep) {
            uiState.editingPresetId = null;
            $('#cr_context_label').text('Presets:'); $('#cr_context_value').text('Reusable cast groups');
            $('#cr_token_budget').addClass('cr-hidden');
            $('#cr_phase_note').text('Link live to Chat or Scenario').removeClass('is-live');
            $('#cr_toolbar').addClass('cr-hidden'); $('#cr_pagination').addClass('cr-hidden').empty();
            $('#cr_preset_toolbar').toggleClass('cr-hidden', !s.presets.length);
            renderPresetsOverview($body, ctx, s);
            return;
        }
        $('#cr_context_label').text('Cards:'); $('#cr_context_value').text(ep.name);
        $('#cr_preset_edit_bar').css('--cr-item-color', getPresetColor(ep)).removeClass('cr-hidden');
        $('#cr_preset_edit_name').text(ep.name);
    } else if (loreBook) {
        const ico = getLorebookIcon(loreBook);
        $('#cr_context_label').text('Lorebook:'); $('#cr_context_value').text(ico ? `${ico} ${loreBook}` : loreBook);
        $('#cr_lore_icon_btn').text(ico || 'None');
        $('#cr_lore_scope_bar').removeClass('cr-hidden').find('[data-lore-scope]').removeClass('cr-active');
        $(`#cr_lore_scope_bar [data-lore-scope="${uiState.loreScope}"]`).addClass('cr-active');
    }

    $('#cr_toolbar').removeClass('cr-hidden');
    $panel.find('.cr-filter-btn').removeClass('cr-active');
    $panel.find(`.cr-filter-btn[data-filter="${uiState.filter}"]`).addClass('cr-active');
    $panel.find('.cr-view-btn').removeClass('cr-active');
    $panel.find(`.cr-view-btn[data-view="${uiState.viewMode}"]`).addClass('cr-active');
    $('#cr_search').attr('placeholder', loreBook ? 'Search lorebook entries...' : 'Search characters...');

    const ql = uiState.search.trim().toLowerCase();
    let rawItems = [];
    if (loreBook) {
        if (!loreBookCache.has(loreBook)) {
            $('#cr_count').text('Loading...'); $('#cr_token_budget').addClass('cr-hidden');
            $('#cr_pagination').addClass('cr-hidden').empty(); renderFooterClearActions();
            $body.html('<div class="cr-empty"><div class="cr-empty-sub">Loading lorebook entries...</div></div>');
            fetchLorebook(loreBook).then(() => { if (uiState.tab === `lore:${loreBook}`) renderRecallerPanel(); });
            return;
        }
        const bd = loreBookCache.get(loreBook);
        if (bd === null) {
            $('#cr_count').text('0 / 0'); $('#cr_token_budget').addClass('cr-hidden');
            $('#cr_pagination').addClass('cr-hidden').empty(); renderFooterClearActions();
            $body.html(`<div class="cr-empty"><div class="cr-empty-title">Lorebook Not Found</div><div class="cr-empty-sub">"${escapeHtml(loreBook)}" may have been renamed or deleted in ST.</div><button type="button" class="cr-danger-outline-btn" id="cr_remove_missing_lore">Remove Tab &amp; Clear Data</button></div>`);
            return;
        }
        const all = Object.values(bd.entries || {}).filter(Boolean);
        rawItems = all.map(raw => { const k = makeLoreKey(loreBook, raw.uid); return { kind: 'lore', key: k, name: getLoreEntryTitle(raw), bookName: loreBook, rawEntry: raw, entry: getDisplayItem('lore', k) }; });
    } else {
        rawItems = chars.filter(c => c && c.avatar).map(c => ({ kind: 'char', key: c.avatar, name: readRawField(c, 'name') || c.avatar, entry: getDisplayItem('char', c.avatar) }));
        if (uiState.tab === 'chat' || uiState.tab === 'scenario') {
            for (const b of s.pinnedLorebooks) {
                const bd = loreBookCache.get(b); if (!bd?.entries) continue;
                for (const raw of Object.values(bd.entries)) {
                    if (!raw) continue;
                    const k = makeLoreKey(b, raw.uid), e = getDisplayItem('lore', k);
                    if (!e.cfg.enabled && e.source !== 'override') continue;
                    rawItems.push({ kind: 'lore', key: k, name: getLoreEntryTitle(raw), bookName: b, rawEntry: raw, entry: e });
                }
            }
        }
    }

    renderTokenBudget(rawItems);
    $('#cr_phase_note').text(uiState.tab === 'chat' ? (s.enabled ? (ck ? 'Final Active Mix' : 'Open a Chat') : 'Disabled') : uiState.tab === 'scenario' ? 'Global Baseline' : loreBook ? 'Lorebook Quick Access | Read Only' : 'Live Sync').toggleClass('is-live', Boolean(s.enabled));

    const visibleItems = rawItems.filter(it => !isItemHidden(it.kind, it.key));
    const hiddenItems = rawItems.filter(it => isItemHidden(it.kind, it.key));
    $('#cr_hidden_filter_btn').text(hiddenItems.length ? `Hidden (${hiddenItems.length})` : 'Hidden');

    const isChatCtx = getTargetScopeForEdits() === 'chat';
    const presetOrderMap = getActivePresetOrderMap(s, ck, activeAv);
    const macroMap = loreBook ? null : detectActiveCardMacros(ctx, s);

    const pool = uiState.filter === 'hidden' ? hiddenItems : visibleItems;
    const full = pool.filter(it => {
        if (ql && !it.name.toLowerCase().includes(ql) && !it.key.toLowerCase().includes(ql)) return false;
        if (uiState.filter === 'enabled') return it.entry.cfg.enabled;
        if (uiState.filter === 'disabled') return !it.entry.cfg.enabled;
        return true;
    }).sort((a, b) => compareItems(a, b, isChatCtx, presetOrderMap));

    const visEn = visibleItems.filter(it => it.entry.cfg.enabled).length;
    $('#cr_count').text(uiState.filter === 'hidden' ? `${hiddenItems.length} hidden` : `${visEn} / ${visibleItems.length}`);
    renderFooterClearActions();

    const hiddenBannerHtml = (uiState.filter === 'hidden' && hiddenItems.length > 0)
        ? `<div class="cr-hidden-banner"><span>Hidden items are excluded from All / Enabled / Disabled (prompt injection is unaffected if already enabled).</span><button type="button" id="cr_unhide_all_btn" class="cr-pill-btn" style="height:24px;padding:2px 9px;">Unhide All</button></div>`
        : '';

    if (!full.length) {
        $('#cr_pagination').addClass('cr-hidden').empty();
        $body.html(`${hiddenBannerHtml}<div class="cr-empty"><div class="cr-empty-sub">${uiState.filter === 'hidden' ? 'No hidden items.' : 'No items match this filter.'}</div></div>`);
        return;
    }

    const { startIdx, endIdx } = renderPaginationBar(full.length, getEffectivePageSize()), list = full.slice(startIdx, endIdx);

    if (uiState.viewMode === 'gallery') {
        const allTextLore = Boolean(loreBook) && list.every(it => !s.loreImages?.[it.key]);
        $body.html(`${hiddenBannerHtml}<div class="cr-gallery-grid${allTextLore ? ' is-lore-text-grid' : ''}">${list.map(({ kind, key, name, rawEntry, entry }) => {
            const cfg = entry.cfg, st = cfg.enabled ? 'is-enabled' : 'is-disabled', sc = getSourceClass(entry.source);
            const isMulti = entry.source !== 'override' && Boolean(entry.pulseClass);
            const clsExtra = isMulti ? ` is-multi-preset ${entry.pulseClass}` : '';
            const sa = (!isMulti && entry.source === 'preset' && entry.sourceColor) ? ` style="--cr-item-color:${escapeHtml(entry.sourceColor)};"` : '';
            let srcC = '';
            if (isChatCtx) {
                const cnt = entry.activeSources?.length || 0;
                if (entry.source === 'override') srcC = '<span class="cr-gallery-chip is-override">Overwritten</span>';
                else if (cnt >= 2) {
                    const allP = entry.activeSources.every(x => x.type === 'preset');
                    srcC = `<span class="cr-gallery-chip ${allP ? 'is-preset' : 'is-multi'}">${allP ? `Preset (${cnt})` : `${cnt} Sources`}</span>`;
                } else if (entry.source === 'chat' && cfg.enabled) srcC = '<span class="cr-gallery-chip is-chat">Chat</span>';
                else if (entry.source === 'scenario') srcC = '<span class="cr-gallery-chip is-scenario">Scenario</span>';
                else if (entry.source === 'preset') srcC = '<span class="cr-gallery-chip is-preset">Preset</span>';
            }
            const mInfo = shouldShowMacroWarning(kind, key, entry, macroMap) ? macroMap.get(key) : null;
            const curC = (kind === 'char' && key === activeAv) ? '<span class="cr-gallery-chip">Current</span>' : '';
            const hidC = uiState.filter === 'hidden' ? '<span class="cr-gallery-chip is-hidden-tag">Hidden</span>' : '';
            const customImg = kind === 'lore' ? s.loreImages?.[key] : null;
            if (kind === 'lore' && !customImg) {
                const snip = String(rawEntry?.key?.length ? `Keys: ${rawEntry.key.join(', ')}` : (rawEntry?.content || '')).trim().replace(/\s+/g, ' ').slice(0, 70);
                return `<div class="cr-gallery-card is-lore-compact ${st} ${sc}${clsExtra}"${sa} data-kind="${kind}" data-key="${escapeHtml(key)}"><div class="cr-gallery-dot"></div><button type="button" class="cr-gallery-gear"><i class="fa-solid fa-gear"></i></button><div class="cr-lore-compact-head"><span class="cr-lore-compact-title">${escapeHtml(name)}</span></div>${snip ? `<div class="cr-lore-compact-sub">${escapeHtml(snip)}</div>` : ''}<div class="cr-gallery-meta">${cfg.enabled ? buildPosChipHtml(cfg) : ''}${srcC}${hidC}</div></div>`;
            }
            const media = kind === 'char' ? buildAvatarImgHtml(ctx, key, name) : `<img src="${escapeHtml(customImg)}" alt="${escapeHtml(name)}" loading="lazy" decoding="async" draggable="false" onerror="this.style.visibility='hidden'" />`;
            return `<div class="cr-gallery-card ${st} ${sc}${clsExtra}"${sa} data-kind="${kind}" data-key="${escapeHtml(key)}">${media}<div class="cr-gallery-dot"></div><button type="button" class="cr-gallery-gear"><i class="fa-solid fa-gear"></i></button><div class="cr-gallery-overlay"><div class="cr-gallery-name">${escapeHtml(name)}</div><div class="cr-gallery-meta">${cfg.enabled ? buildPosChipHtml(cfg) : ''}${srcC}${buildMacroTagHtml(mInfo, true)}${hidC}${curC}</div></div></div>`;
        }).join('')}</div>`);
        return;
    }

    $body.html(`${hiddenBannerHtml}${list.map(({ kind, key, name, entry }) => {
        const cfg = entry.cfg, st = cfg.enabled ? 'is-enabled' : 'is-disabled', sc = getSourceClass(entry.source);
        const isMulti = entry.source !== 'override' && Boolean(entry.pulseClass);
        const clsExtra = isMulti ? ` is-multi-preset ${entry.pulseClass}` : '';
        const sa = (!isMulti && entry.source === 'preset' && entry.sourceColor) ? ` style="--cr-item-color:${escapeHtml(entry.sourceColor)};"` : '';
        const isH = isItemHidden(kind, key);
        const mInfo = shouldShowMacroWarning(kind, key, entry, macroMap) ? macroMap.get(key) : null;
        const customImg = kind === 'lore' ? s.loreImages?.[key] : null;
        const thumb = kind === 'char' ? buildAvatarImgHtml(ctx, key, name) : customImg ? `<img src="${escapeHtml(customImg)}" alt="${escapeHtml(name)}" loading="lazy" decoding="async" onerror="this.style.visibility='hidden'" />` : '<div class="cr-lore-list-placeholder"><i class="fa-regular fa-file-lines"></i></div>';
        return `<div class="cr-card-row ${st} ${sc}${clsExtra}"${sa} data-kind="${kind}" data-key="${escapeHtml(key)}"><div class="cr-avatar-wrap">${thumb}</div><div class="cr-card-main"><div class="cr-card-top"><div class="cr-name-wrap"><span class="cr-char-name" title="${escapeHtml(key)}">${escapeHtml(name)}</span><span class="cr-tags-slot">${buildSourceTagHtml(entry, kind === 'char' && key === activeAv, kind === 'lore', mInfo, isH)}</span><span class="cr-tok-chip">~${formatTok(getItemTokenEstimate(kind, key, cfg))}t</span></div><div class="cr-toggle-group"><button type="button" class="cr-reset-override-btn${canResetItem(entry) ? '' : ' cr-hidden'}" data-action="reset-override">↺</button><button type="button" class="cr-state-btn cr-btn-enabled" data-action="enable">Enabled</button><button type="button" class="cr-state-btn cr-btn-disabled" data-action="disable">Disabled</button><button type="button" class="cr-hide-btn${isH ? ' is-unhide' : ''}" data-action="toggle-hide" title="${isH ? 'Unhide item' : 'Hide item'}"><i class="fa-solid ${isH ? 'fa-eye' : 'fa-eye-slash'}"></i></button></div></div>${buildOverridingSourcesHtml(entry)}${buildPresetSourcesHtml(entry)}${buildControlsHtml(cfg, kind, key)}</div></div>`;
    }).join('')}`);
    autoSizeAllSelects($body);
}

// ---------- Open / Close / Drag / Resize ----------

function openRecallerPanel() {
    ensureUI(); closeActiveListPopover();
    const s = getSettings();
    uiState.viewMode = (s.defaultViewMode === 'list' || s.defaultViewMode === 'gallery') ? s.defaultViewMode : (s.lastViewMode || 'list');
    uiState.page = 1; applyTheme();
    Promise.all([s.pinnedLorebooks.length ? ensureLorebooksCached(s.pinnedLorebooks) : null, ensureActiveCharsPrefetched()]).then(() => renderRecallerPanel());
    renderRecallerPanel(); $('#cr_floating_panel').addClass('cr-open'); applyPanelLayout();
    requestAnimationFrame(() => { autoSizeAllSelects($('#cr_floating_panel')); updatePresetDescOverflow(); });
}
function closeRecallerPanel() { closeInlineDialog(); closePresetEditorModal(); closeLorePickerModal(); closeMacrosModal(); closeCardPopover(); $('#cr_floating_panel').removeClass('cr-open'); }
function toggleRecallerPanel() { ensureUI(); if ($('#cr_floating_panel').hasClass('cr-open')) closeRecallerPanel(); else openRecallerPanel(); }

function makePanelDraggableAndResizable($panel, $handle) {
    let dr = false, ox = 0, oy = 0, rs = null;
    $handle.on('pointerdown', e => {
        if (!isDragEnabledNow() || $(e.target).closest('button, input, select, .cr-resize-handle').length) return;
        const r = $panel[0].getBoundingClientRect(); dr = true; ox = e.clientX - r.left; oy = e.clientY - r.top;
        $panel.css({ left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` });
        $handle[0].setPointerCapture?.(e.pointerId);
    });
    $handle.on('pointermove', e => {
        if (!dr) return; const r = $panel[0].getBoundingClientRect();
        $panel.css({ left: `${Math.min(Math.max(4, window.innerWidth - Math.min(r.width, window.innerWidth - 8) - 4), Math.max(4, e.clientX - ox))}px`, top: `${Math.min(Math.max(4, window.innerHeight - 56), Math.max(4, e.clientY - oy))}px` });
    });
    $handle.on('pointerup pointercancel', () => { dr = false; });
    $panel.on('pointerdown', '.cr-resize-handle', function (e) {
        if (!isDragEnabledNow()) return; e.preventDefault(); e.stopPropagation();
        const r = $panel[0].getBoundingClientRect();
        rs = { dir: String($(this).attr('data-dir')), el: this, sx: e.clientX, sy: e.clientY, sl: r.left, st: r.top, sw: r.width, sh: r.height };
        $(this).addClass('is-resizing');
        $panel.css({ left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` });
        this.setPointerCapture?.(e.pointerId);
    });
    $panel.on('pointermove', '.cr-resize-handle', e => {
        if (!rs) return; e.preventDefault();
        const { dir, sx, sy, sl, st, sw, sh } = rs, dx = e.clientX - sx, dy = e.clientY - sy;
        const mw = Math.min(320, window.innerWidth - 16), mh = Math.min(320, window.innerHeight - 16);
        let l = sl, t = st, w = sw, h = sh;
        if (dir.includes('e')) w = Math.min(window.innerWidth - 4 - sl, Math.max(mw, sw + dx));
        if (dir.includes('s')) h = Math.min(window.innerHeight - 4 - st, Math.max(mh, sh + dy));
        if (dir.includes('w')) { const re = sl + sw; w = Math.min(window.innerWidth - 8, Math.max(mw, re - Math.max(4, sl + dx))); l = re - w; }
        if (dir.includes('n')) { const be = st + sh; h = Math.min(window.innerHeight - 8, Math.max(mh, be - Math.max(4, st + dy))); t = be - h; }
        $panel.css({ left: `${Math.round(l)}px`, top: `${Math.round(t)}px`, width: `${Math.round(w)}px`, height: `${Math.round(h)}px` });
    });
    $panel.on('pointerup pointercancel', '.cr-resize-handle', () => { if (!rs) return; $(rs.el).removeClass('is-resizing'); rs = null; updatePresetDescOverflow(); });
}

function setupFloatingLauncher() {
    if ($('#cr_floating_launcher').length) return;
    $('html').append(`<div id="cr_floating_launcher" role="button" tabindex="0" aria-label="Character Recaller"><i class="fa-solid fa-users"></i><span id="cr_launcher_badge" class="cr-launcher-badge cr-hidden">0</span><span class="cr-launcher-tooltip">Character Recaller — click to open</span></div><div id="cr_active_list_popover" role="dialog"></div>`);
    const $b = $('#cr_floating_launcher');
    let pd = false, dr = false, lp = false, pt = null, sx = 0, sy = 0, ox = 0, oy = 0;
    $b.on('contextmenu', e => { e.preventDefault(); clearTimeout(pt); pt = null; if (!lp) openActiveListPopover(); });
    $b.on('pointerdown', e => {
        if (e.button !== 0 && e.pointerType === 'mouse') return;
        const r = $b[0].getBoundingClientRect(); pd = true; dr = false; lp = false; sx = e.clientX; sy = e.clientY; ox = e.clientX - r.left; oy = e.clientY - r.top;
        $b[0].setPointerCapture?.(e.pointerId); clearTimeout(pt);
        pt = setTimeout(() => { if (!dr && pd) { lp = true; openActiveListPopover(); } }, 500);
    });
    $b.on('pointermove', e => {
        if (!pd) return;
        if (Math.hypot(e.clientX - sx, e.clientY - sy) > 6) { dr = true; clearTimeout(pt); pt = null; $b.addClass('cr-suppress-tooltip'); }
        if (!dr) return;
        $b.css({ right: 'auto', bottom: 'auto', left: `${Math.min(Math.max(6, window.innerWidth - $b.outerWidth() - 6), Math.max(6, e.clientX - ox))}px`, top: `${Math.min(Math.max(6, window.innerHeight - $b.outerHeight() - 6), Math.max(6, e.clientY - oy))}px` });
    });
    $b.on('pointerup pointercancel', () => {
        clearTimeout(pt); pt = null; if (!pd) return; pd = false;
        if (dr) {
            const r = $b[0].getBoundingClientRect();
            getSettings().floatingButtonPos = {
                anchorX: (r.left + r.width / 2) >= window.innerWidth / 2 ? 'right' : 'left',
                anchorY: (r.top + r.height / 2) >= window.innerHeight / 2 ? 'bottom' : 'top',
                left: Math.round(r.left), top: Math.round(r.top),
                right: Math.round(Math.max(6, window.innerWidth - r.right)), bottom: Math.round(Math.max(6, window.innerHeight - r.bottom)),
            };
            SillyTavern.getContext().saveSettingsDebounced(); $b.removeClass('cr-suppress-tooltip');
        } else if (!lp) toggleRecallerPanel();
    });
    $b.on('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleRecallerPanel(); } });
    $('#cr_active_list_popover').on('click', '#cr_active_list_close', closeActiveListPopover);
    applyFloatingButtonVisibility();
    const onVp = () => { applyFloatingButtonPosition(); applyPanelLayout(); clampPanelInBounds(); positionFixedPanel(); updatePresetDescOverflow(); };
    $(window).on('resize', onVp);
    window.visualViewport?.addEventListener('resize', onVp);
    window.visualViewport?.addEventListener('scroll', positionFixedPanel);
}

function ensureUI() {
    setupFloatingLauncher();
    if ($('#cr_floating_panel').length) return;
    const handles = ['n', 's', 'e', 'w', 'nw', 'ne', 'sw', 'se'].map(d => `<div class="cr-resize-handle cr-resize-${d}" data-dir="${d}"></div>`).join('');
    $('html').append(`
        <div id="cr_floating_panel" role="dialog" aria-label="Character Recaller">${handles}
            <div id="cr_header" class="cr-header"><div class="cr-title-wrap"><i class="fa-solid fa-users cr-title-icon"></i><span class="cr-title">Character Recaller</span><span class="cr-version-badge">v3.2</span></div><div class="cr-header-actions"><button type="button" id="cr_theme_toggle_btn" class="cr-icon-btn" title="Settings"><i class="fa-solid fa-gear"></i></button><button type="button" id="cr_close_btn" class="cr-icon-btn cr-close-btn">✕</button></div></div>
            <div id="cr_tabs" class="cr-tabs"></div>
            <div id="cr_lazy_banner" class="cr-lazy-banner cr-hidden">⚠ <code>lazyLoadCharacters: true</code> detected — active cards are prefetched on-demand before generation, though setting it to <code>false</code> in <code>config.yaml</code> is recommended for instant inline macros.</div>
            <div id="cr_context_bar" class="cr-context-bar"><div class="cr-context-info"><span id="cr_context_label" class="cr-context-label"></span><span id="cr_context_value" class="cr-context-value"></span></div><div style="display:flex;align-items:center;gap:6px;"><span id="cr_token_budget" class="cr-token-budget cr-hidden"></span><span id="cr_phase_note" class="cr-phase-note"></span></div></div>
            <div id="cr_lore_scope_bar" class="cr-lore-scope-bar cr-hidden"><div style="display:flex;align-items:center;gap:6px;"><span style="color:var(--cr-muted);font-weight:600;">Target:</span><button type="button" class="cr-pill-btn cr-active" data-lore-scope="chat">This Chat</button><button type="button" class="cr-pill-btn" data-lore-scope="scenario">This Scenario</button></div><button type="button" id="cr_lore_icon_edit" class="cr-pill-btn">Tab Icon: <span id="cr_lore_icon_btn">📖</span></button></div>
            <div id="cr_preset_strip" class="cr-preset-strip cr-hidden"></div>
            <div id="cr_preset_toolbar" class="cr-preset-toolbar cr-hidden"><input id="cr_preset_search" class="cr-search" type="search" placeholder="Search presets..." /><select id="cr_preset_char_filter" class="cr-preset-char-filter"><option value="">All characters</option></select><button type="button" id="cr_preset_filter_clear" class="cr-pill-btn cr-hidden">✕</button></div>
            <div id="cr_preset_edit_bar" class="cr-preset-edit-bar cr-hidden"><button type="button" id="cr_preset_back" class="cr-pill-btn"><i class="fa-solid fa-arrow-left"></i>&nbsp; Presets</button><span id="cr_preset_edit_name" class="cr-preset-edit-name"></span><button type="button" id="cr_preset_details_active" class="cr-pill-btn"><i class="fa-solid fa-pen"></i> Details</button><button type="button" id="cr_preset_delete_active" class="cr-pill-btn cr-danger-btn"><i class="fa-solid fa-trash"></i> Delete</button></div>
            <div id="cr_toolbar" class="cr-toolbar"><input id="cr_search" class="cr-search" type="search" placeholder="Search characters..." /><div class="cr-btn-group"><button type="button" class="cr-pill-btn cr-filter-btn cr-active" data-filter="all">All</button><button type="button" class="cr-pill-btn cr-filter-btn" data-filter="enabled">Enabled</button><button type="button" class="cr-pill-btn cr-filter-btn" data-filter="disabled">Disabled</button><button type="button" id="cr_hidden_filter_btn" class="cr-pill-btn cr-filter-btn" data-filter="hidden">Hidden</button></div><div class="cr-btn-group"><button type="button" class="cr-pill-btn cr-view-btn" data-view="list"><i class="fa-solid fa-list"></i></button><button type="button" class="cr-pill-btn cr-view-btn" data-view="gallery"><i class="fa-solid fa-grip"></i></button></div><span id="cr_count" class="cr-count"></span></div>
            <div id="cr_body" class="cr-body"></div>
            <div class="cr-footer"><div id="cr_pagination" class="cr-pagination cr-hidden"></div><div id="cr_footer_clear_actions" class="cr-footer-clear-actions cr-hidden"></div><button type="button" id="cr_macros_btn" class="cr-macros-btn">Macros</button></div>
        </div>
        <div id="cr_card_popover" role="dialog"></div><div id="cr_macros_modal" role="dialog"></div><div id="cr_preset_editor_modal" role="dialog" aria-modal="true"></div><div id="cr_lore_picker_modal" role="dialog" aria-modal="true"></div>
        <div id="cr_inline_dialog" role="dialog" aria-modal="true"><div id="cr_dlg_title" class="cr-dialog-title"></div><div id="cr_dlg_msg" class="cr-dialog-text cr-hidden"></div><input id="cr_dlg_input" class="cr-dialog-input cr-hidden" type="text" /><div id="cr_dlg_extra"></div><div class="cr-dialog-actions"><button type="button" id="cr_dlg_cancel" class="cr-pill-btn">Cancel</button><button type="button" id="cr_dlg_ok" class="cr-accent-btn">OK</button></div></div>
    `);

    const $panel = $('#cr_floating_panel');
    makePanelDraggableAndResizable($panel, $('#cr_header'));
    applyTheme(); applyPanelLayout();

    $('#cr_floating_panel, #cr_card_popover, #cr_macros_modal, #cr_inline_dialog, #cr_preset_editor_modal, #cr_lore_picker_modal').on('keydown', 'input, select, textarea', e => e.stopPropagation());
    $('#cr_close_btn').on('click', closeRecallerPanel);
    $('#cr_macros_btn').on('click', openMacrosModal);
    $('#cr_macros_modal').on('click', '#cr_macros_close', closeMacrosModal);
    $('#cr_macros_modal').on('click', '.cr-copy-btn', async function () {
        const txt = String($(this).attr('data-copy') ?? '');
        const ok = await copyTextWithFallback(txt);
        if (ok) {
            const $i = $(this).find('i'); $i.removeClass('fa-regular fa-copy').addClass('fa-solid fa-check');
            setTimeout(() => $i.removeClass('fa-solid fa-check').addClass('fa-regular fa-copy'), 1100);
        } else {
            toastr?.info?.(txt, 'Copy Macro', { timeOut: 6000 });
        }
    });
    $('#cr_footer_clear_actions').on('click', '[data-clear-action]', function () { executeClearAction(String($(this).attr('data-clear-action'))); });

    const submitDlg = () => { const cb = inlineDialogCallback, v = String($('#cr_dlg_input').val() ?? '').trim(); closeInlineDialog(); if (cb) cb(v); };
    $('#cr_dlg_cancel').on('click', closeInlineDialog);
    $('#cr_dlg_ok').on('click', submitDlg);
    $('#cr_dlg_input').on('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); submitDlg(); } else if (e.key === 'Escape') { e.preventDefault(); closeInlineDialog(); } });
    $('#cr_theme_toggle_btn').on('click', () => { uiState.showTheme = !uiState.showTheme; renderRecallerPanel(); });

    const confirmUnpin = b => openInlineDialog({
        title: 'Remove Lorebook Tab',
        message: `Remove "${b}" and forget all saved selections, overrides, custom images, hidden entries, and icon settings for it across all chats and scenarios?`,
        confirmLabel: 'Remove & Clear', danger: true,
        onConfirm: () => { purgeLorebookData(b); if (uiState.tab === `lore:${b}`) uiState.tab = 'chat'; SillyTavern.getContext().saveSettingsDebounced(); updateLauncherBadge(); renderRecallerPanel(); },
    });
    $('#cr_tabs').on('click', '[data-unpin-lore]', function (e) { e.stopPropagation(); confirmUnpin(String($(this).attr('data-unpin-lore'))); });
    $('#cr_tabs').on('click', '.cr-tab', function (e) {
        if ($(e.target).closest('[data-unpin-lore]').length) return;
        uiState.showTheme = false; uiState.tab = String($(this).attr('data-tab')); uiState.page = 1;
        if (uiState.tab !== 'presets') uiState.editingPresetId = null;
        renderRecallerPanel();
    });
    $('#cr_tabs').on('click', '#cr_add_lore_tab', openLorePickerModal);
    $('#cr_body').on('click', '#cr_remove_missing_lore', () => { const b = getTabLoreBookName(); if (b) confirmUnpin(b); });
    $('#cr_lore_scope_bar').on('click', '[data-lore-scope]', function () { uiState.loreScope = String($(this).attr('data-lore-scope')); uiState.page = 1; renderRecallerPanel(); });
    $('#cr_lore_icon_edit').on('click', () => { const b = getTabLoreBookName(); if (b) openLoreIconEditor(b); });

    $panel.on('click', '.cr-filter-btn', function () { uiState.filter = String($(this).attr('data-filter')); uiState.page = 1; renderRecallerPanel(); });
    $panel.on('click', '.cr-view-btn', function () { const s = getSettings(); uiState.viewMode = String($(this).attr('data-view')); s.lastViewMode = uiState.viewMode; SillyTavern.getContext().saveSettingsDebounced(); renderRecallerPanel(); });
    $('#cr_search').on('input', function () { const v = String($(this).val() ?? ''); clearTimeout(searchTimer); searchTimer = setTimeout(() => { uiState.search = v; uiState.page = 1; renderRecallerPanel(); }, 120); });
    $('#cr_preset_search').on('input', function () { const v = String($(this).val() ?? ''); clearTimeout(presetSearchTimer); presetSearchTimer = setTimeout(() => { uiState.presetSearch = v; renderPresetsOverview($('#cr_body'), SillyTavern.getContext(), getSettings()); }, 120); });
    $('#cr_preset_char_filter').on('change', function () { uiState.presetCharFilter = String($(this).val() ?? ''); renderPresetsOverview($('#cr_body'), SillyTavern.getContext(), getSettings()); });
    $('#cr_preset_filter_clear').on('click', () => { uiState.presetSearch = ''; uiState.presetCharFilter = ''; $('#cr_preset_search').val(''); $('#cr_preset_char_filter').val(''); renderPresetsOverview($('#cr_body'), SillyTavern.getContext(), getSettings()); });
    $('#cr_pagination').on('click', '[data-page-nav]', function () {
        const nav = String($(this).attr('data-page-nav')), mp = Math.max(1, Number.parseInt($('#cr_pagination .cr-page-info').text().split('/').pop(), 10) || 1);
        uiState.page = nav === 'first' ? 1 : nav === 'prev' ? Math.max(1, uiState.page - 1) : nav === 'next' ? Math.min(mp, uiState.page + 1) : mp;
        renderRecallerPanel(); if ($('#cr_body')[0]) $('#cr_body')[0].scrollTop = 0;
    });

    $('#cr_preset_strip').on('click', '[data-strip-preset]', function () { const k = getCurrentChatKey(); if (k) { togglePresetLink('chat', k, String($(this).attr('data-strip-preset'))); renderRecallerPanel(); } });
    $('#cr_body').on('click', '[data-preset-density]', function () { getSettings().presetDensity = String($(this).attr('data-preset-density')); SillyTavern.getContext().saveSettingsDebounced(); renderPresetsOverview($('#cr_body'), SillyTavern.getContext(), getSettings()); });
    $('#cr_body').on('click', '[data-preset-desc-toggle]', function () {
        const id = String($(this).attr('data-preset-desc-toggle'));
        if (expandedPresetDescs.has(id)) expandedPresetDescs.delete(id); else expandedPresetDescs.add(id);
        updatePresetDescOverflow();
    });
    $('#cr_body').on('click', '#cr_preset_create_btn', () => {
        const s = getSettings();
        s.presets.push({ id: `preset_${Date.now()}_${Math.floor(Math.random() * 1e3)}`, name: getUniqueName('Group Preset', s.presets.map(p => p.name), 'Group Preset'), color: pickRandomPresetColor(), titleColor: '', chatBtnColor: '', scenBtnColor: '', showcaseImageMode: 'banner', compactImageMode: 'background', description: '', customImage: '', entries: {} });
        SillyTavern.getContext().saveSettingsDebounced(); renderRecallerPanel();
    });
    const delPreset = (p, ex = false) => openInlineDialog({
        title: 'Delete Preset', message: `Delete "${p.name}" and unlink it everywhere?`, confirmLabel: 'Delete', danger: true,
        onConfirm: () => { const s = getSettings(); deleteUploadedFileIfOwned(p.customImage); s.presets = s.presets.filter(x => x.id !== p.id); purgePresetLinks(p.id); if (ex || uiState.editingPresetId === p.id) uiState.editingPresetId = null; SillyTavern.getContext().saveSettingsDebounced(); updateLauncherBadge(); renderRecallerPanel(); },
    });
    $('#cr_body').on('click', '[data-preset-action]', function () {
        const id = String($(this).closest('.cr-preset-card').attr('data-preset-id')), a = String($(this).attr('data-preset-action')), p = getSettings().presets.find(x => x.id === id);
        if (!p) return;
        if (a === 'toggle-chat') { togglePresetLink('chat', getCurrentChatKey(), id); renderRecallerPanel(); }
        else if (a === 'toggle-scenario') { togglePresetLink('scenario', getCurrentScenarioAvatar(), id); renderRecallerPanel(); }
        else if (a === 'edit') { uiState.editingPresetId = id; uiState.page = 1; uiState.search = ''; $('#cr_search').val(''); renderRecallerPanel(); }
        else if (a === 'details') openPresetEditorModal(id); else if (a === 'delete') delPreset(p);
    });
    $('#cr_preset_back').on('click', () => { uiState.editingPresetId = null; renderRecallerPanel(); });
    $('#cr_preset_details_active').on('click', () => { if (uiState.editingPresetId) openPresetEditorModal(uiState.editingPresetId); });
    $('#cr_preset_delete_active').on('click', () => { const p = getSettings().presets.find(x => x.id === uiState.editingPresetId); if (p) delPreset(p, true); });

    $('#cr_body').on('click', '#cr_unhide_all_btn', () => {
        const s = getSettings(), lb = getTabLoreBookName();
        if (lb) {
            const pref = `wi::${lb}::`;
            s.hiddenLore = s.hiddenLore.filter(wk => !wk.startsWith(pref));
        } else {
            s.hiddenCards = [];
            if (uiState.tab === 'chat' || uiState.tab === 'scenario') {
                const visibleLore = new Set();
                for (const b of s.pinnedLorebooks) {
                    const bd = loreBookCache.get(b);
                    if (!bd?.entries) continue;
                    for (const raw of Object.values(bd.entries)) {
                        if (!raw) continue;
                        const k = makeLoreKey(b, raw.uid), e = getDisplayItem('lore', k);
                        if (e.cfg.enabled || e.source === 'override') visibleLore.add(k);
                    }
                }
                s.hiddenLore = s.hiddenLore.filter(wk => !visibleLore.has(wk));
            }
        }
        SillyTavern.getContext().saveSettingsDebounced();
        renderRecallerPanel();
    });

    $('#cr_body').on('input change', '[data-theme-key]', function () { const k = String($(this).attr('data-theme-key')), v = String($(this).val() ?? ''); getSettings().theme[k] = v; $(this).siblings('[data-theme-swatch]').val(cssColorToHex(v)); applyTheme(); SillyTavern.getContext().saveSettingsDebounced(); });
    $('#cr_body').on('input', '[data-theme-swatch]', function () { const k = String($(this).attr('data-theme-swatch')), h = String($(this).val() ?? ''); getSettings().theme[k] = h; $(this).siblings('[data-theme-key]').val(h); applyTheme(); SillyTavern.getContext().saveSettingsDebounced(); });
    $('#cr_body').on('click', '[data-theme-reset]', function () { const k = String($(this).attr('data-theme-reset')); getSettings().theme[k] = DEFAULT_THEME[k]; const $w = $(this).closest('.cr-theme-input-wrap'); $w.find('[data-theme-key]').val(DEFAULT_THEME[k]); $w.find('[data-theme-swatch]').val(cssColorToHex(DEFAULT_THEME[k])); applyTheme(); SillyTavern.getContext().saveSettingsDebounced(); });

    const refreshCounters = () => {
        const ctx = SillyTavern.getContext(), lb = getTabLoreBookName(), items = [];
        if (lb) { for (const r of Object.values(loreBookCache.get(lb)?.entries || {})) if (r) items.push({ kind: 'lore', key: makeLoreKey(lb, r.uid), entry: getDisplayItem('lore', makeLoreKey(lb, r.uid)) }); }
        else {
            for (const c of (ctx.characters || [])) if (c?.avatar) items.push({ kind: 'char', key: c.avatar, entry: getDisplayItem('char', c.avatar) });
            if (uiState.tab === 'chat' || uiState.tab === 'scenario') {
                for (const b of getSettings().pinnedLorebooks) for (const r of Object.values(loreBookCache.get(b)?.entries || {})) if (r) {
                    const e = getDisplayItem('lore', makeLoreKey(b, r.uid));
                    if (e.cfg.enabled || e.source === 'override') items.push({ kind: 'lore', key: makeLoreKey(b, r.uid), entry: e });
                }
            }
        }
        const visible = items.filter(x => !isItemHidden(x.kind, x.key)), hidden = items.filter(x => isItemHidden(x.kind, x.key));
        $('#cr_hidden_filter_btn').text(hidden.length ? `Hidden (${hidden.length})` : 'Hidden');
        $('#cr_count').text(uiState.filter === 'hidden' ? `${hidden.length} hidden` : `${visible.filter(x => x.entry.cfg.enabled).length} / ${visible.length}`);
        const bg = computeBudgetSummary(items), bp = [];
        renderTokenBudget(items);
        renderFooterClearActions();
    };

    const copyOutletMacro = async (btn, kind, key) => {
        const e = getDisplayItem(kind, key);
        const liveInput = String($(btn).closest('.cr-outlet-row').find('input[data-prop="outletName"]').val() ?? '').trim();
        const macro = `{{outlet::${liveInput || getEffectiveOutletName(kind, key, e.cfg)}}}`;
        const ok = await copyTextWithFallback(macro);
        if (ok) {
            const $b = $(btn), $sp = $b.find('span'), $i = $b.find('i');
            $i.removeClass('fa-regular fa-copy').addClass('fa-solid fa-check'); $sp.text('Copied!');
            setTimeout(() => { $i.removeClass('fa-solid fa-check').addClass('fa-regular fa-copy'); $sp.text('Copy Macro'); }, 1200);
        } else {
            toastr?.info?.(macro, 'Copy Outlet Macro', { timeOut: 6000 });
        }
    };

    $('#cr_body').on('click', '.cr-copy-outlet-btn', function (e) { e.stopPropagation(); const $r = $(this).closest('.cr-card-row'); copyOutletMacro(this, String($r.attr('data-kind')), String($r.attr('data-key'))); });
    $('#cr_card_popover').on('click', '.cr-copy-outlet-btn', function (e) { e.stopPropagation(); if (uiState.popoverItem) copyOutletMacro(this, uiState.popoverItem.kind, uiState.popoverItem.key); });

    $('#cr_body').on('click', '.cr-card-row .cr-state-btn, .cr-card-row .cr-reset-override-btn, .cr-card-row .cr-hide-btn', function () {
        const $r = $(this).closest('.cr-card-row'), k = String($r.attr('data-kind')), key = String($r.attr('data-key')), a = String($(this).attr('data-action'));
        if (a === 'toggle-hide') { toggleItemHidden(k, key); renderRecallerPanel(); return; }
        const macroMap = isLoreTab() ? null : detectActiveCardMacros(SillyTavern.getContext(), getSettings());
        if (a === 'reset-override') {
            const e = resetItemOverride(k, key); syncListRowUi($r, k, key, e, macroMap);
            $r.find('.cr-controls').replaceWith(buildControlsHtml(e.cfg, k, key)); autoSizeAllSelects($r); refreshCounters(); return;
        }
        syncListRowUi($r, k, key, writeDisplayItem(k, key, c => { c.enabled = (a === 'enable'); }), macroMap); refreshCounters();
    });

    let pt = null, lp = false, px = 0, py = 0;
    $('#cr_body').on('click', '.cr-gallery-gear', function (e) { e.stopPropagation(); const $c = $(this).closest('.cr-gallery-card'); openItemPopover(String($c.attr('data-kind')), String($c.attr('data-key')), $c[0]); });
    $('#cr_body').on('pointerdown', '.cr-gallery-card', function (e) {
        if ($(e.target).closest('.cr-gallery-gear').length || (e.button !== 0 && e.pointerType === 'mouse')) return;
        clearTimeout(pt); lp = false; px = e.clientX; py = e.clientY;
        const el = this, k = String($(el).attr('data-kind')), key = String($(el).attr('data-key'));
        pt = setTimeout(() => { lp = true; openItemPopover(k, key, el); }, 500);
    });
    $('#cr_body').on('pointermove', '.cr-gallery-card', e => { if (pt && Math.hypot(e.clientX - px, e.clientY - py) > 8) { clearTimeout(pt); pt = null; } });
    $('#cr_body').on('pointerup pointercancel pointerleave', '.cr-gallery-card', () => { clearTimeout(pt); pt = null; });
    $('#cr_body').on('contextmenu', '.cr-gallery-card', function (e) { e.preventDefault(); clearTimeout(pt); pt = null; if (!lp) openItemPopover(String($(this).attr('data-kind')), String($(this).attr('data-key')), this); });
    $('#cr_body').on('click', '.cr-gallery-card', function (e) {
        if ($(e.target).closest('.cr-gallery-gear').length) return;
        if (lp) { lp = false; return; }
        const k = String($(this).attr('data-kind')), key = String($(this).attr('data-key')), cur = getDisplayItem(k, key);
        const en = writeDisplayItem(k, key, c => { c.enabled = !cur.cfg.enabled; });
        const macroMap = isLoreTab() ? null : detectActiveCardMacros(SillyTavern.getContext(), getSettings());
        const $c = $(this); $c.toggleClass('is-enabled', en.cfg.enabled).toggleClass('is-disabled', !en.cfg.enabled);
        updateCardChips($c, k, key, en, macroMap);
        if ($('#cr_card_popover').hasClass('cr-open') && uiState.popoverItem?.kind === k && uiState.popoverItem?.key === key) syncPopoverUi($('#cr_card_popover'), k, key, en, macroMap);
        refreshCounters();
    });

    const handleCtrl = (el, k, key) => {
        if (!key) return;
        const p = String($(el).attr('data-prop')), rv = $(el).val();
        const e = writeDisplayItem(k, key, c => {
            if (p === 'depth' || p === 'order' || p === 'trigger') {
                const n = Number.parseInt(rv, 10);
                c[p] = !Number.isFinite(n) ? 0 : p === 'trigger' ? Math.min(100, Math.max(0, n)) : Math.max(0, n);
            } else {
                c[p] = String(rv ?? '');
                if (p === 'field' && c.field === 'custom_combo' && (!Array.isArray(c.customCombo) || !c.customCombo.length)) {
                    c.customCombo = [...(getSettings().defaultPlacement?.customCombo || DEFAULT_COMBO)];
                }
            }
        });
        const $sc = $(el).closest('.cr-controls');
        if (p === 'position') {
            $sc.find('.cr-ctrl-depth').toggleClass('cr-hidden', !e.cfg.position.startsWith('at_depth_'));
            $sc.find('.cr-ctrl-outlet').toggleClass('cr-hidden', e.cfg.position !== 'outlet');
        } else if (p === 'strategy') {
            $sc.find('.cr-ctrl-keywords').toggleClass('cr-hidden', e.cfg.strategy !== 'keyword');
            refreshCounters();
        } else if (p === 'field') {
            const ic = e.cfg.field === 'custom_combo';
            $sc.find('.cr-ctrl-combo').toggleClass('cr-hidden', !ic);
            if (ic) $sc.find('.cr-ctrl-combo').html(`<span class="cr-combo-tray-label">Fields:</span>${buildComboPillsHtml(e.cfg.customCombo)}`);
            refreshCounters();
        }
        if (el.tagName === 'SELECT') autoSizeSelect(el);
        const needsMacroScan = (p === 'position' || p === 'strategy' || p === 'field');
        const macroMap = isLoreTab()
        ? null
        : (needsMacroScan ? detectActiveCardMacros(SillyTavern.getContext(), getSettings()) : lastMacroMap);
        if (uiState.viewMode === 'gallery') {
            const $c = getVisualCardEl(k, key); if ($c.length) updateCardChips($c, k, key, e, macroMap);
            if ($('#cr_card_popover').hasClass('cr-open') && uiState.popoverItem?.kind === k && uiState.popoverItem?.key === key) {
                syncPopoverUi($('#cr_card_popover'), k, key, e, macroMap); clampPopoverInBounds($('#cr_card_popover'));
            }
        } else { const $r = $(el).closest('.cr-card-row'); if ($r.length) syncListRowUi($r, k, key, e, macroMap); }
    };

    const handleCombo = (btn, k, key) => {
        if (!key || k !== 'char') return;
        const fk = String($(btn).attr('data-combo-field'));
        const e = writeDisplayItem(k, key, c => {
            const s = new Set(Array.isArray(c.customCombo) ? c.customCombo : (getSettings().defaultPlacement?.customCombo || DEFAULT_COMBO));
            if (s.has(fk)) s.delete(fk); else s.add(fk); c.customCombo = normalizeComboArray([...s]);
        });
        const as = new Set(normalizeComboArray(e.cfg.customCombo));
        $(btn).closest('.cr-ctrl-combo').find('[data-combo-field]').each(function () { $(this).toggleClass('cr-active', as.has(String($(this).attr('data-combo-field')))); });
        const macroMap = isLoreTab() ? null : detectActiveCardMacros(SillyTavern.getContext(), getSettings());
        if (uiState.viewMode === 'gallery') {
            const $c = getVisualCardEl(k, key); if ($c.length) updateCardChips($c, k, key, e, macroMap);
            if ($('#cr_card_popover').hasClass('cr-open') && uiState.popoverItem?.kind === k && uiState.popoverItem?.key === key) syncPopoverUi($('#cr_card_popover'), k, key, e, macroMap);
        } else { const $r = $(btn).closest('.cr-card-row'); if ($r.length) syncListRowUi($r, k, key, e, macroMap); }
        refreshCounters();
    };

    $('#cr_body').on('change input', '.cr-card-row [data-prop]', function () { const $r = $(this).closest('.cr-card-row'); handleCtrl(this, String($r.attr('data-kind')), String($r.attr('data-key'))); });
    $('#cr_body').on('click', '.cr-card-row [data-combo-field]', function () { const $r = $(this).closest('.cr-card-row'); handleCombo(this, String($r.attr('data-kind')), String($r.attr('data-key'))); });
    $('#cr_card_popover').on('click', '#cr_popover_close', closeCardPopover);
    $('#cr_card_popover').on('click', '#cr_pop_hide_btn', () => { if (!uiState.popoverItem) return; toggleItemHidden(uiState.popoverItem.kind, uiState.popoverItem.key); closeCardPopover(); renderRecallerPanel(); });
    $('#cr_card_popover').on('click', '#cr_pop_reset_ovr', function () {
        if (!uiState.popoverItem) return;
        const { kind, key } = uiState.popoverItem, e = resetItemOverride(kind, key), $p = $('#cr_card_popover');
        const macroMap = isLoreTab() ? null : detectActiveCardMacros(SillyTavern.getContext(), getSettings());
        syncPopoverUi($p, kind, key, e, macroMap);
        $p.find('.cr-controls').replaceWith(buildControlsHtml(e.cfg, kind, key));
        autoSizeAllSelects($p); clampPopoverInBounds($p);
        const $c = getVisualCardEl(kind, key); if ($c.length) { $c.toggleClass('is-enabled', e.cfg.enabled).toggleClass('is-disabled', !e.cfg.enabled); updateCardChips($c, kind, key, e, macroMap); }
        refreshCounters();
    });
    $('#cr_card_popover').on('click', '[data-pop-action]', function () {
        if (!uiState.popoverItem) return;
        const { kind, key } = uiState.popoverItem, e = writeDisplayItem(kind, key, c => { c.enabled = ($(this).attr('data-pop-action') === 'enable'); });
        const macroMap = isLoreTab() ? null : detectActiveCardMacros(SillyTavern.getContext(), getSettings());
        syncPopoverUi($('#cr_card_popover'), kind, key, e, macroMap);
        const $c = getVisualCardEl(kind, key); if ($c.length) { $c.toggleClass('is-enabled', e.cfg.enabled).toggleClass('is-disabled', !e.cfg.enabled); updateCardChips($c, kind, key, e, macroMap); }
        refreshCounters();
    });
    $('#cr_card_popover').on('change input', '[data-prop]', function () { if (uiState.popoverItem) handleCtrl(this, uiState.popoverItem.kind, uiState.popoverItem.key); });
    $('#cr_card_popover').on('click', '[data-combo-field]', function () { if (uiState.popoverItem) handleCombo(this, uiState.popoverItem.kind, uiState.popoverItem.key); });
    $('#cr_card_popover').on('click', '#cr_pop_lore_img_btn', () => $('#cr_pop_lore_file').trigger('click'));
    $('#cr_card_popover').on('change', '#cr_pop_lore_file', async function () {
        const f = this.files?.[0]; if (!f || uiState.popoverItem?.kind !== 'lore') return;
        const wk = uiState.popoverItem.key, s = getSettings();
        try {
            const old = s.loreImages[wk];
            s.loreImages[wk] = await uploadImageToSTFiles(await compressImageFile(f, 480), 'lore');
            if (old && old !== s.loreImages[wk]) deleteUploadedFileIfOwned(old);
            SillyTavern.getContext().saveSettingsDebounced(); renderRecallerPanel();
        } catch (e) { toastr?.error?.(e.message, 'Character Recaller'); }
    });
    $('#cr_card_popover').on('click', '#cr_pop_lore_img_del', () => {
        if (uiState.popoverItem?.kind !== 'lore') return;
        const wk = uiState.popoverItem.key, s = getSettings();
        deleteUploadedFileIfOwned(s.loreImages[wk]); delete s.loreImages[wk];
        SillyTavern.getContext().saveSettingsDebounced(); renderRecallerPanel();
    });

    $(document).on('pointerdown', e => {
        const $t = $(e.target);
        if ($('#cr_inline_dialog').hasClass('cr-open')) { if (!$t.closest('#cr_inline_dialog').length) closeInlineDialog(); return; }
        if ($('#cr_lore_picker_modal').hasClass('cr-open')) { if (!$t.closest('#cr_lore_picker_modal, #cr_add_lore_tab').length) closeLorePickerModal(); return; }
        if ($('#cr_preset_editor_modal').hasClass('cr-open')) { if (!$t.closest('#cr_preset_editor_modal').length) closePresetEditorModal(); return; }
        if ($('#cr_macros_modal').hasClass('cr-open')) { if (!$t.closest('#cr_macros_modal, #cr_macros_btn').length) closeMacrosModal(); return; }
        if ($('#cr_active_list_popover').hasClass('cr-open')) { if (!$t.closest('#cr_active_list_popover, #cr_floating_launcher').length) closeActiveListPopover(); return; }
        if (uiState.popoverItem) {
            const $c = $t.closest('.cr-gallery-card');
            const same = $c.length && $c.attr('data-kind') === uiState.popoverItem.kind && $c.attr('data-key') === uiState.popoverItem.key;
            if (!$t.closest('#cr_card_popover, .cr-gallery-gear').length && !same) closeCardPopover();
            return;
        }
        if ($('#cr_floating_panel').hasClass('cr-open') && getSettings().closeOnOutsideClick && !$t.closest('#cr_floating_panel, #cr_floating_launcher, #cm_open_recaller, #cr_wand_btn').length) closeRecallerPanel();
    });
    $(document).on('keydown', e => {
        if (e.key !== 'Escape') return;
        if ($('#cr_inline_dialog').hasClass('cr-open')) closeInlineDialog();
        else if ($('#cr_lore_picker_modal').hasClass('cr-open')) closeLorePickerModal();
        else if ($('#cr_preset_editor_modal').hasClass('cr-open')) closePresetEditorModal();
        else if ($('#cr_macros_modal').hasClass('cr-open')) closeMacrosModal();
        else if ($('#cr_active_list_popover').hasClass('cr-open')) closeActiveListPopover();
        else if (uiState.popoverItem) closeCardPopover();
        else if (uiState.showTheme && $('#cr_floating_panel').hasClass('cr-open')) { uiState.showTheme = false; renderRecallerPanel(); }
        else if ($('#cr_floating_panel').hasClass('cr-open')) closeRecallerPanel();
    });
}

function registerSlashCommands() {
    if (slashRegistered) return;
    const ctx = globalThis.SillyTavern?.getContext?.();
    if (!ctx) return;
    const h = (_a, v) => {
        const a = String(v ?? '').trim().toLowerCase();
        if (a === 'open' || a === 'show') openRecallerPanel();
        else if (a === 'close' || a === 'hide') closeRecallerPanel();
        else toggleRecallerPanel();
        return '';
    };
    try {
        if (ctx.SlashCommandParser?.addCommandObject && ctx.SlashCommand?.fromProps) {
            ctx.SlashCommandParser.addCommandObject(ctx.SlashCommand.fromProps({ name: 'recaller', callback: h, helpString: 'Opens, closes, or toggles Character Recaller.' }));
            slashRegistered = true;
        } else if (typeof ctx.registerSlashCommand === 'function') {
            ctx.registerSlashCommand('recaller', h, [], 'Opens, closes, or toggles Character Recaller.');
            slashRegistered = true;
        }
    } catch {}
}

function addWandMenuButton() {
    if (!$('#extensionsMenu').length || $('#cr_wand_btn').length) return;
    const $item = $(`<div id="cr_wand_btn" class="list-group-item flex-container flexGap5" title="Open Character Recaller"><div class="fa-solid fa-users extensionsMenuExtensionButton"></div><span>Character Recaller</span></div>`);
    $item.on('click', () => { $('#extensionsMenu').hide(); toggleRecallerPanel(); });
    $('#extensionsMenu').append($item);
}

jQuery(() => {
    registerCardMacros(); registerWorldInfoHook(); registerSlashCommands();
    const ctx = SillyTavern.getContext();
    if (ctx.eventSource && ctx.event_types?.APP_READY) {
        ctx.eventSource.once(ctx.event_types.APP_READY, async () => {
            registerCardMacros(); registerWorldInfoHook(); installActivatedEntriesGuard(); registerSlashCommands(); addWandMenuButton();
            await Promise.all([getSettings().pinnedLorebooks.length ? ensureLorebooksCached(getSettings().pinnedLorebooks) : null, ensureActiveCharsPrefetched()]);
            cleanupOrphanData(); updateLauncherBadge();
        });
    }
    if (ctx.eventSource && ctx.event_types?.CHAT_CHANGED) {
        ctx.eventSource.on(ctx.event_types.CHAT_CHANGED, async () => {
            uiState.page = 1; await ensureActiveCharsPrefetched(); updateLauncherBadge();
            if ($('#cr_floating_panel').hasClass('cr-open')) renderRecallerPanel();
        });
    }
    const s = getSettings(), { saveSettingsDebounced } = ctx;
    ($('#extensions_settings2').length ? $('#extensions_settings2') : $('#extensions_settings')).append(`
        <div id="character_recaller_settings" class="character-recaller-settings"><div class="inline-drawer"><div class="inline-drawer-toggle inline-drawer-header"><b>Character Recaller</b><div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div></div><div class="inline-drawer-content">
            <button type="button" id="cm_open_recaller" class="menu_button marginBot5" style="width:100%;"><i class="fa-solid fa-users"></i>&nbsp; Open Character Recaller</button>
            <label class="checkbox_label marginBot5" for="cm_enabled"><input id="cm_enabled" type="checkbox" /><span>Enable Character Recaller</span></label>
            <label class="checkbox_label marginBot5" for="cm_show_fab"><input id="cm_show_fab" type="checkbox" /><span>Show floating quick-open button</span></label>
            <div class="flex-container flexFlowColumn marginTop5"><label for="cm_missing_mode">When character or field is missing</label><select id="cm_missing_mode" class="text_pole"><option value="empty">Output nothing (silent)</option><option value="placeholder">Show [Missing card: Name]</option></select></div>
            <small class="marginTop5" style="display:block;opacity:0.78;line-height:1.4;">All other options live inside <b>⚙ Settings</b> in Character Recaller. Command: <code>/recaller</code></small>
        </div></div></div>
    `);
    $('#cm_open_recaller').on('click', openRecallerPanel);
    $('#cm_enabled').prop('checked', Boolean(s.enabled)).on('change', function () { s.enabled = $(this).prop('checked'); applyFloatingButtonVisibility(); saveSettingsDebounced(); if ($('#cr_floating_panel').hasClass('cr-open')) renderRecallerPanel(); });
    $('#cm_show_fab').prop('checked', Boolean(s.showFloatingButton)).on('change', function () { s.showFloatingButton = $(this).prop('checked'); applyFloatingButtonVisibility(); saveSettingsDebounced(); });
    $('#cm_missing_mode').val(s.missingMode).on('change', function () { s.missingMode = String($(this).val()); saveSettingsDebounced(); });
    setupFloatingLauncher(); addWandMenuButton();
});

import { deepClone } from './StateHelpers.js';

export const DEFAULT_STATUS_SCHEMAS = [
  { id: 'HP', name: 'HP', type: 'consumable', min: 0, max: 100, color: '#e74c3c', isLocked: false, isInject: true },
  { id: 'Fatigue', name: 'Fatigue', type: 'stacking', min: 0, max: 100, color: '#f39c12', isLocked: false, isInject: true },
  { id: 'Lv', name: 'Lv', type: 'integer', min: 1, max: 100, isLocked: false, isInject: true },
  { id: 'Condition', name: 'Condition', type: 'text', isLocked: false, isInject: true }
];

export const DEFAULT_SETTINGS = {
  enabled: true,
  theme: "default",
  updateMode: "merged",
  panelPosition: "left",
  contextMessageLimit: 4,
  showDeltaLog: true,
  keepAllBackups: false,
  maxBackupCount: 20,
  presets: [],
  characterSyncs: {},
  useCustomModel: false,
  customModel: "",
  customProviders: [],
  customAllowFallbacks: true,
  customColors: {
    bg: '#1a1a2e',
    accent: '#4a7ba7',
    text: '#ffffff',
    highlight: '#4a9eff',
    border: '#4a7ba7'
  }
};

export const DEFAULT_STATUS = { HP: 100, Fatigue: 0, Lv: 1, Condition: '' };

export const DEFAULT_WORLD_STATE = {
  date: '',
  time: '',
  location: '',
  weather: '',
  events: []
};

export const DEFAULT_WORLD_SCHEMA = {
  dateSelect: '1',
  dateCustom: 'yyyy-mm-dd',
  timeSelect: '1',
  timeCustom: '14:30',
  weatherSelect: '1',
  weatherCustom: 'Clear/Cloudy/Rain/Snow',
  locationSelect: '1',
  locationCustom: 'Current Location'
};

export const DEFAULT_GUIDE_PROMPTS = [
  { id: 'status', name: 'Update Status', prompt: 'status: Update existing stats from chat events (use exact names and bounds).', enabled: true },
  { id: 'profile', name: 'Update Profile', prompt: 'profile: Update unlocked narrative traits only (no numeric game stats).', enabled: true },
  { id: 'relations', name: 'Update Relations', prompt: 'relations: Update feelings/metrics. Use targetDescription/targetMetrics ONLY for minor NPCs without their own card.', enabled: true },
  { id: 'inventory', name: 'Update Inventory', prompt: 'inventory (player only): Add/update changed items. Non-currency qty 0 removes; currency qty 0 stays. Equipment null/"Empty" unequips.', enabled: true },
  { id: 'quests', name: 'Update Quests', prompt: 'quests (player only): Update quest progress using status "ACTIVE" or "COMPLETED".', enabled: true },
  { id: 'world_date', name: 'Update Date', prompt: 'World.date: Change ONLY if days explicitly passed.', enabled: true },
  { id: 'world_time', name: 'Update Time', prompt: 'World.time: Change ONLY if elapsed duration or explicit time is stated.', enabled: true },
  { id: 'world_weather', name: 'Update Weather', prompt: 'World.weather: Change ONLY if weather actually changed.', enabled: true },
  { id: 'world_location', name: 'Update Location', prompt: 'World.location: Change when characters move elsewhere.', enabled: true },
  { id: 'world_events', name: 'Update Events', prompt: 'World.events: Keep names consistent to update; add new ones; remove resolved ones with {"name":"...","deleted":true}.', enabled: true }
];

export const DEFAULT_PROFILE = { Race: '', Height: '', Appearance: '' };
export const DEFAULT_PROFILE_LOCKS = { Race: false, Height: false, Appearance: false };

export const DEFAULT_RELATIONS = {
  'Target Example': {
    text: '',
    isLocked: false,
    isInject: true,
    values: { 'Affection': { value: 0, min: -100, max: 100, colorNegative: '#e74c3c', colorPositive: '#2ecc71' } }
  }
};

export const createDefaultCharacter = ({ id = 'char_user', name = 'New', activePlayer = true } = {}) => {
  const isPlayer = Boolean(activePlayer);
  return {
    id,
    name,
    activePlayer: isPlayer,
    activeInjection: true,
    statusSchema: deepClone(DEFAULT_STATUS_SCHEMAS),
    status: deepClone(DEFAULT_STATUS),
    profile: isPlayer ? deepClone(DEFAULT_PROFILE) : {},
    profileLocks: isPlayer ? deepClone(DEFAULT_PROFILE_LOCKS) : {},
    profileInjects: {},
    inventory: isPlayer ? {
      equipIsLocked: false,
      equipIsInject: true,
      storageIsLocked: false,
      storageIsInject: true,
      equipmentLocks: {},
      storageLocks: {},
      equipment: { 'Right Hand': null, 'Left Hand': null },
      storage: { 'Backpack': [] }
    } : {
      equipIsLocked: false,
      equipIsInject: false,
      storageIsLocked: false,
      storageIsInject: false,
      equipmentLocks: {},
      storageLocks: {},
      equipment: {},
      storage: {}
    },
    quests: isPlayer ? {
      main: { name: '', desc: '' },
      sides: []
    } : {
      main: { name: '', desc: '' },
      sides: []
    },
    relations: isPlayer ? deepClone(DEFAULT_RELATIONS) : {}
  };
};

export const getDefaultCharacters = () => {
  return [createDefaultCharacter({ id: 'char_user', name: 'New', activePlayer: true })];
};

export const DEFAULT_ADD_CHAR_PROMPT = `Create a tracker profile for this NPC based on the chat log.
- status: ALL numeric/mechanical stats formatted as "value (type: integer, min: 0, max: 100)".
- profile: Text-only traits (Race, Gender, Height, Appearance, Personality, Background). No numbers/stats here.
- relations: Feelings/impressions (may include targetDescription/targetMetrics).
- Omit inventory and quests completely for NPCs.
Output ONLY the \`<!--RPG_TRACKER\` JSON block.`;

export const DEFAULT_ADD_PLAYER_CHAR_PROMPT = `Create a tracker profile for this player character based on the chat log.
- status: ALL numeric/mechanical stats formatted as "value (type: integer, min: 0, max: 100)".
- profile: Text-only traits (Race, Gender, Height, Appearance, Personality, Background). No numbers/stats here.
- inventory: Starting items using type "general" (quantity, desc), "currency" (quantity only), or "asset" (assetValue: {amount, currencyName}, desc). Equipped containers need isContainer: true and matching storageKey.
- quests: Initial main/side quests with status "ACTIVE".
Output ONLY the \`<!--RPG_TRACKER\` JSON block.`;

export const DEFAULT_CYOA_PROMPT = "CYOA Mode: End each response with concise interactive choices for the player.";
export const DEFAULT_WEATHER_PROMPT = "Dynamic Weather: Naturally reflect weather changes and atmospheric details in the scene.";
export const DEFAULT_WORLD_EVENTS_PROMPT = "World Events: Introduce relevant world events that shape the current situation.";

export const DEFAULT_PROMPT_HEADER_MERGED = `[RPG STATUS TRACKER]
Before your narrative reply, output a JSON DELTA PATCH inside \`<!--RPG_TRACKER\` ... \`-->\`.
The baseline reflects the state BEFORE this turn. Output ONLY changed fields using this layout:`;

export const DEFAULT_PROMPT_FOOTER_MERGED = `[TRACKER RULES]
- Delta only: Omit unchanged fields and empty objects. Output concrete values (no placeholders).
- Absolute numbers: Always output NEW final values (e.g. HP 100 → -15 becomes "HP": 85, NOT "-15").
- Strict scope: Update ONLY characters already in the baseline (plus "World") and ONLY existing status parameters. Never create new characters or stats.
- Locks & bounds: Respect Min/Max ranges and NEVER modify anything in '_lockedFields'.
- Concise text: Keep text values brief; date/time stay unchanged unless significant time explicitly passed.`;

export const DEFAULT_PROMPT_HEADER_SEP = `[RPG STATUS TRACKER]
Output ONLY a JSON DELTA PATCH inside \`<!--RPG_TRACKER\` ... \`-->\`.
The baseline reflects the state BEFORE recent chat events. Output ONLY changed fields using this layout:`;

export const DEFAULT_PROMPT_FOOTER_SEP = `[TRACKER RULES]
- Delta only: Omit unchanged fields and empty objects. If nothing changed, output {}.
- Absolute numbers: Always output NEW final values (e.g. HP 100 → -15 becomes "HP": 85, NOT "-15").
- Strict scope: Update ONLY characters already in the baseline (plus "World") and ONLY existing status parameters. Never create new characters or stats.
- Locks & bounds: Respect Min/Max ranges and NEVER modify anything in '_lockedFields'.
- Output ONLY the \`<!--RPG_TRACKER\` ... \`-->\` block. No prose, greetings, or commentary.`;

export const DEFAULT_READONLY_CONTEXT_HEADER = `[CURRENT RPG STATUS CONTEXT]
This state is the established reality of the scene. Reflect it naturally in your story.
- Do NOT output any JSON, HTML comments (<!--RPG_TRACKER...-->), or stat updates.
- Write your normal roleplay response only.`;

export const DEFAULT_OUTPUT_ENFORCER = `[OUTPUT MANDATE]
Start your response with:
<!--RPG_TRACKER
\`\`\`json
{ ... }
\`\`\`
-->
Then immediately write your normal roleplay narrative.`;

export const DEFAULT_OUTPUT_ENFORCER_SEP = `[OUTPUT MANDATE]
Output ONLY:
<!--RPG_TRACKER
\`\`\`json
{ ... }
\`\`\`
-->
Do NOT write any narrative, preamble, or commentary.`;

export const INJECTION_TARGETS = {
  SYSTEM: 'system',
  CHAT: 'chat'
};

export const DEFAULT_INJECTION_SETTINGS = {
  preset: 'optimized',
  modules: {
    rules_defs: {
      enabled: true,
      target: INJECTION_TARGETS.SYSTEM,
      depth: 0
    },
    status: {
      enabled: true,
      target: INJECTION_TARGETS.CHAT,
      depth: 1
    },
    addons_enforcer: {
      enabled: true,
      target: INJECTION_TARGETS.CHAT,
      depth: 0
    }
  }
};

/**
 * Normalizes injection settings and falls back any unsupported or legacy targets to module defaults.
 */
export function normalizeInjectionSettings(rawSettings) {
  const base = deepClone(DEFAULT_INJECTION_SETTINGS);
  if (!rawSettings || typeof rawSettings !== 'object') {
    return base;
  }

  const validTargets = new Set(Object.values(INJECTION_TARGETS));
  const rawModules = (rawSettings.modules && typeof rawSettings.modules === 'object') ? rawSettings.modules : {};
  const modules = {};

  Object.keys(base.modules).forEach(moduleKey => {
    const defaultMod = base.modules[moduleKey];
    const incomingMod = rawModules[moduleKey];

    if (!incomingMod || typeof incomingMod !== 'object') {
      modules[moduleKey] = defaultMod;
      return;
    }

    const target = validTargets.has(incomingMod.target) ? incomingMod.target : defaultMod.target;
    const parsedDepth = typeof incomingMod.depth === 'number' ? incomingMod.depth : parseInt(incomingMod.depth, 10);
    const depth = !isNaN(parsedDepth) ? Math.max(0, parsedDepth) : defaultMod.depth;

    modules[moduleKey] = {
      enabled: incomingMod.enabled !== false,
      target,
      depth
    };
  });

  return {
    preset: typeof rawSettings.preset === 'string' ? rawSettings.preset : base.preset,
    modules
  };
}

export const PROMPT_SETTING_KEYS = [
  'systemPromptHeader_merged',
  'systemPromptFooter_merged',
  'systemPrompt_readonly',
  'systemPromptHeader_separated',
  'systemPromptFooter_separated',
  'outputEnforcerPrompt',
  'outputEnforcerPrompt_separated',
  'injectionSettings',
  'guidePrompts',
  'worldSchema',
  'addons',
  'addCharPrompt',
  'addPlayerCharPrompt',
  'cyoaPrompt',
  'weatherPrompt',
  'worldEventsPrompt'
];

export const DEFAULT_PROMPT_SETTINGS = {
  systemPromptHeader_merged: DEFAULT_PROMPT_HEADER_MERGED,
  systemPromptFooter_merged: DEFAULT_PROMPT_FOOTER_MERGED,
  systemPrompt_readonly: DEFAULT_READONLY_CONTEXT_HEADER,
  systemPromptHeader_separated: DEFAULT_PROMPT_HEADER_SEP,
  systemPromptFooter_separated: DEFAULT_PROMPT_FOOTER_SEP,
  outputEnforcerPrompt: DEFAULT_OUTPUT_ENFORCER,
  outputEnforcerPrompt_separated: DEFAULT_OUTPUT_ENFORCER_SEP,
  injectionSettings: DEFAULT_INJECTION_SETTINGS,
  guidePrompts: DEFAULT_GUIDE_PROMPTS,
  worldSchema: DEFAULT_WORLD_SCHEMA,
  addons: { weather: false, worldEvents: false, cyoa: false },
  addCharPrompt: DEFAULT_ADD_CHAR_PROMPT,
  addPlayerCharPrompt: DEFAULT_ADD_PLAYER_CHAR_PROMPT,
  cyoaPrompt: DEFAULT_CYOA_PROMPT,
  weatherPrompt: DEFAULT_WEATHER_PROMPT,
  worldEventsPrompt: DEFAULT_WORLD_EVENTS_PROMPT
};

export const getDefaultPromptSettings = () => {
  return deepClone(DEFAULT_PROMPT_SETTINGS);
};

/**
 * Extracts prompt configuration keys from a source object.
 */
export function extractPromptSettings(source = {}) {
  if (!source || typeof source !== 'object') return {};
  const extracted = {};
  PROMPT_SETTING_KEYS.forEach(key => {
    if (source[key] !== undefined && source[key] !== null) {
      extracted[key] = key === 'injectionSettings'
        ? normalizeInjectionSettings(source[key])
        : deepClone(source[key]);
    }
  });
  return extracted;
}

/**
 * Strips prompt configuration keys from a target object to keep message snapshots compact.
 */
export function stripPromptSettings(data) {
  if (!data || typeof data !== 'object') return data;
  PROMPT_SETTING_KEYS.forEach(key => {
    delete data[key];
  });
  return data;
}

export const getInitialTrackerData = () => {
  return {
    characters: getDefaultCharacters(),
    worldState: deepClone(DEFAULT_WORLD_STATE),
    worldStateLocks: { date: false, time: false, location: false, weather: false },
    globalDefinitions: {}
  };
};
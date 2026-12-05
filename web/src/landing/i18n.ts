export { detectLang, persistLang, type Lang } from '../i18n-lang';

export const SECTION_IDS = ['hero', 'factions', 'lore', 'features', 'classes', 'world', 'start'] as const;

export type SectionId = (typeof SECTION_IDS)[number];

export const FEATURE_IDS = ['combat', 'flight', 'dungeons'] as const;
export type FeatureId = (typeof FEATURE_IDS)[number];

const copy = {
  brand: 'A2Core · Aion 2',
  tagline: 'Private fan server',
  navHome: 'Home',
  navFactions: 'Factions',
  navLore: 'Lore',
  navFeatures: 'Gameplay',
  navClasses: 'Classes',
  navWorld: 'World',
  navStart: 'How to start',
  navMenu: 'Menu',
  navSectionsAria: 'Sections',
  navCloseMenu: 'Close menu',
  ctaPlay: 'Start playing',
  ctaPlayShort: 'Play',
  ctaAccount: 'Sign in',
  scrollHint: 'Next section',
  loaderSubtitle: 'Aion 2 private shard',
  loaderAria: 'Loading',
  heroEyebrow: 'A2Core · non-commercial private fan server',
  heroTitle: 'Above the clouds',
  heroLead: 'Fly, fight and explore Atreia on the A2Core private shard — with the supported Steam client and no hosts edits.',
  factionsEyebrow: 'Two races · one war',
  factionsTitle: 'Choose your side',
  elyosName: 'Elyos',
  elyosTag: 'Guardians of the light',
  elyosBody: 'Radiant Daevas of the upper hemisphere, sworn to restore the Tower.',
  asmoName: 'Asmodians',
  asmoTag: 'Forged in shadow',
  asmoBody: 'Hardened survivors of the frozen dark, unbending and relentless.',
  loreEyebrow: 'Chronicles of Atreia',
  loreTitle: 'Lore',
  loreEras: [
    { id: 'tower', title: 'The fallen Tower', body: 'The Tower of Eternity shattered, scattering divine power across Atreia and splitting the world in two.' },
    { id: 'divide', title: 'Divided Atreia', body: 'Light and darkness tore the world apart. In the halves that remained, the Elyos and the Asmodians were born.' },
    { id: 'empyrean', title: 'Age of Daevas', body: 'Empyrean lords rose and fell, and mortals touched by the Aether ascended as winged Daevas.' },
    { id: 'dragon', title: 'Dragon lords', body: 'The Balaur dragon lords returned to claim Atreia, challenging both races at once.' },
    { id: 'today', title: 'Our private shard', body: 'A2Core is a private fan server — a place to explore, not official canon.' },
  ],
  featuresEyebrow: 'Gameplay',
  featuresTitle: 'Master the skies',
  features: {
    combat: { title: 'Combat', body: 'Skill rotations, staggers and aerial combos — fast action combat where positioning matters.' },
    flight: { title: 'Flight', body: 'Wings define traversal and battle. Glide between islands and take the fight into the air.' },
    dungeons: { title: 'Dungeons', body: 'Instanced challenges with real mechanics, bosses and group play.' },
  },
  classesEyebrow: 'Eight paths',
  classesTitle: 'Classes',
  worldEyebrow: 'Explore Atreia',
  worldTitle: 'World',
  worldElyos: 'Elysea',
  worldAsmo: 'Asmodae',
  elyosPlaces: ['Dawn Legion outpost', 'Verteron fields', 'Sanctum spires'],
  asmoPlaces: ['Bloodmarked haven', 'Altgard ridges', 'Necropolis gates'],
  statusTitle: 'Server status',
  statusOnline: 'Account service',
  statusReg: 'Registration',
  statusLauncher: 'Launcher',
  statusGame: 'Game world',
  statusPlayers: 'Online',
  open: 'Open',
  closed: 'Closed',
  available: 'Available',
  unavailable: 'Unavailable',
  online: 'Online',
  offline: 'Offline',
  loading: 'Checking…',
  heroStatusOpen: 'Registration open',
  heroStatusOnline: 'Server online',
  heroStatusOffline: 'Server offline',
  startEyebrow: 'Four steps',
  startTitle: 'How to start',
  steps: [
    { title: 'Create an account', body: 'Register on the account page while registration is open.' },
    { title: 'Download the launcher', body: 'Sign in and download A2Core Launcher for Windows.' },
    { title: 'Point to Steam', body: 'Select the folder where Steam installed Aion 2.' },
    { title: 'Launch and play', body: 'The launcher signs you in and starts the client.' },
  ],
  footerDisclaimer:
    'AION is a trademark of NCSOFT Corporation. A2Core is a non-commercial private fan server and is not affiliated with or endorsed by NCSOFT.',
  footerAccount: 'Account & launcher',
} as const;

export type Messages = typeof copy;

export function messages(_lang: 'en'): Messages {
  return copy;
}

export const CLASS_SLUGS = ['gladiator', 'templar', 'ranger', 'assassin', 'sorcerer', 'spiritmaster', 'cleric', 'chanter'] as const;

export const classes: readonly { name: string; role: string; blurb: string }[] = [
  { name: 'Gladiator', role: 'Melee DPS · off-tank', blurb: 'Heavy two-handed weapons and relentless front-line pressure.' },
  { name: 'Templar', role: 'Tank · protector', blurb: 'A shield-bearing bulwark who holds the line for the group.' },
  { name: 'Ranger', role: 'Ranged DPS', blurb: 'A mobile archer who controls the fight from a distance.' },
  { name: 'Assassin', role: 'Melee burst', blurb: 'Fast, precise strikes from the shadows.' },
  { name: 'Sorcerer', role: 'Magic DPS', blurb: 'Devastating elemental spells cast from range.' },
  { name: 'Spiritmaster', role: 'Summoner · magic DPS', blurb: 'Commands elemental spirits to fight at their side.' },
  { name: 'Cleric', role: 'Healer', blurb: 'Keeps allies alive and turns the tide of long fights.' },
  { name: 'Chanter', role: 'Support · melee', blurb: 'Mantras and staff strikes that empower the whole party.' },
];

export function navItems(t: Messages): { id: SectionId; label: string }[] {
  return [
    { id: 'hero', label: t.navHome },
    { id: 'factions', label: t.navFactions },
    { id: 'lore', label: t.navLore },
    { id: 'features', label: t.navFeatures },
    { id: 'classes', label: t.navClasses },
    { id: 'world', label: t.navWorld },
    { id: 'start', label: t.navStart },
  ];
}

// misc
export const THE_GRUMBLER = 'The Grumbler';
export const PHANTOM_MUSPAH = 'PHANTOM MUSPAH';
export const MUPHIN = 'MUPHIN';
export const GG = 'Grotesque Guardians';
export const DUSK = 'DUSK';
export const BRUTUS = 'BRUTUS';
export const DEMONIC_BRUTUS = 'DEMONIC BRUTUS';
export const TZKAL_ZUK = 'TZKAL-ZUK';
export const TZTOK_JAD = 'TZTOK-JAD';
export const GEMSTONE_CRAB = 'Gemstone Crab';
export const MOONS_OF_PERIL = 'Moons of Peril';
export const LUNAR_CHEST = 'Lunar Chest';
export const DELVE_KC = 'DELVE_KC';
export const COMBAT_ACHIEVEMENT = 'COMBAT_ACHIEVEMENT';
export const CLUE = 'CLUE';
export const LOOT = 'LOOT';
export const CHAT = 'CHAT';
export const EXTERNAL_PLUGIN = 'EXTERNAL_PLUGIN';
export const XP_MILESTONE = 'XP_MILESTONE';
export const DANSE = '<a:danseParty:1281063903933104160>';
export const DANSE_PARTY = '<a:danseParty:1281063903933104160>';
export const FISHH = '<:fishh:1285367875531575306>';
// Real display-case names for the tracked roster, keyed by the uppercase
// form used for case-insensitive matching elsewhere (the webhook allowlist
// check, the Hiscores poll roster). Hand-maintained alongside the roster
// itself - used so the Levels Board (sourced entirely from Hiscores, which
// only knows the uppercase query string) can still show real casing instead
// of all-caps.
export const PLAYER_DISPLAY_NAMES = {
  'LSX SWAP': 'LSx Swap',
  'PIGEON CAM': 'Pigeon Cam',
  'GOUT HAVER': 'Gout Haver',
  '6OUT': '6out',
  GLASSFACE: 'Glassface',
  Z4M: 'Z4M',
  'Z4M I': 'Z4M I',
  THEMILDEST1: 'themildest1',
  'FROSTYDAD': 'FrostyDad',
  'FROSTY DAD': 'Frosty Dad',
};
export const theBoys = Object.keys(PLAYER_DISPLAY_NAMES);
export const acceptedPayloads = [
  'KILL_COUNT',
  'CHAT',
  'COLLECTION',
  'PET',
  'LEVEL',
  'XP_MILESTONE',
  'COMBAT_ACHIEVEMENT',
  'CLUE',
  'LOOT',
  'DEATH',
  'EXTERNAL_PLUGIN',
];

// pets
export const PET = 'PET';
export const ALL_PETS = 71;

// levels
export const LEVEL = 'LEVEL';
export const MAX_TOTAL_LEVEL = 2376;
// Skill names exactly as Dink reports them in levelledSkills (24 x 99 = 2376)
export const SKILL_NAMES = [
  'Attack',
  'Defence',
  'Strength',
  'Hitpoints',
  'Ranged',
  'Prayer',
  'Magic',
  'Cooking',
  'Woodcutting',
  'Fletching',
  'Fishing',
  'Firemaking',
  'Crafting',
  'Smithing',
  'Mining',
  'Herblore',
  'Agility',
  'Thieving',
  'Slayer',
  'Farming',
  'Runecraft',
  'Hunter',
  'Construction',
  'Sailing',
];

// kill count
export const KILL_COUNT = 'KILL_COUNT';
export const specialKills = [
  'SOL HEREDIT',
  'TZKAL-ZUK',
  'TZTOK-JAD',
  'DEMONIC BRUTUS',
];
export const bossMap = new Map([
  ['TZKAL-ZUK', 5],
  ['SOL HEREDIT', 5],
  ['THEATRE OF BLOOD: HARD MODE', 10],
  ['CHAMBERS OF XERIC: CHALLENGE MODE', 10],
  ["PHOSANI'S NIGHTMARE", 25],
  ['THE NIGHTMARE', 25],
  ['CORPOREAL BEAST', 50],
  ['HERBIBOAR', 150],
  ['YAMA', 25],
  ['SKOTIZO', 5],
  ['DOOM OF MOKHAIOTL', 25],
  ['FRACTURED ARCHIVE', 10],
  ['GEMSTONE CRAB', 10],
  ['DEMONIC BRUTUS', 10],
  ['MOONS OF PERIL', 10],
  ['CORRUPTED HUNLLEF', 10],
  ['TEST', 1],
]);

// collection log
export const COLLECTION = 'COLLECTION';
/** @type {Record<string, string>} */
export const RANK_MAP = {
  BRONZE: '<:bronze_rank:1353119905750192209>',
  IRON: '<:iron_rank:1353119911643320390>',
  STEEL: '<:steel_rank:1353119914403172363>',
  BLACK: '<:black_rank:1353119904550883409>',
  MITHRIL: '<:mithril_rank:1352512785191538708>',
  ADAMANT: '<:adamant_rank:1353119902403137658>',
  RUNE: '<:rune_rank:1353119913115521228>',
  DRAGON: '<:dragon_rank:1353119907864121425>',
  GILDED: '<:gilded_rank:1353119909844095016>',
};

// deaths
export const DEATH = 'DEATH';

// loot
// Every Maggot egg variant shares the name "Maggot egg", so they're told apart
// by item id. Eggs are always posted, regardless of value. petRate is the pet
// chance for a single egg of that variant.
/** @type {Record<number, { name: string, petRate: string }>} */
export const MAGGOT_EGGS = {
  33665: { name: 'Maggot egg', petRate: '1/3,000' },
  33667: { name: 'Sickly maggot egg', petRate: '1/2,500' },
  33669: { name: 'Warm maggot egg', petRate: '1/1,250' },
  33671: { name: 'Pulsating maggot egg', petRate: '1/500' },
  33673: { name: 'Wriggling maggot egg', petRate: '1/10' },
  33675: { name: 'Writhing maggot egg', petRate: '1/2' },
};

// chat
export const PERSONAL_BEST = 'PERSONAL_BEST';
// extra.type of a CHAT payload sent from clan chat
export const CLAN_CHAT = 'CLAN_CHAT';
export const HALLOWED_SEPULCHRE = 'Hallowed Sepulchre';
export const GRAND_HALLOWED_COFFIN = 'Grand Hallowed Coffin';
export const THEATRE_OF_BLOOD_HM = 'Theatre of Blood: Hard Mode';
export const CHAT_MESSAGE_TYPES = {
  BIG_FISH: 'BIG_FISH',
  VESTIGE_DROP: 'VESTIGE_DROP',
  NEW_PERSONAL_BEST: 'NEW_PERSONAL_BEST',
  TOB_KIT: 'TOB_KIT',
  UNTRADEABLE_DROP: 'UNTRADEABLE_DROP',
  PURIFYING_SIGIL: 'PURIFYING_SIGIL',
  RAID_SPECIAL_LOOT: 'RAID_SPECIAL_LOOT',
  BARRACUDA_TRIAL_PB: 'BARRACUDA_TRIAL_PB',
  KINGDOM: 'KINGDOM',
  PRISON_OF_RAEUN_PB: 'PRISON_OF_RAEUN_PB',
};
// Region the "Lap duration" PB message must come from to count as Prison of Ræun
export const PRISON_OF_RAEUN_REGION = 10915;
export const ITEM_BOSS_MAP = {
  Ultor: 'Vardorvis',
  Bellator: 'The Whisperer',
  Magus: 'Duke Sucellus',
  Venator: 'The Leviathan',
  Purifying: 'Yama',
  Holy: 'Theatre of Blood: Hard Mode',
  Sanguine: 'Theatre of Blood: Hard Mode',
  Dust: 'Theatre of Blood: Hard Mode',
  Cabbage: 'Fractured Archive',
};
export const UNTRADEABLE_ITEMS = [
  'vestige',
  'Purifying sigil',
  'Holy ornament kit',
  'Sanguine ornament kit',
  'Sanguine dust',
];
// Approval (%) at or below which the Kingdom of Miscellania reminder fires.
export const KINGDOM_APPROVAL_THRESHOLD = 90;
// Coffer (coins) below which the reminder fires, regardless of approval.
export const KINGDOM_COFFER_THRESHOLD = 750_000;
// The game prints the approval line on every login/world hop, so a player is
// only re-pinged after this long (seconds). KV's minimum TTL is 60.
export const KINGDOM_REMINDER_COOLDOWN_SECONDS = 24 * 60 * 60;
export const CHAT_REGEX = {
  UNTRADEABLE_TEXT: /(?:Untradeable drop: |.+ received a drop: )(.+?)$/,
  VESTIGE_TEXT:
    /(?:Untradeable drop: |.+ received a drop: )(Ultor|Bellator|Magus|Venator) vestige/,
  OVERALL_TIME_TEXT:
    /Overall time: (\d{1,2}:\d{2}\.\d{2}) \(new personal best\)/,
  FLOOR_TIME_TEXT:
    /Floor ([1-5]) time: (\d{1,2}:\d{2}\.\d{2}) \(new personal best\)/,
  BIG_FISH: /You catch an enormous (.+)!/,
  TOB_KITS:
    /.+ found something special: (Holy ornament kit|Sanguine ornament kit|Sanguine dust)/,
  RAID_SPECIAL_LOOT: /^(.+?) received special loot from a raid: (.+?)\.?$/,
  BARRACUDA_TRIAL_TIME_TEXT:
    /^(.+?) has achieved a new (Tempor Tantrum|Jubbly Jive|Gwenith Glide) (Swordfish|Marlin|Shark) personal best: (\d{1,2}:\d{2}(?:\.\d{2})?)/,
  PRISON_OF_RAEUN_TIME_TEXT:
    /Lap duration: (\d{1,2}:\d{2}(?:\.\d{2})?) \(new personal best\)/,
  KINGDOM_TEXT:
    /Your Kingdom of Miscellania approval is (\d{1,3})%, and your coffer has ([\d,.]+[KMB]?) coins\./,
};
// Chat lines that name a *third party* (clan/public broadcasts - drop
// notifications, TOB kit finds, trial PBs), as opposed to private game
// messages like "You catch..." or Sepulchre's "(new personal best)" that
// never mention a name and are always about the local player. Used to drop
// anything not from theBoys before it reaches any chat sub-handler, since
// any tracked player's client can relay a broadcast about someone else.
export const CHAT_BROADCAST_ACHIEVER_PATTERNS = [
  /^(.+?) received a drop: /,
  /^(.+?) found something special: /,
  /^(.+?) received special loot from a raid: /,
  CHAT_REGEX.BARRACUDA_TRIAL_TIME_TEXT,
];
export const bigFishArr = [
  '[PLAYER] just wrangled a [FISH] bigger’n a damn johnboat—y’all better bring the grill and a tall tale ‘cause this one’s a whopper!',
  "Y’all ain't gonna believe this shit, but [PLAYER] just hauled in a [FISH] so big, I reckon it’s got its own zip code!",
  "[PLAYER] just hauled in a [FISH] so goddamn big, had to rassle it like a gator ‘fore gettin' it in the boat!",
  'This [FISH] was so damn big, [PLAYER] thought they was deep-sea fishin’ in a puddle!',
  'Got me a [FISH] so massive, it damn near yanked [PLAYER] clean out the boat ‘fore they wrassled it in!',
  'I swear on my grandpappy’s tackle box, [PLAYER] just caught a [FISH] so fuckin’ big it’s got its own weather system!',
  'Hooked a [FISH] so huge, [PLAYER] had to call in some poor bastard to help reel it in!',
  "This [FISH] ain't just big—it’s the kinda catch that makes [PLAYER] question what the hell is in this water!",
  'Took one look at this [FISH] and knew [PLAYER] was gonna need a bigger cooler… or maybe a damn U-Haul!',
  'If this [FISH] gets any bigger, [PLAYER] might as well start filin’ for land rights on the son of a bitch!',
  'Reeled in a [FISH] so fat, [PLAYER] thought they hooked a goddamn submarine!',
  '[PLAYER] tells no fish tale—this [FISH] coulda been a goddamn sea monster in another life!',
  'Caught a [FISH] so hefty, even the goddamn scales started sweatin’ when [PLAYER] weighed it!',
  'This [FISH] is so fuckin’ big, I reckon [PLAYER] might’ve hooked somethin’ straight outta Loch Ness!',
  '[PLAYER] hooked into a [FISH] so mean, I thought they was gonna end up on *its* dinner plate instead!',
  "Ain't no minnow—this [FISH] is so big, [PLAYER] is about to feed the whole damn county!",
  'This [FISH] was fightin’ so hard, [PLAYER] thought they’d hooked into the devil’s mean-ass brother!',
  '[PLAYER] had to argue with this [FISH] ‘fore it let ‘em reel it in—dern thing put up a better fight than my uncle’s goddamn divorce lawyer!',
  'If this [FISH] gets any bigger, [PLAYER]’s gonna have to start payin’ taxes on the bastard!',
  '[PLAYER] caught a [FISH] so big, we gotta mount it on the wall, tell stories, and name the son of a bitch!',
];

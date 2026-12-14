import {
  customBossNames,
  formatValue,
  formatLists,
  formatDate,
  runD1Write,
} from './helperFunctions';
import { LOOT, MAGGOT_EGGS } from '../constants';

const LOOT_THRESHOLD = 1_000_000;

/**
 * Upserts a player's lifetime loot total and weekly-top drop (see lootRecap.js
 * for the weekly reset). Retries once on a transient D1 failure - the write
 * is a single atomic UPSERT, so a retry can't double-count a drop.
 * @param {*} WEEKLY_RECAP_DB
 * @param {string} playername
 * @param {Array<{ name: string, quantity: number, priceEach: number, totalValue: number }>} qualifyingItems
 * @param {string} source
 */
async function recordLoot(
  WEEKLY_RECAP_DB,
  playername,
  qualifyingItems,
  source
) {
  const totalQualifyingValue = qualifyingItems.reduce(
    (sum, item) => sum + item.totalValue,
    0
  );
  const biggestItem = qualifyingItems.reduce((max, item) =>
    item.totalValue > max.totalValue ? item : max
  );

  await runD1Write(WEEKLY_RECAP_DB, {
    label: 'recordLoot',
    sql: `INSERT INTO loot_totals (playername, total_value, last_item_name, last_item_value, last_source, last_drop_date, weekly_top_item_name, weekly_top_item_value)
          VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?3, ?4)
          ON CONFLICT(playername) DO UPDATE SET
            total_value = total_value + ?2,
            last_item_name = ?3,
            last_item_value = ?4,
            last_source = ?5,
            last_drop_date = ?6,
            weekly_top_item_name = CASE
              WHEN weekly_top_item_value IS NULL OR ?4 > weekly_top_item_value THEN ?3
              ELSE weekly_top_item_name
            END,
            weekly_top_item_value = CASE
              WHEN weekly_top_item_value IS NULL OR ?4 > weekly_top_item_value THEN ?4
              ELSE weekly_top_item_value
            END`,
    values: [
      playername,
      totalQualifyingValue,
      biggestItem.name,
      biggestItem.totalValue,
      source,
      formatDate(),
    ],
  });
}

/**
 * Formats qualifying loot drops into a message and records them for the recap.
 * Drops over LOOT_THRESHOLD qualify, as do the eggs in MAGGOT_EGGS at any
 * value. Only drops over the threshold are recorded, so a cheap egg never
 * counts towards the recap.
 * @param {Map<{ ID: string, URL: string }, string>} msgMap
 * @param {Array<{ id?: number, quantity: number, priceEach: number, name: string, criteria?: string[], rarity?: string|null }>} items
 * @param {string} playerName
 * @param {string} source
 * @param {*} WEEKLY_RECAP_DB
 * @param {string} URL
 * @returns {Promise<Map<{ ID: string, URL: string }, string>|undefined>}
 */
async function lootHandler(
  msgMap,
  items,
  playerName,
  source,
  WEEKLY_RECAP_DB,
  URL
) {
  const validatedSource = customBossNames(source);

  const postedItems = items
    .map((item) => ({ ...item, totalValue: item.priceEach * item.quantity }))
    .filter(
      (item) => item.totalValue > LOOT_THRESHOLD || item.id in MAGGOT_EGGS
    );

  if (!postedItems.length) return;

  const boldedItems = postedItems.map((item) => {
    // Eggs show their variant name and no value
    const eggName = MAGGOT_EGGS[item.id];
    return eggName
      ? `**${item.quantity}x ${eggName}**`
      : `**${item.quantity}x ${item.name} ${formatValue(item.totalValue)}**`;
  });

  const msg = `**${playerName}** has received ${formatLists(
    boldedItems
  )} from **${validatedSource}!**`;

  msgMap.set({ ID: LOOT, URL }, msg);

  const valuableItems = postedItems.filter(
    (item) => item.totalValue > LOOT_THRESHOLD
  );

  if (valuableItems.length) {
    await recordLoot(
      WEEKLY_RECAP_DB,
      playerName,
      valuableItems,
      validatedSource
    );
  }

  return msgMap;
}

export default lootHandler;

import { describe, expect, it, vi } from 'vitest';
import lootHandler from '../core/lootHandler';

/** @param {Map<any, string>} msgMap */
function firstMessage(msgMap) {
  return [...msgMap.values()][0];
}

function makeStatement() {
  return {
    bind: vi.fn().mockReturnThis(),
    run: vi.fn().mockResolvedValue({ success: true }),
  };
}

/** @returns {*} */
function makeWeeklyRecapDb() {
  return { prepare: vi.fn().mockReturnValue(makeStatement()) };
}

describe('lootHandler', () => {
  it('only includes items above the 1,000,000 value threshold', async () => {
    const msgMap = new Map();
    await lootHandler(
      msgMap,
      [
        { name: 'Whip', quantity: 1, priceEach: 1_500_000 },
        { name: 'Bones', quantity: 1, priceEach: 100 },
      ],
      'Swap',
      'Man',
      makeWeeklyRecapDb(),
      'url'
    );
    const msg = firstMessage(msgMap);
    expect(msg).toContain('1x Whip');
    expect(msg).not.toContain('Bones');
  });

  it('applies customBossNames to the loot source', async () => {
    const msgMap = new Map();
    await lootHandler(
      msgMap,
      [{ name: 'Whip', quantity: 1, priceEach: 1_500_000 }],
      'Swap',
      'Phantom Muspah',
      makeWeeklyRecapDb(),
      'url'
    );
    expect(firstMessage(msgMap)).toContain('from **The Grumbler!**');
  });

  it('formats a single qualifying item with no conjunction', async () => {
    const msgMap = new Map();
    await lootHandler(
      msgMap,
      [{ name: 'Blood moon chestplate', quantity: 1, priceEach: 3_952_036 }],
      'Swap',
      'Blood moon',
      makeWeeklyRecapDb(),
      'url'
    );
    expect(firstMessage(msgMap)).toContain(
      '**Swap** has received **1x Blood moon chestplate (3.95M)** from'
    );
  });

  it('joins two qualifying items with "and"', async () => {
    const msgMap = new Map();
    await lootHandler(
      msgMap,
      [
        { name: 'Blood moon chestplate', quantity: 1, priceEach: 3_952_036 },
        { name: 'Eclipse moon tassets', quantity: 1, priceEach: 2_824_150 },
      ],
      'Swap',
      'Blood moon',
      makeWeeklyRecapDb(),
      'url'
    );
    expect(firstMessage(msgMap)).toContain(
      '**Swap** has received **1x Blood moon chestplate (3.95M)** and **1x Eclipse moon tassets (2.82M)** from'
    );
  });

  it('joins three qualifying items with an Oxford comma and "and"', async () => {
    const msgMap = new Map();
    await lootHandler(
      msgMap,
      [
        { name: 'Blood moon chestplate', quantity: 1, priceEach: 3_952_036 },
        { name: 'Eclipse moon tassets', quantity: 1, priceEach: 2_824_150 },
        { name: 'Blue moon spear', quantity: 1, priceEach: 1_200_000 },
      ],
      'Swap',
      'Blood moon',
      makeWeeklyRecapDb(),
      'url'
    );
    expect(firstMessage(msgMap)).toContain(
      '**Swap** has received **1x Blood moon chestplate (3.95M)**, **1x Eclipse moon tassets (2.82M)**, and **1x Blue moon spear (1.20M)** from'
    );
  });

  it('joins four or more qualifying items with commas and a trailing "and"', async () => {
    const msgMap = new Map();
    await lootHandler(
      msgMap,
      [
        { name: 'Blood moon chestplate', quantity: 1, priceEach: 3_952_036 },
        { name: 'Eclipse moon tassets', quantity: 1, priceEach: 2_824_150 },
        { name: 'Blue moon spear', quantity: 1, priceEach: 1_200_000 },
        { name: 'Dual macuahuitl', quantity: 1, priceEach: 50_000_000 },
      ],
      'Swap',
      'Blood moon',
      makeWeeklyRecapDb(),
      'url'
    );
    expect(firstMessage(msgMap)).toContain(
      '**Swap** has received **1x Blood moon chestplate (3.95M)**, **1x Eclipse moon tassets (2.82M)**, **1x Blue moon spear (1.20M)**, and **1x Dual macuahuitl (50M)** from'
    );
  });

  it('does not set a message or touch D1 when no items clear the threshold', async () => {
    const msgMap = new Map();
    const WEEKLY_RECAP_DB = makeWeeklyRecapDb();
    const result = await lootHandler(
      msgMap,
      [{ name: 'Bones', quantity: 1, priceEach: 100 }],
      'Swap',
      'Man',
      WEEKLY_RECAP_DB,
      'url'
    );
    expect(result).toBeUndefined();
    expect(msgMap.size).toBe(0);
    expect(WEEKLY_RECAP_DB.prepare).not.toHaveBeenCalled();
  });

  it('records the summed qualifying value and the highest-value item in D1', async () => {
    const msgMap = new Map();
    const WEEKLY_RECAP_DB = makeWeeklyRecapDb();
    await lootHandler(
      msgMap,
      [
        { name: 'Blood moon chestplate', quantity: 1, priceEach: 3_952_036 },
        { name: 'Eclipse moon tassets', quantity: 1, priceEach: 2_824_150 },
        { name: 'Bones', quantity: 1, priceEach: 100 },
      ],
      'Swap',
      'Blood moon',
      WEEKLY_RECAP_DB,
      'url'
    );

    expect(WEEKLY_RECAP_DB.prepare).toHaveBeenCalledTimes(1);
    expect(WEEKLY_RECAP_DB.prepare.mock.calls[0][0]).toContain(
      'INSERT INTO loot_totals'
    );
    expect(WEEKLY_RECAP_DB.prepare.mock.calls[0][0]).toContain(
      'weekly_top_item_value'
    );
    const statement = WEEKLY_RECAP_DB.prepare.mock.results[0].value;
    expect(statement.bind).toHaveBeenCalledWith(
      'Swap',
      3_952_036 + 2_824_150,
      'Blood moon chestplate',
      3_952_036,
      'Blood moon',
      expect.any(String)
    );
  });

  it('retries once and still records the drop after one transient D1 failure', async () => {
    const msgMap = new Map();
    const run = vi
      .fn()
      .mockRejectedValueOnce(new Error('D1 error'))
      .mockResolvedValueOnce({ success: true });
    const WEEKLY_RECAP_DB = {
      prepare: vi.fn().mockReturnValue({ bind: vi.fn().mockReturnThis(), run }),
    };

    await lootHandler(
      msgMap,
      [{ name: 'Whip', quantity: 1, priceEach: 1_500_000 }],
      'Swap',
      'Man',
      WEEKLY_RECAP_DB,
      'url'
    );

    expect(run).toHaveBeenCalledTimes(2);
    expect(firstMessage(msgMap)).toContain('has received **1x Whip');
  });

  it('does not crash when D1 write fails on both the original attempt and the retry', async () => {
    const msgMap = new Map();
    const run = vi.fn().mockRejectedValue(new Error('D1 error'));
    const WEEKLY_RECAP_DB = {
      prepare: vi.fn().mockReturnValue({ bind: vi.fn().mockReturnThis(), run }),
    };

    await lootHandler(
      msgMap,
      [{ name: 'Whip', quantity: 1, priceEach: 1_500_000 }],
      'Swap',
      'Man',
      WEEKLY_RECAP_DB,
      'url'
    );

    expect(run).toHaveBeenCalledTimes(2);
    expect(firstMessage(msgMap)).toContain('has received **1x Whip');
  });

  it('logs a ready-to-run fix when D1 write fails on both attempts', async () => {
    const consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {});
    const msgMap = new Map();
    const run = vi.fn().mockRejectedValue(new Error('D1 error'));
    const WEEKLY_RECAP_DB = {
      prepare: vi.fn().mockReturnValue({ bind: vi.fn().mockReturnThis(), run }),
    };

    await lootHandler(
      msgMap,
      [{ name: 'Whip', quantity: 1, priceEach: 1_500_000 }],
      'Swap',
      'Man',
      WEEKLY_RECAP_DB,
      'url'
    );

    const [logMessage] = consoleSpy.mock.calls[0];
    expect(logMessage).toContain('recordLoot FAILED after retry');
    expect(logMessage).toContain(
      "VALUES ('Swap', 1500000, 'Whip', 1500000, 'Man'"
    );
    expect(logMessage).toContain('total_value = total_value + 1500000');
    consoleSpy.mockRestore();
  });

  it("escapes a single quote in the player's name in the fix-it SQL", async () => {
    const consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {});
    const msgMap = new Map();
    const run = vi.fn().mockRejectedValue(new Error('D1 error'));
    const WEEKLY_RECAP_DB = {
      prepare: vi.fn().mockReturnValue({ bind: vi.fn().mockReturnThis(), run }),
    };

    await lootHandler(
      msgMap,
      [{ name: 'Whip', quantity: 1, priceEach: 1_500_000 }],
      "O'Brien",
      'Man',
      WEEKLY_RECAP_DB,
      'url'
    );

    const [logMessage] = consoleSpy.mock.calls[0];
    expect(logMessage).toContain("VALUES ('O''Brien'");
    consoleSpy.mockRestore();
  });

  it.each([
    [33671, 'Pulsating maggot egg'],
    [33673, 'Wriggling maggot egg'],
    [33675, 'Writhing maggot egg'],
  ])('posts egg %i as %s without recording it', async (id, label) => {
    const msgMap = new Map();
    const WEEKLY_RECAP_DB = makeWeeklyRecapDb();
    await lootHandler(
      msgMap,
      [{ id, name: 'Maggot egg', quantity: 1, priceEach: 0 }],
      'Swap',
      'Maggot King',
      WEEKLY_RECAP_DB,
      'url'
    );

    expect(firstMessage(msgMap)).toBe(
      `**Swap** has received **1x ${label}** from **Maggot King!**`
    );
    expect(WEEKLY_RECAP_DB.prepare).not.toHaveBeenCalled();
  });

  it.each([33665, 33667, 33669])('ignores egg %i', async (id) => {
    const msgMap = new Map();
    const WEEKLY_RECAP_DB = makeWeeklyRecapDb();
    await lootHandler(
      msgMap,
      [{ id, name: 'Maggot egg', quantity: 1, priceEach: 0 }],
      'Swap',
      'Maggot King',
      WEEKLY_RECAP_DB,
      'url'
    );

    expect(msgMap.size).toBe(0);
    expect(WEEKLY_RECAP_DB.prepare).not.toHaveBeenCalled();
  });

  it('posts an egg with a valuable drop but records only the valuable drop', async () => {
    const msgMap = new Map();
    const WEEKLY_RECAP_DB = makeWeeklyRecapDb();
    await lootHandler(
      msgMap,
      [
        { id: 33673, name: 'Maggot egg', quantity: 1, priceEach: 0 },
        { id: 4151, name: 'Whip', quantity: 1, priceEach: 1_500_000 },
      ],
      'Swap',
      'Maggot King',
      WEEKLY_RECAP_DB,
      'url'
    );

    expect(firstMessage(msgMap)).toContain(
      '**1x Wriggling maggot egg** and **1x Whip (1.50M)**'
    );
    const statement = WEEKLY_RECAP_DB.prepare.mock.results[0].value;
    expect(statement.bind).toHaveBeenCalledWith(
      'Swap',
      1_500_000,
      'Whip',
      1_500_000,
      'Maggot King',
      expect.any(String)
    );
  });
});

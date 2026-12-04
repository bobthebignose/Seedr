import { describe, it, expect } from 'vitest';
import { setCompleted } from '@src/engine/completion.js';
import { resetForSession } from '@src/engine/session.js';
import { makeManagedTorrent } from '@tests/helpers/fixtures.js';
import { createTestManager } from '@tests/helpers/seed-manager.js';

describe('setCompleted', () => {
  it('stamps the moment a torrent first completes and keeps it on later calls', () => {
    const torrent = makeManagedTorrent('a');

    expect(setCompleted(torrent, true, 1000)).toBe(true);
    expect(setCompleted(torrent, true, 5000)).toBe(false);

    expect(torrent.completed).toBe(true);
    expect(torrent.seedState.completedAt).toBe(1000);
  });

  it('forgets the timestamp when the torrent is no longer complete', () => {
    const torrent = makeManagedTorrent('a');
    setCompleted(torrent, true, 1000);

    expect(setCompleted(torrent, false)).toBe(true);

    expect(torrent.completed).toBe(false);
    expect(torrent.seedState.completedAt).toBeUndefined();
  });
});

describe('completion across sessions and config changes', () => {
  it('keeps the persisted completion time when a new session starts', () => {
    const ctx = createTestManager({ uploadRatioTarget: 1 });
    const torrent = makeManagedTorrent('a');
    torrent.seedState.uploaded = 1000;
    torrent.seedState.completedAt = 1234;
    ctx.torrents.set(torrent.seedState.infoHash, torrent);

    resetForSession(ctx);

    expect(torrent.completed).toBe(true);
    expect(torrent.seedState.completedAt).toBe(1234);
  });

  it('clears the completion time when a higher ratio target un-completes the torrent', async () => {
    const ctx = createTestManager({ uploadRatioTarget: 1 });
    const torrent = makeManagedTorrent('a', { completed: true });
    torrent.seedState.uploaded = 1000;
    torrent.seedState.completedAt = 1234;
    ctx.torrents.set(torrent.seedState.infoHash, torrent);
    ctx.rebalanceActiveTorrents = () => {};

    await ctx.updateConfig({ uploadRatioTarget: 2 });

    expect(torrent.completed).toBe(false);
    expect(torrent.seedState.completedAt).toBeUndefined();
  });
});

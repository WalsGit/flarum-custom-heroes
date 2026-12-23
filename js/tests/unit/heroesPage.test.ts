import app from 'flarum/admin/app';
import { jest } from '@jest/globals';
import HeroesPage from '../../src/admin/components/HeroesPage';

// Missing from jsdom.
globalThis.structuredClone ??= ((value: unknown) => JSON.parse(JSON.stringify(value))) as typeof structuredClone;

/** The page on the default hero, with an unsaved change. */
function dirtyPage(answer: boolean) {
  app.translator.trans = ((key: string) => key) as typeof app.translator.trans;
  app.confirm = jest.fn(async () => answer) as typeof app.confirm;
  m.redraw = jest.fn() as unknown as typeof m.redraw;

  const page = new HeroesPage();
  page.configs = { discussion: { height: { preset: 's' } } };
  page.load('global');
  page.draft = { height: { preset: 'l' } };
  page.save = jest.fn() as typeof page.save;

  return page;
}

describe('HeroesPage.select', () => {
  it('keeps the target and the draft until the admin confirms', async () => {
    const page = dirtyPage(true);
    const selected = page.select('discussion');

    expect(page.key).toBe('global');
    expect(page.draft).toEqual({ height: { preset: 'l' } });

    await selected;

    expect(page.key).toBe('discussion');
    expect(page.draft).toEqual({ height: { preset: 's' } });
  });

  it('keeps the target and the draft when the admin cancels', async () => {
    const page = dirtyPage(false);
    await page.select('discussion');

    expect(page.key).toBe('global');
    expect(page.draft).toEqual({ height: { preset: 'l' } });
  });

  it('does not ask without unsaved changes', async () => {
    const page = dirtyPage(false);
    page.draft = {};
    await page.select('discussion');

    expect(app.confirm).not.toHaveBeenCalled();
    expect(page.key).toBe('discussion');
  });
});

describe('HeroesPage.reset', () => {
  it('removes the settings only once the admin confirms', async () => {
    const cancelled = dirtyPage(false);
    await cancelled.reset();
    expect(cancelled.save).not.toHaveBeenCalled();

    const confirmed = dirtyPage(true);
    await confirmed.reset();
    expect(confirmed.save).toHaveBeenCalledWith({});
  });
});

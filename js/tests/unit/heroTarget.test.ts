import type Hero from 'flarum/forum/components/Hero';
import { heroTarget } from '../../src/forum/heroTarget';

/** A hero of an optional extension, known by its class names only. */
const hero = (className: string) => ({ className: () => className, attrs: {} } as unknown as Hero);

describe('heroTarget', () => {
  it('customizes the hero of the messages page', () => {
    expect(heroTarget(hero('MessagesPageHero'))).toEqual({ scope: 'messages', scopeId: null });
  });

  it('leaves the header of an open conversation as it is', () => {
    expect(heroTarget(hero('MessagesPageHero MessagesPageHero--dialog'))).toBeNull();
    expect(heroTarget(hero('MessagesPageHero MessagesPageHero--dialog MessagesPageHero--group'))).toBeNull();
  });

  it('gives the heroes of unknown extensions to `other`', () => {
    expect(heroTarget(hero('BookmarksPageHero'))).toEqual({ scope: 'other', scopeId: null });
  });
});

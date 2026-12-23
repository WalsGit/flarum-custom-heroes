import app from 'flarum/admin/app';
import type Mithril from 'mithril';
import { previewHero } from '../../src/admin/components/HeroPreview';

/** The preview of the hero of a tag, rendered in the page. */
function tagPreview(attributes: Record<string, string | null>, icon: string | null): HTMLElement {
  const tag = { id: () => '1', attribute: (name: string) => attributes[name], icon: () => icon, data: {} };

  app.forum = { attribute: () => ({ assetsUrl: '', configs: {} }) } as unknown as typeof app.forum;
  app.store.getById = (() => tag) as unknown as typeof app.store.getById;

  const root = document.createElement('div');
  m.render(root, previewHero({ configs: {}, target: 'tag:1', chain: ['global', 'tag', 'tag:1'] }, false) as Mithril.Children);

  return root;
}

describe('previewHero of a tag', () => {
  it('has a text that contrasts with the color of the tag, like on the forum', () => {
    const classes = (color: string) => tagPreview({ name: 'Tag', color }, null).querySelector('.Hero')!.classList;

    expect(classes('#ddfa05')).toContain('text-contrast--dark');
    expect(classes('#0040ff')).toContain('text-contrast--light');
  });

  it('leaves the text of a tag without a color as it is', () => {
    expect(tagPreview({ name: 'Tag', color: null }, null).querySelector('[class*="text-contrast"]')).toBeNull();
  });

  it('shows the uploaded icon image, even without an icon class', () => {
    // What `icon()` returns in Flarum 2.1 when the `icon` attribute is empty.
    const title = tagPreview({ name: 'Tag', icon: null }, 'IconImage IconImage--1 IconImage--only').querySelector('.Hero-title')!;

    expect(title.querySelector('i')!.className).toBe('IconImage IconImage--1 IconImage--only');
  });
});

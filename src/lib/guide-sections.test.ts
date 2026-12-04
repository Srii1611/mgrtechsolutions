import { describe, expect, it } from 'vitest';
import { guideSections } from './guide-sections';
import { getAllPosts } from './blog';

const h = (text: string, depth: 2 | 3 = 2) => ({ depth, text });

describe('guideSections', () => {
  it('keeps the first three top-level sections in order', () => {
    const out = guideSections([h('One'), h('Sub', 3), h('Two'), h('Three'), h('Four')]);
    expect(out.sections).toEqual(['One', 'Two', 'Three']);
    expect(out.total).toBe(4);
  });

  it('drops wrap-up sections and numbered prefixes', () => {
    const out = guideSections([
      h('Mistake 1: Ignoring reviews'),
      h('The Bottom Line'),
      h('Step 2. Ask every customer'),
      h('3. Reply within five minutes'),
    ]);
    expect(out.sections).toEqual(['Ignoring reviews', 'Ask every customer', 'Reply within five minutes']);
  });

  it('gives every published post at least two sections to show', () => {
    const thin = getAllPosts().filter((p) => guideSections(p.headings).sections.length < 2).map((p) => p.slug);
    expect(thin).toEqual([]);
  });
});

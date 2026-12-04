import { describe, expect, it } from 'vitest';
import { FEATURED_SLUGS } from './blog-featured';
import { getPost } from '@/lib/blog';

describe('blog featured picks', () => {
  it('are three live posts', () => {
    expect(FEATURED_SLUGS).toHaveLength(3);
    expect(FEATURED_SLUGS.filter((s) => !getPost(s))).toEqual([]);
  });
});

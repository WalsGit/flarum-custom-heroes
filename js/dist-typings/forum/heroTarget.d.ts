import type Hero from 'flarum/forum/components/Hero';
import type { HeroScope } from '../common/types';
export interface HeroTarget {
    scope: HeroScope;
    scopeId: string | null;
    /** A child tag's parent, which it inherits from. */
    parentId?: string | null;
    /** Discussions: the tag whose hero they can use (`tagHero`). */
    tagId?: string | null;
}
/**
 * Tells which config scope a hero belongs to, or null for a hero that is never
 * customized. The heroes of the other extensions all belong to `other`.
 */
export declare function heroTarget(hero: Hero): HeroTarget | null;

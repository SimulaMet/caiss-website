import {defineCollection} from 'astro:content';
import {glob} from 'astro/loaders';
import {z} from 'astro/zod';
const people=defineCollection({
 loader:glob({pattern:'*.md',base:'src/content/people'}),
 schema:z.object({name:z.string(),role:z.string(),group:z.string(),alias:z.string().optional()})
});
const publications=defineCollection({
 loader:glob({pattern:'*.mdx',base:'src/content/publications'}),
 schema:z.object({title:z.string(),authors:z.array(z.string()),date:z.string(),doi:z.string(),kind:z.string(),interactive:z.boolean().default(false)})
});
export const collections={people,publications};

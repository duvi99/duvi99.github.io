import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Articles: the posts you write from the admin portal.
const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    category: z.string().default('Research'),
    tags: z.array(z.string()).default([]),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

// Research projects.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    status: z.enum(['Ongoing', 'Completed', 'Planned']).default('Ongoing'),
    period: z.string().optional(),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    tags: z.array(z.string()).default([]),
    order: z.number().default(0),
  }),
});

// Publications: one small YAML file per paper, talk or poster.
const publications = defineCollection({
  loader: glob({ pattern: '**/*.{yml,yaml}', base: './src/content/publications' }),
  schema: z.object({
    title: z.string(),
    authors: z.string(),
    venue: z.string(),
    year: z.number(),
    type: z.enum(['Journal article', 'Conference paper', 'Poster', 'Talk', 'Preprint', 'Thesis', 'Other']).default('Journal article'),
    doi: z.string().optional(),
    pdf: z.string().optional(),
    link: z.string().optional(),
    code: z.string().optional(),
    placeholder: z.boolean().default(false),
  }),
});

export const collections = { articles, projects, publications };

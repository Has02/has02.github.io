import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const work = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
	schema: z.object({
		title: z.string(),
		org: z.string(),
		role: z.string(),
		start: z.string(),
		end: z.string().optional(),
		current: z.boolean().default(false),
		category: z.enum(['full-time', 'extracurricular']).default('full-time'),
		order: z.number(),
		logo: z.string().optional(),
		tags: z.array(z.string()).default([]),
	}),
});

const projects = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
	schema: z.object({
		title: z.string(),
		year: z.string().optional(),
		featured: z.boolean().default(false),
		order: z.number(),
		tags: z.array(z.string()).default([]),
		link: z.string().url().optional(),
		repo: z.string().url().optional(),
		image: z.string().optional(),
		images: z.array(z.string()).default([]),
		youtube: z.array(z.string().url()).default([]),
		attachments: z
			.array(
				z.object({
					label: z.string(),
					href: z.string(),
				}),
			)
			.default([]),
		links: z
			.array(
				z.object({
					label: z.string(),
					url: z.string().url(),
				}),
			)
			.default([]),
	}),
});

const blog = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
	schema: z.object({
		title: z.string(),
		description: z.string().default(''),
		pubDate: z.coerce.date(),
		tags: z.array(z.string()).default([]),
		draft: z.boolean().default(false),
	}),
});

export const collections = { work, projects, blog };

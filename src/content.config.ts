import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { ICON_NAMES } from './lib/icon-names';

/** 24-hour time in quotes, e.g. "18:00" */
const time = z
  .string()
  .regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Use a 24-hour time in quotes, for example "18:00"');
const icon = z.enum(ICON_NAMES);
const facts = z.array(z.strictObject({ label: z.string(), value: z.string() })).default([]);
const link = z.strictObject({ label: z.string(), url: z.url() });
const order = z.number().int().positive();

/** Markdown texts: src/content/<name>/<lang>/<slug>.md. The same slug in every language is the same page. */
const markdown = (name: string) =>
  glob({ base: `./src/content/${name}`, pattern: ['{en,ru,uk}/*.md'] });
/** Page texts: src/content/<name>/<lang>.yml */
const yaml = (name: string) => glob({ base: `./src/content/${name}`, pattern: '*.yml' });

const events = defineCollection({
  loader: markdown('events'),
  schema: ({ image }) =>
    z
      .strictObject({
        title: z.string().min(1),
        /** First day, e.g. 2027-01-15 */
        date: z.date(),
        /** Last day, only for events of several days */
        endDate: z.date().optional(),
        time: time.optional(),
        place: z.string().optional(),
        /** One line for the list on the home page */
        summary: z.string().optional(),
        /** Extra rows of the event page, e.g. ages or cost */
        facts,
        button: link.optional(),
        /** true takes the event off the home page; its own page stays, so old links work */
        hidden: z.boolean().default(false),
        image: image().optional(),
        imageAlt: z.string().optional(),
        /** true puts the image above the text; otherwise it is below */
        imageFirst: z.boolean().default(false),
        /** Photo gallery under the text: file name in src/content/galleries/ */
        gallery: reference('galleries').optional(),
        /** Set when the text below stays in its original language: shows "Available only in …" */
        bodyLang: z.enum(['en', 'ru', 'uk']).optional(),
      })
      .refine((event) => !event.endDate || event.endDate > event.date, {
        path: ['endDate'],
        error: 'endDate must be after date',
      })
      .refine((event) => !event.image || event.imageAlt, {
        path: ['imageAlt'],
        error: 'Describe the image in imageAlt for people who cannot see it',
      }),
});

const ministries = defineCollection({
  loader: markdown('ministries'),
  schema: ({ image }) =>
    z.strictObject({
      title: z.string(),
      lead: z.string(),
      order,
      icon,
      /** Text of the card on the home page */
      card: z.string(),
      facts,
      /** Rows with icons above the text */
      help: z.array(z.strictObject({ icon, text: z.string() })).default([]),
      /** One line under the rows */
      helpNote: z.string().optional(),
      photos: z
        .array(
          z.strictObject({
            image: image(),
            alt: z.string().min(1),
            title: z.string().optional(),
            text: z.string().optional(),
          }),
        )
        .default([]),
      /** YouTube videos: the id is the last part of the video's address */
      videos: z.array(z.strictObject({ id: z.string(), title: z.string() })).default([]),
      link: link.optional(),
      /** Text of a button that leads to the church's phone and email */
      contactLabel: z.string().optional(),
    }),
});

const articles = defineCollection({
  loader: markdown('articles'),
  schema: z.strictObject({
    title: z.string(),
    lead: z.string(),
    order,
    /** Text in the carousel on the home page, when it differs from the lead */
    card: z.string().optional(),
    /** true shows every paragraph as a large statement */
    statements: z.boolean().default(false),
  }),
});

const policies = defineCollection({
  loader: markdown('policies'),
  schema: z.strictObject({
    title: z.string(),
    lead: z.string(),
    order,
    /** Date of the last change, shown on the page */
    updated: z.date(),
    /** true shows "Draft, to be approved by the pastor" */
    draft: z.boolean().default(false),
  }),
});

const about = defineCollection({
  loader: markdown('about'),
  schema: ({ image }) =>
    z.strictObject({
      title: z.string(),
      order,
      image: image(),
      alt: z.string().min(1),
      portrait: z.boolean().default(false),
    }),
});

const home = defineCollection({
  loader: yaml('home'),
  schema: z.strictObject({
    mission: z.array(z.string()),
    sundayTitle: z.string(),
    sunday: z.array(z.strictObject({ time, what: z.string() })),
    sundayNote: z.string(),
    sermonTitle: z.string(),
    sermonText: z.string(),
    aboutTitle: z.string(),
    aboutLead: z.string(),
    aboutLeadMore: z.string(),
    aboutText: z.string(),
    values: z.array(z.string()),
    valuesTitle: z.string(),
    visitTitle: z.string(),
    ministriesTitle: z.string(),
    ministriesText: z.string(),
    faithTitle: z.string(),
    helpTitle: z.string(),
    help: z.array(z.string()),
  }),
});

const area = z.strictObject({ icon, title: z.string(), text: z.string() });
const welcome = defineCollection({
  loader: yaml('welcome'),
  schema: z.strictObject({
    title: z.string(),
    lead: z.string(),
    weekTitle: z.string(),
    weekNote: z.string(),
    week: z.array(
      z.strictObject({
        day: z.string(),
        items: z.array(z.strictObject({ time, what: z.string(), note: z.string().optional() })),
      }),
    ),
    firstSundayTitle: z.string(),
    firstSunday: z.array(area),
    lifeTitle: z.string(),
    life: z.array(area),
    questionsTitle: z.string(),
    /** true shows "Draft answers, to be approved by the pastor" */
    questionsDraft: z.boolean().default(false),
    questions: z.array(z.strictObject({ question: z.string(), answer: z.string() })),
  }),
});

const galleries = defineCollection({
  loader: yaml('galleries'),
  schema: ({ image }) =>
    z.strictObject({
      title: z.strictObject({ en: z.string(), ru: z.string(), uk: z.string() }),
      /** Photos of children need a parent's consent */
      photos: z.array(
        z.strictObject({ image: image(), en: z.string(), ru: z.string(), uk: z.string() }),
      ),
    }),
});

export const collections = {
  events,
  ministries,
  articles,
  policies,
  about,
  home,
  welcome,
  galleries,
};

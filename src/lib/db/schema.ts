import { pgTable, uuid, varchar, timestamp, decimal, boolean, text, date, time } from 'drizzle-orm/pg-core';

export const matchs = pgTable('matchs', {
  id: uuid('id').primaryKey().defaultRandom(),
  date: date('date').notNull(),
  heure: time('heure').notNull(),
  championnat: varchar('championnat', { length: 100 }).notNull(),
  equipeDom: varchar('equipe_dom', { length: 100 }).notNull(),
  equipeExt: varchar('equipe_ext', { length: 100 }).notNull(),
  statut: varchar('statut', { length: 20 }).default('pre_match'),
  fichierTxt: text('fichier_txt'),
  scrapingTermine: boolean('scraping_termine').default(false),
  createdAt: timestamp('created_at').defaultNow(),
});

export const values = pgTable('values', {
  id: uuid('id').primaryKey().defaultRandom(),
  matchId: uuid('match_id').references(() => matchs.id, { onDelete: 'cascade' }),
  marche: varchar('marche', { length: 100 }).notNull(),
  pari: varchar('pari', { length: 200 }).notNull(),
  cote: decimal('cote', { precision: 5, scale: 2 }).notNull(),
  edge: decimal('edge', { precision: 5, scale: 2 }),
  niveauRisque: varchar('niveau_risque', { length: 10 }),
  resultat: varchar('resultat', { length: 10 }),
  createdAt: timestamp('created_at').defaultNow(),
});

export const coupons = pgTable('coupons', {
  id: uuid('id').primaryKey().defaultRandom(),
  date: date('date').notNull(),
  code1xbet: text('code_1xbet'),
  valuesIds: uuid('values_ids').array().notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  role: varchar('role', { length: 10 }).default('client'),
  nom: varchar('nom', { length: 100 }),
  email: varchar('email', { length: 255 }).unique().notNull(),
  emailVerified: timestamp('email_verified'),
  image: varchar('image', { length: 255 }),
  createdAt: timestamp('created_at').defaultNow(),
});
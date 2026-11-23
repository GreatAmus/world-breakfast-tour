// Labels for the Stats page, plus stats for posts written before these fields existed.
// New posts should put category, flavor, effort, overnight, adults, and kids in their own frontmatter instead.
// A value in a post's frontmatter always wins over the backfill below.

export const categories = {
  'fried-dough': 'Fried dough',
  bread: 'Bread and flatbread',
  pastry: 'Pastry',
  pancakes: 'Pancakes, waffles, and crepes',
  porridge: 'Porridge and pudding',
  stew: 'Beans, stews, and soups',
  plate: 'Breakfast plates',
  eggs: 'Egg dishes',
};
export const flavors = { sweet: 'Sweet', savory: 'Savory', both: 'Sweet and savory' };
export const efforts = { low: 'Low', medium: 'Medium', high: 'High' };

// Keyed by the post's file name, without .md.
// c = category, f = flavor, e = effort, o = overnight, a = adults, k = kids
const B = {
  'afghanistan':              { c: 'bread',       f: 'savory', e: 'medium', a: 3.0, k: 2.0 },
  'albania':                  { c: 'fried-dough', f: 'both',   e: 'low',  a: 5.0, k: 5.0 },
  'algeria':                  { c: 'bread',       f: 'both',   e: 'medium', a: 3.0, k: 3.0 },
  'andorra':                  { c: 'bread',       f: 'savory', e: 'medium', o: true, a: 5.0, k: 5.0 },
  'angola':                   { c: 'fried-dough', f: 'sweet',  e: 'low',  a: 4.0, k: 4.0 },
  'antigua-and-barbuda':      { c: 'fried-dough', f: 'sweet',  e: 'low',  a: 3.5, k: 4.5 },
  'argentina':                { c: 'pastry',      f: 'sweet',  e: 'high',    o: true, a: 4.5, k: 4.5 },
  'armenia':                  { c: 'pastry',      f: 'sweet',  e: 'high',    a: 5.0, k: 5.0 },
  'australia':                { c: 'pancakes',    f: 'sweet',  e: 'low',  a: 4.5, k: 4.9 },
  'austria':                  { c: 'pancakes',    f: 'sweet',  e: 'medium', a: 4.5, k: 4.5 },
  'azerbaijan':               { c: 'pastry',      f: 'savory', e: 'high',    a: 4.0, k: 4.0 },
  'bahamas':                  { c: 'stew',        f: 'savory', e: 'medium', a: 3.0, k: 3.0 },
  'bahrain':                  { c: 'eggs',        f: 'savory', e: 'medium', a: 4.2, k: 4.2 },
  'bangladesh':               { c: 'bread',       f: 'savory', e: 'medium', a: 4.7, k: 4.7 },
  'barbados':                 { c: 'plate',       f: 'both',   e: 'high',    o: true, a: 2.0, k: 2.0 },
  'belarus':                  { c: 'pancakes',    f: 'savory', e: 'low',  a: 4.7, k: 4.3 },
  'belgium':                  { c: 'pancakes',    f: 'sweet',  e: 'high',    o: true, a: 4.2, k: 4.2 },
  'belize':                   { c: 'plate',       f: 'savory', e: 'medium', a: 4.6, k: 4.6 },
  'benin':                    { c: 'stew',        f: 'savory', e: 'low',  o: true, a: 3.7, k: 3.7 },
  'bhutan':                   { c: 'eggs',        f: 'savory', e: 'low',  a: 3.0, k: 3.0 },
  'bolivia':                  { c: 'pastry',      f: 'savory', e: 'high',    a: 4.2, k: 4.2 },
  'bosnia-and-herzegovina':   { c: 'plate',       f: 'savory', e: 'medium', a: 4.2, k: 3.8 },
  'botswana':                 { c: 'porridge',    f: 'savory', e: 'low',  a: 1.5, k: 1.5 },
  'brazil':                   { c: 'bread',       f: 'savory', e: 'low',  a: 4.5, k: 4.9 },
  'brunei':                   { c: 'plate',       f: 'savory', e: 'high',    o: true, a: 4.6, k: 3.8 },
  'bulgaria':                 { c: 'pastry',      f: 'savory', e: 'low',  o: true, a: 4.6, k: 3.6 },
  'burkina-faso':             { c: 'porridge',    f: 'sweet',  e: 'low',  a: 3.6, k: 4.4 },
  'burundi':                  { c: 'stew',        f: 'savory', e: 'medium', a: 3.9, k: 4.5 },
  'cambodia':                 { c: 'plate',       f: 'savory', e: 'low',  o: true, a: 3.2, k: 3.2 },
  'cameroon':                 { c: 'stew',        f: 'savory', e: 'high',    a: 1.7, k: 1.7 },
  'canada':                   { c: 'plate',       f: 'both',   e: 'high',    o: true, a: 4.8, k: 4.8 },
  'cape-verde':               { c: 'stew',        f: 'savory', e: 'medium', o: true, a: 3.5, k: 2.7 },
  'central-african-republic': { c: 'fried-dough', f: 'sweet',  e: 'medium', a: 3.8, k: 4.2 },
  'chad':                     { c: 'porridge',    f: 'savory', e: 'low',  a: 2.7, k: 2.7 },
  'chile':                    { c: 'bread',       f: 'savory', e: 'low',  o: true, a: 4.2, k: 4.8 },
  'china':                    { c: 'porridge',    f: 'savory', e: 'high',    o: true, a: 4.5, k: 4.1 },
  'colombia':                 { c: 'plate',       f: 'savory', e: 'medium', o: true, a: 3.0, k: 3.0 },
};

export const backfill = Object.fromEntries(
  Object.entries(B).map(([id, v]) => [id, {
    category: v.c, flavor: v.f, effort: v.e, overnight: v.o ?? false, adults: v.a, kids: v.k,
  }]),
);

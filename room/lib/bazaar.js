// The bazaar tells the same story as the room, so it only renames where each thing is found.
import { OBJECTS } from './content';

const WHERE = {
  about: 'The chai stall', kaliya: 'The painted hoarding', shiv: 'The left poster case', ramayan: 'The right poster case', laptop: 'The TV shop', figures: 'The lantern shop',
  books: 'The repair shop', arbook: 'The book stall', timeline: 'The newspaper', phone: 'The phone booth',
};
const SUB = { laptop: 'Pick a film and it plays on the big set', books: 'One drawer per tool' };

export const PLACES = Object.keys(WHERE).map((id) => {
  const o = OBJECTS.find((x) => x.id === id);
  return { ...o, thing: WHERE[id], sub: SUB[id] || o.sub };
});

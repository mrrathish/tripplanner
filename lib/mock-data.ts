import type { Option } from './types';

export const defaultOptions: Option[] = [
  {
    id: 'dining-1',
    category: 'dining',
    name: 'The Hearth Restaurant',
    description: 'Enjoy our farm-to-table breakfast and lunch menus, featuring locally sourced ingredients.',
    imageId: 'dining-restaurant',
  },
  {
    id: 'attraction-1',
    category: 'attraction',
    name: 'Whispering Woods Trail',
    description: 'A scenic 2-hour hike through lush forests, perfect for morning or afternoon walks.',
    imageId: 'hiking-trail',
  },
  {
    id: 'attraction-2',
    category: 'attraction',
    name: "Stargazer's Point",
    description: 'A breathtaking viewpoint for nightly stargazing. Clear skies offer a spectacular celestial show.',
    imageId: 'stargazing-spot',
  },
  {
    id: 'event-1',
    category: 'event',
    name: 'Evening Bonfire & Music',
    description: 'Join us for a cozy evening by the bonfire with live acoustic music. Happens every Saturday.',
    imageId: 'bonfire-event',
  },
];

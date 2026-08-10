import { meals, restaurants } from '@/lib/food-data';
import { RecipeData } from '@/components/search/search-results';

export const recipes: RecipeData[] = [
  {
    id: 'party-jollof',
    name: 'Smoky party jollof rice',
    image: meals[0].image,
    time: '60 min',
    difficulty: 'Medium',
    match: 98,
  },
  {
    id: 'coconut-curry',
    name: 'Creamy coconut curry',
    image: meals[1].image,
    time: '35 min',
    difficulty: 'Easy',
    match: 94,
  },
  {
    id: 'suya-skewers',
    name: 'Weeknight suya skewers',
    image: meals[2].image,
    time: '25 min',
    difficulty: 'Medium',
    match: 91,
  },
];

export { meals, restaurants };

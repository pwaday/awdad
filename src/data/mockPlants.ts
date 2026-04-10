export interface PlantType {
  id: string;
  name: string;
  emoji: string;
  idealMoisture: { min: number; max: number };
  wateringFrequency: string;
  description: string;
}

export const plantCatalog: PlantType[] = [
  {
    id: 'fern',
    name: 'Fern',
    emoji: '\uD83C\uDF3F',
    idealMoisture: { min: 50, max: 80 },
    wateringFrequency: 'Every 2-3 days',
    description:
      'Ferns love humidity and consistent moisture. Keep the soil evenly moist but not waterlogged. They thrive in indirect light and appreciate regular misting.',
  },
  {
    id: 'succulent',
    name: 'Succulent',
    emoji: '\uD83E\uDEB4',
    idealMoisture: { min: 10, max: 35 },
    wateringFrequency: 'Every 7-14 days',
    description:
      'Succulents store water in their leaves and prefer dry soil between waterings. Overwatering is the most common mistake. Let soil dry completely before watering.',
  },
  {
    id: 'basil',
    name: 'Basil',
    emoji: '\uD83C\uDF3E',
    idealMoisture: { min: 40, max: 65 },
    wateringFrequency: 'Every 2-3 days',
    description:
      'Basil needs consistent moisture and plenty of sunlight. Harvest leaves regularly to encourage bushy growth. Pinch off flower buds to extend the growing season.',
  },
  {
    id: 'monstera',
    name: 'Monstera',
    emoji: '\uD83C\uDF31',
    idealMoisture: { min: 40, max: 65 },
    wateringFrequency: 'Every 7-10 days',
    description:
      'Monstera deliciosa is a tropical showstopper with dramatic split leaves. Water when the top inch of soil is dry. Enjoys bright, indirect light and occasional misting.',
  },
  {
    id: 'cactus',
    name: 'Cactus',
    emoji: '\uD83C\uDF35',
    idealMoisture: { min: 5, max: 25 },
    wateringFrequency: 'Every 14-21 days',
    description:
      'Cacti are desert plants that thrive on neglect. Water sparingly and ensure excellent drainage. Provide bright, direct sunlight for best growth.',
  },
  {
    id: 'orchid',
    name: 'Orchid',
    emoji: '\uD83C\uDF3A',
    idealMoisture: { min: 40, max: 60 },
    wateringFrequency: 'Every 5-7 days',
    description:
      'Orchids are elegant flowering plants that prefer bright, indirect light. Water thoroughly when the potting medium is nearly dry. Avoid getting water in the crown.',
  },
  {
    id: 'snake-plant',
    name: 'Snake Plant',
    emoji: '\uD83C\uDF3F',
    idealMoisture: { min: 15, max: 40 },
    wateringFrequency: 'Every 10-14 days',
    description:
      'Snake plants are nearly indestructible and excellent air purifiers. They tolerate low light and infrequent watering. Let the soil dry out between waterings.',
  },
  {
    id: 'pothos',
    name: 'Pothos',
    emoji: '\uD83C\uDF43',
    idealMoisture: { min: 35, max: 60 },
    wateringFrequency: 'Every 5-7 days',
    description:
      'Pothos is a hardy trailing vine perfect for beginners. It adapts to various light conditions and tells you when it needs water by drooping slightly. Easy to propagate.',
  },
];

export default plantCatalog;

export type Category = {
  id: string;
  name: string;
  image: string;
};

export const categories: Category[] = [
  {
    id: 'stationery',
    name: 'Stationery & Notes',
    image: 'https://picsum.photos/seed/campus-stationery/400/300',
  },
  {
    id: 'snacks',
    name: 'Hostel Snacks',
    image: 'https://picsum.photos/seed/campus-snacks/400/300',
  },
  {
    id: 'study-gear',
    name: 'Study Gear',
    image: 'https://picsum.photos/seed/campus-study-gear/400/300',
  },
  {
    id: 'bottles',
    name: 'Bottles & Flasks',
    image: 'https://picsum.photos/seed/campus-bottles/400/300',
  },
  {
    id: 'room-essentials',
    name: 'Room Essentials',
    image: 'https://picsum.photos/seed/campus-room/400/300',
  },
  {
    id: 'tech-cables',
    name: 'Desk & Lab Tech',
    image: 'https://picsum.photos/seed/campus-tech/400/300',
  },
];

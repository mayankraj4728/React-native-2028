export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const products: Product[] = [
  {
    id: 'prod-1',
    categoryId: 'stationery',
    name: 'Spiral A4 Grid Notebook',
    price: 145,
    quantity: '200 pages',
    image: 'https://picsum.photos/seed/campus-notebook/400/300',
  },
  {
    id: 'prod-2',
    categoryId: 'stationery',
    name: 'Pastel Highlighter Set',
    price: 120,
    quantity: 'Pack of 5',
    image: 'https://picsum.photos/seed/campus-highlighter/400/300',
  },
  {
    id: 'prod-3',
    categoryId: 'snacks',
    name: 'Masala Cup Noodles',
    price: 45,
    quantity: '70 g cup',
    image: 'https://picsum.photos/seed/campus-noodles/400/300',
  },
  {
    id: 'prod-4',
    categoryId: 'snacks',
    name: 'Roasted Almond Trail Mix',
    price: 160,
    quantity: '150 g pouch',
    image: 'https://picsum.photos/seed/campus-trailmix/400/300',
  },
  {
    id: 'prod-5',
    categoryId: 'study-gear',
    name: 'Foldable Reading Stand',
    price: 349,
    quantity: '1 unit',
    image: 'https://picsum.photos/seed/campus-stand/400/300',
  },
  {
    id: 'prod-6',
    categoryId: 'study-gear',
    name: 'Clip-On LED Desk Lamp',
    price: 499,
    quantity: 'USB rechargeable',
    image: 'https://picsum.photos/seed/campus-lamp/400/300',
  },
  {
    id: 'prod-7',
    categoryId: 'bottles',
    name: 'Insulated Steel Flask',
    price: 599,
    quantity: '750 ml',
    image: 'https://picsum.photos/seed/campus-flask/400/300',
  },
  {
    id: 'prod-8',
    categoryId: 'bottles',
    name: 'Tritan Sipper Bottle',
    price: 279,
    quantity: '1000 ml',
    image: 'https://picsum.photos/seed/campus-sipper/400/300',
  },
  {
    id: 'prod-9',
    categoryId: 'room-essentials',
    name: 'Collapsible Laundry Basket',
    price: 320,
    quantity: '40 L capacity',
    image: 'https://picsum.photos/seed/campus-laundry/400/300',
  },
  {
    id: 'prod-10',
    categoryId: 'room-essentials',
    name: 'Microfiber Hostel Towel',
    price: 249,
    quantity: '1 large towel',
    image: 'https://picsum.photos/seed/campus-towel/400/300',
  },
  {
    id: 'prod-11',
    categoryId: 'tech-cables',
    name: 'Braided USB-C Fast Cable',
    price: 299,
    quantity: '1.5 m cable',
    image: 'https://picsum.photos/seed/campus-usbc/400/300',
  },
  {
    id: 'prod-12',
    categoryId: 'tech-cables',
    name: '4-Socket Surge Extension',
    price: 449,
    quantity: '2 m cord',
    image: 'https://picsum.photos/seed/campus-extension/400/300',
  },
];

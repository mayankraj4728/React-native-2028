# CampusStore Mobile

CampusStore is a React Native + Expo Router mobile app for browsing campus essentials such as stationery, late-night snacks, study gear, bottles, and hostel room items.

## Getting Started

```bash
npm install
npx expo start
```

Open in iOS Simulator (`i`), Android Emulator (`a`), or Expo Go.

## Milestones

- **Assignment 1 (`assignment-1`)**: Static CampusStore Home screen with safe-area layout, Flexbox header, search input, and "Shop by Category" section.
- **Assignment 2 (`assignment-2`)**: Controlled search input with conditional clear button & preview, typed `Category` data (`src/data/categories.ts`), reusable `CategoryCard` (`src/components/CategoryCard.tsx`), responsive 2-column `flexWrap` grid, and category tap alerts.
- **Assignment 3 (`assignment-3`)**: Root `Stack` + `(tabs)` navigator, dynamic `src/app/category/[id].tsx` route with `useRouter`/`useLocalSearchParams`, `categories.find`, dynamic header title (`category?.name ?? 'Category'`), and `"Category not found"` fallback.
- **Assignment 4 (`assignment-4`)**: Typed `Product` catalog (`src/data/products.ts`), reusable `ProductCard` (`src/components/ProductCard.tsx`) with `₹` price and `ADD` alert placeholder, and category-filtered product listing with `ScrollView` + `map`.

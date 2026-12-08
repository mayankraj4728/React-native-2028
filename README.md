# CampusStore Mobile

CampusStore is a React Native + Expo Router mobile browsing app for college essentials — stationery, hostel snacks, study gear, bottles, room essentials, and desk tech. Built progressively across five milestones (`assignment-1` through `assignment-5`) using core React Native primitives and TypeScript.

## Getting Started

```bash
npm install
npx expo start
```

Open on iOS Simulator (`i`), Android Emulator (`a`), or Expo Go.

## Navigation Flow

```text
Root Stack (src/app/_layout.tsx)
 ├── (tabs) [headerShown: false] (src/app/(tabs)/_layout.tsx)
 │    ├── Home (src/app/(tabs)/index.tsx)
 │    │    └── Tap CategoryCard -> router.push({ pathname: '/category/[id]', params: { id } })
 │    └── Explore (src/app/(tabs)/explore.tsx)
 │         └── Tap Department link -> router.push({ pathname: '/category/[id]', params: { id } })
 └── category/[id] (src/app/category/[id].tsx)
      ├── Valid category with products -> 2-column FlatList of ProductCard + ADD alert
      ├── Valid category with 0 products -> FlatList ListEmptyComponent
      └── Unknown category ID (e.g. /category/999) -> "Category not found" fallback + Go Back
```

## Folder Tree

```text
src/
  app/
    _layout.tsx
    (tabs)/
      _layout.tsx
      index.tsx
      explore.tsx
    category/
      [id].tsx
  components/
    CategoryCard.tsx
    ProductCard.tsx
  data/
    categories.ts
    products.ts
```

## TypeScript Models

```ts
// src/data/categories.ts
export type Category = {
  id: string;
  name: string;
  image: string;
};

// src/data/products.ts
export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};
```

## Test Scenarios

1. **Home Shell & Search Preview (A1–A2)**
   - Verify header (`CampusStore`, `"Ready for your next class"`, `North Quad • Block B`), search input, and `"Shop by Category"` grid render cleanly inside safe areas.
   - Type `"notebook"` in search: `"Clear"` button appears and `"Searching for: notebook"` preview renders.
   - Tap `"Clear"`: input resets and both `"Clear"` and the preview disappear.
2. **Category Navigation (A3)**
   - Tap any category card on Home (e.g., `Stationery & Notes`): pushes `/category/stationery` on the root `Stack` with header title `Stationery & Notes`.
   - Tap Back: returns to `(tabs)` Home with tab bar preserved.
   - Navigate to an invalid route (`/category/999`): displays `"Category not found"` without crashing, with working `Go Back`.
3. **Filtered Product Grid & ADD Placeholder (A4–A5)**
   - Open `Hostel Snacks` (`/category/snacks`): only snack items (`Masala Cup Noodles`, `Roasted Almond Trail Mix`) render in a 2-column `FlatList`.
   - Tap `ADD` on any product card: shows a product-specific `"Coming Soon"` alert (`"<Product Name> — cart is coming soon!"`).
4. **Empty Category State vs. Invalid Category (A5)**
   - With a valid category ID whose filtered product array is empty (`[]`), `FlatList` renders `ListEmptyComponent` (`"No products in <Category>"`), distinct from the `"Category not found"` state for invalid IDs.
5. **Image Fallback (Offline Polish)**
   - When an image URL fails to load (`onError`), `CategoryCard` and `ProductCard` render an accessible 2-letter monogram fallback container.

## Screenshots

Add device/emulator screenshots here after running `npx expo start`:

- `Home Screen`: _Pending local simulator/device capture_
- `Category Grid (2-Column FlatList)`: _Pending local simulator/device capture_
- `ADD Alert & Empty/Invalid States`: _Pending local simulator/device capture_

## Milestone Tags

- `assignment-1`: Static CampusStore Home shell
- `assignment-2`: Controlled search + `Category` data + `CategoryCard` 2-column grid + alert
- `assignment-3`: Root `Stack` + `(tabs)` + dynamic `category/[id]` route + not-found fallback
- `assignment-4`: Typed `Product` catalog + `ProductCard` + `ScrollView` product list + `ADD` alert
- `assignment-5`: Two-column `FlatList` with `ListHeaderComponent`, `ListEmptyComponent`, and full documentation

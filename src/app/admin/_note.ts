// This file ensures the admin section uses its own layout
// The admin/layout.tsx handles the admin-specific header
// We need to prevent the root layout navbar from showing on admin pages

// Note: In Next.js App Router, nested layouts stack.
// The admin layout is INSIDE the root layout.
// To hide the main Navbar/Footer on admin pages, we use a CSS trick
// OR we restructure. Here we use a client-side approach in the root layout.

export {}

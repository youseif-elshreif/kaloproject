# Kalo Filters DashboardThis is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

A modern, fully functional single-page dashboard for a car filter manufacturer. Built with Next.js App Router, React, Tailwind CSS, and react-icons.## Getting Started

## FeaturesFirst, run the development server:

✨ **Full CRUD Operations** - Add, view, edit, and delete filters ```bash

🎨 **Modern UI** - Glassmorphism design with smooth animations npm run dev

🔍 **Smart Filtering** - Search by name/code and filter by type # or

📦 **localStorage Persistence** - All data stored locally in browser yarn dev

🖼️ **Image Support** - Upload images (base64) or paste URLs # or

📝 **Dynamic Attributes** - Add custom key-value pairs to each item pnpm dev

📱 **Fully Responsive** - Works on desktop, tablet, and mobile # or

♿ **Accessible** - Proper ARIA labels and keyboard navigation bun dev

🚀 **Static Export Ready** - Can be exported as static HTML ```

## Tech StackOpen [http://localhost:3000](http://localhost:3000) with your browser to see the result.

- **Next.js 15** (App Router)You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

- **React 19**

- **Tailwind CSS v4**This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

- **react-icons**

- **localStorage** for data persistence## Learn More

## Color SchemeTo learn more about Next.js, take a look at the following resources:

- Primary: `#2a51a3` (Deep Blue)- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.

- Accent: `#049fda` (Bright Cyan)- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

## Getting StartedYou can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

### Prerequisites## Deploy on Vercel

- Node.js 18+ installedThe easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

- npm or yarn package manager

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

### Installation

1. Clone or download this repository
2. Navigate to the project directory
3. Install dependencies:

```bash
npm install
```

### Running Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
```

The static site will be generated in the `out/` folder.

### Preview the Built Site

```bash
npm start
```

Or serve the `out/` folder with any static file server.

## Project Structure

```
kaloproject/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Main dashboard page
│   │   └── globals.css         # Global styles + Tailwind
│   ├── components/
│   │   ├── FilterBar.jsx       # Search + type filter + Add button
│   │   ├── FilterTable.jsx     # Responsive table
│   │   ├── FilterRow.jsx       # Table row component
│   │   └── modals/
│   │       ├── AddEditModal.jsx    # Add/Edit form
│   │       ├── DetailsModal.jsx    # View details with image slider
│   │       └── ConfirmDelete.jsx   # Delete confirmation
│   └── lib/
│       └── storage.js          # localStorage CRUD operations
├── public/                     # Static assets
├── tailwind.config.js          # Tailwind configuration
├── next.config.ts              # Next.js configuration
└── package.json
```

## Data Structure

Each filter/equipment item:

```javascript
{
  id: "unique-id",
  name: "Filter Name",
  code: "PRODUCT-CODE",
  type: "Filter" | "Equipment",
  notes: "Description",
  attributes: {
    "Attribute Name": "Value"
  },
  images: ["base64-or-url"]
}
```

## localStorage Key

Data stored under: `local_filters_v1`

## Acceptance Tests

✅ Run `npm run dev` → UI loads with 6 sample items  
✅ Add filter → persists after page refresh  
✅ Edit filter → changes saved  
✅ Delete filter → removed from list  
✅ View details → modal shows images and attributes  
✅ Search → filters in real-time  
✅ Type filter → shows only selected types  
✅ Build & export → static site works

## Keyboard Shortcuts

- **ESC** - Close modals
- **Enter** - Submit forms

## Browser Compatibility

Modern browsers with localStorage support (Chrome, Firefox, Safari, Edge)

---

**Built with ❤️ for Kalo Filters**

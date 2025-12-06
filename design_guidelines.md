# Timeli Design Guidelines

## Design Approach

**Reference-Based Approach**: Drawing inspiration from platforms that blend emotional sensitivity with professional functionality - combining Notion's clean editing experience, Ancestry's respectful memorial aesthetic, and Linear's refined typography and spacing.

**Core Principle**: Create a comforting, dignified space that balances professional SaaS functionality with emotional warmth and accessibility.

---

## Typography System

**Font Stack**:
- Primary: Inter (via Google Fonts CDN) - for UI, navigation, body text
- Display: Crimson Pro or Playfair Display - for memorial names, section headers (adds warmth and timelessness)

**Hierarchy**:
- Hero Headlines: text-5xl md:text-6xl, font-display, font-semibold
- Page Titles: text-3xl md:text-4xl, font-display, font-medium  
- Section Headers: text-2xl, font-sans, font-semibold
- Subsections: text-xl, font-sans, font-medium
- Body Text: text-base, font-sans, font-normal, leading-relaxed
- Captions/Meta: text-sm, font-sans, opacity-70
- Buttons: text-sm md:text-base, font-sans, font-medium

---

## Layout System

**Spacing Primitives**: Use Tailwind units of **2, 4, 6, 8, 12, 16, 20** for consistent rhythm
- Component padding: p-4 to p-8
- Section spacing: py-12 to py-20 (desktop), py-8 to py-12 (mobile)
- Card gaps: gap-4 to gap-6
- Grid gaps: gap-6 to gap-8

**Container Strategy**:
- Dashboard max-width: max-w-7xl mx-auto
- Content reading width: max-w-4xl
- Sidebar: Fixed w-64 on desktop, hidden/overlay on mobile

**Grid Patterns**:
- Stat cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-4
- Memorial cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- AI tool cards: grid-cols-1 md:grid-cols-2

---

## Component Library

### Navigation
**Left Sidebar**:
- Fixed positioning, full height
- Sections: grouped with subtle dividers (border-t, opacity-10)
- Nav items: py-2 px-4, rounded-lg, hover state with subtle background
- Active state: distinct background, border-l-4 accent indicator
- Premium badges: Small pill badges next to items

**Top Bar**:
- height: h-16, border-b with subtle shadow
- Search: max-w-md, rounded-full input with icon
- Profile: w-10 h-10 circular avatar
- Create button: Primary CTA, rounded-lg

### Cards & Containers
**Memorial Cards**:
- Rounded corners: rounded-xl
- Shadow: shadow-sm, hover:shadow-md transition
- Padding: p-6
- Progress bar integrated at bottom
- Thumbnail/photo: aspect-square or aspect-video, rounded-lg, object-cover

**Stat Cards** (Analytics):
- Minimal borders or subtle background fills
- Large numbers: text-3xl to text-4xl, font-bold
- Labels: text-sm, opacity-60
- Icons: top-right, size-5 or size-6

**AI Tool Cards**:
- Border style with hover lift effect
- Icon placement: top or left side, size-8
- Badge for premium: Absolute positioned, top-right
- CTA button at bottom

### Form Elements
**Inputs**:
- Border: border rounded-lg
- Padding: px-4 py-3
- Focus state: ring-2 ring-offset-2
- Labels: text-sm font-medium, mb-2

**Buttons**:
- Primary: rounded-lg px-6 py-3, font-medium, shadow-sm
- Secondary: outlined style, border-2
- Tertiary: text-only with hover underline
- Icon buttons: Square or circular, p-2 to p-3

**Modals**:
- Overlay: backdrop with backdrop-blur-sm
- Container: max-w-2xl, rounded-2xl, shadow-2xl
- Padding: p-8
- Header: pb-6 border-b
- Footer: pt-6 flex justify-end gap-3

### Data Display
**Timeline Events**:
- Vertical layout with connecting line (border-l-2)
- Event cards: offset from line, shadow-sm
- Date indicator: circular badge on timeline
- Photo thumbnails: rounded-lg, size-16 to size-20

**Gallery Grid**:
- Masonry or uniform grid
- Images: aspect-square, rounded-lg, object-cover
- Hover overlay with actions
- Upload placeholder: dashed border, centered icon and text

**Tribute/Message Cards**:
- Rounded-xl containers
- Avatar + name header
- Timestamp: text-sm, opacity-60
- Action buttons: Small, ghost style, flex justify-end

### Tabs
- Horizontal scroll on mobile
- Active tab: border-b-2, font-semibold
- Inactive: opacity-60, hover:opacity-100
- Spacing: px-4 py-3

---

## Special Considerations

**Emotional Design Elements**:
- Soft shadows rather than harsh borders
- Generous whitespace to reduce cognitive load
- Rounded corners throughout (never sharp edges)
- Gentle transitions (duration-200 to duration-300)

**Premium Indicators**:
- Small "Premium" pills with subtle gradient or border
- Lock icons: size-4, inline with text
- Upgrade cards: Subtle gradient backgrounds, border highlights

**Accessibility**:
- All interactive elements: min-height h-11 (44px touch target)
- Focus rings: Always visible and high contrast
- Color contrast: Minimum WCAG AA (4.5:1 for text)
- Icon-only buttons: Include sr-only labels

**Progress Indicators**:
- Memorial completion: Height h-2, rounded-full, smooth gradient
- Percentage text: Adjacent, text-sm font-medium

---

## Images

**Placement Strategy**:
- Dashboard: No large hero image (focus on functionality and memorial cards)
- Memorial Editor Overview: Optional memorial featured photo placeholder (aspect-video or aspect-square)
- Gallery Tab: Grid of memorial photos (user uploaded)
- AI Tool Cards: Small illustrative icons (Heroicons CDN)

**Treatment**:
- All memorial photos: rounded-lg, subtle shadow
- Placeholders: Dashed borders with upload icon
- Profile avatars: Circular, with fallback initials

---

## Icons
**Library**: Heroicons (outline and solid variants via CDN)
- Navigation: size-5, outline style
- Cards/Actions: size-6, contextual style
- Small indicators: size-4

---

## Responsive Behavior
- Sidebar: Slides in/out on mobile, fixed on desktop (lg breakpoint)
- Grids: Stack to single column below md breakpoint
- Typography: Scale down 1-2 sizes on mobile
- Padding/spacing: Reduce by 25-50% on mobile (e.g., py-20 becomes py-12)
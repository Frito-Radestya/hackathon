# 🎨 DagangCerdas Design System

## Color Palette

### Primary Colors (Vibrant Blue)
```css
--primary-50: #EFF6FF;   /* Lightest */
--primary-100: #DBEAFE;
--primary-200: #BFDBFE;
--primary-300: #93C5FD;
--primary-400: #60A5FA;
--primary-500: #3B82F6;  /* Main Primary - Bright Blue */
--primary-600: #2563EB;  /* Primary Hover */
--primary-700: #1D4ED8;
--primary-800: #1E40AF;
--primary-900: #1E3A8A;  /* Darkest */
```

### Secondary Colors (Vibrant Purple)
```css
--secondary-50: #FAF5FF;
--secondary-100: #F3E8FF;
--secondary-200: #E9D5FF;
--secondary-300: #D8B4FE;
--secondary-400: #C084FC;
--secondary-500: #A855F7;  /* Main Secondary - Bright Purple */
--secondary-600: #9333EA;  /* Secondary Hover */
--secondary-700: #7E22CE;
--secondary-800: #6B21A8;
--secondary-900: #581C87;
```

### Accent Colors (Cyan/Teal)
```css
--accent-50: #ECFEFF;
--accent-100: #CFFAFE;
--accent-200: #A5F3FC;
--accent-300: #67E8F9;
--accent-400: #22D3EE;
--accent-500: #06B6D4;  /* Main Accent - Bright Cyan */
--accent-600: #0891B2;  /* Accent Hover */
--accent-700: #0E7490;
```

### Success Colors
```css
--success-50: #ECFDF5;
--success-100: #D1FAE5;
--success-500: #10B981;  /* Main Success */
--success-600: #059669;  /* Success Hover */
--success-700: #047857;
```

### Warning Colors
```css
--warning-50: #FFFBEB;
--warning-100: #FEF3C7;
--warning-500: #F59E0B;  /* Main Warning */
--warning-600: #D97706;  /* Warning Hover */
--warning-700: #B45309;
```

### Error Colors
```css
--error-50: #FEF2F2;
--error-100: #FEE2E2;
--error-500: #EF4444;  /* Main Error */
--error-600: #DC2626;  /* Error Hover */
--error-700: #B91C1C;
```

### Neutral Colors
```css
--gray-50: #F9FAFB;
--gray-100: #F3F4F6;
--gray-200: #E5E7EB;
--gray-300: #D1D5DB;
--gray-400: #9CA3AF;
--gray-500: #6B7280;
--gray-600: #4B5563;
--gray-700: #374151;
--gray-800: #1F2937;
--gray-900: #111827;
```

## Typography

### Font Family
```css
--font-primary: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
--font-display: 'Plus Jakarta Sans', 'Inter', sans-serif;
--font-mono: 'JetBrains Mono', 'Fira Code', monospace;
```

### Font Sizes
```css
--text-xs: 0.75rem;     /* 12px */
--text-sm: 0.875rem;    /* 14px */
--text-base: 1rem;      /* 16px */
--text-lg: 1.125rem;    /* 18px */
--text-xl: 1.25rem;     /* 20px */
--text-2xl: 1.5rem;     /* 24px */
--text-3xl: 1.875rem;   /* 30px */
--text-4xl: 2.25rem;    /* 36px */
--text-5xl: 3rem;       /* 48px */
```

### Font Weights
```css
--font-light: 300;
--font-normal: 400;
--font-medium: 500;
--font-semibold: 600;
--font-bold: 700;
--font-extrabold: 800;
```

### Line Heights
```css
--leading-tight: 1.25;
--leading-snug: 1.375;
--leading-normal: 1.5;
--leading-relaxed: 1.625;
--leading-loose: 2;
```

## Spacing Scale

```css
--space-0: 0;
--space-1: 0.25rem;   /* 4px */
--space-2: 0.5rem;    /* 8px */
--space-3: 0.75rem;   /* 12px */
--space-4: 1rem;      /* 16px */
--space-5: 1.25rem;   /* 20px */
--space-6: 1.5rem;    /* 24px */
--space-8: 2rem;      /* 32px */
--space-10: 2.5rem;   /* 40px */
--space-12: 3rem;     /* 48px */
--space-16: 4rem;     /* 64px */
--space-20: 5rem;     /* 80px */
--space-24: 6rem;     /* 96px */
```

## Border Radius

```css
--radius-none: 0;
--radius-sm: 0.375rem;   /* 6px */
--radius-base: 0.5rem;   /* 8px */
--radius-md: 0.75rem;    /* 12px */
--radius-lg: 1rem;       /* 16px */
--radius-xl: 1.5rem;     /* 24px */
--radius-2xl: 2rem;      /* 32px */
--radius-full: 9999px;
```

## Shadows

```css
--shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
--shadow-base: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
--shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
--shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
--shadow-xl: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);
--shadow-2xl: 0 25px 50px -12px rgb(0 0 0 / 0.25);
--shadow-inner: inset 0 2px 4px 0 rgb(0 0 0 / 0.05);
```

## Animations

### Durations
```css
--duration-75: 75ms;
--duration-100: 100ms;
--duration-150: 150ms;
--duration-200: 200ms;
--duration-300: 300ms;
--duration-500: 500ms;
--duration-700: 700ms;
--duration-1000: 1000ms;
```

### Easings
```css
--ease-linear: linear;
--ease-in: cubic-bezier(0.4, 0, 1, 1);
--ease-out: cubic-bezier(0, 0, 0.2, 1);
--ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
--ease-bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55);
```

## Breakpoints

```css
--screen-sm: 640px;   /* Mobile landscape */
--screen-md: 768px;   /* Tablet */
--screen-lg: 1024px;  /* Desktop */
--screen-xl: 1280px;  /* Large desktop */
--screen-2xl: 1536px; /* Extra large */
```

## Component Patterns

### Buttons
```
Primary Button:
- bg: primary-600
- hover: primary-700
- text: white
- shadow: md
- radius: lg
- padding: py-3 px-6

Secondary Button:
- bg: gray-100
- hover: gray-200
- text: gray-900
- shadow: sm
- radius: lg
- padding: py-3 px-6

Outline Button:
- border: 2px primary-600
- hover: bg-primary-50
- text: primary-600
- radius: lg
- padding: py-3 px-6
```

### Cards
```
Standard Card:
- bg: white
- border: 1px gray-200
- shadow: sm
- hover: shadow-md
- radius: xl
- padding: p-6
```

### Inputs
```
Text Input:
- border: 1px gray-300
- focus: ring-2 primary-500
- radius: lg
- padding: py-3 px-4
- text: base
```

### Badges
```
Success Badge:
- bg: success-100
- text: success-700
- radius: full
- padding: px-3 py-1
- text: xs font-medium
```

## Icons

### Size Scale
```css
--icon-xs: 1rem;    /* 16px */
--icon-sm: 1.25rem; /* 20px */
--icon-base: 1.5rem; /* 24px */
--icon-lg: 2rem;    /* 32px */
--icon-xl: 2.5rem;  /* 40px */
```

## Z-Index Scale

```css
--z-0: 0;
--z-10: 10;
--z-20: 20;
--z-30: 30;
--z-40: 40;
--z-50: 50;      /* Modals */
--z-60: 60;      /* Tooltips */
--z-70: 70;      /* Notifications */
--z-80: 80;
--z-90: 90;
--z-100: 100;
```

## Usage Examples

### Heading Hierarchy
```jsx
<h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
  Main Heading
</h1>

<h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
  Section Heading
</h2>

<h3 className="text-2xl md:text-3xl font-semibold text-gray-900">
  Subsection Heading
</h3>

<h4 className="text-xl md:text-2xl font-semibold text-gray-800">
  Card Heading
</h4>
```

### Body Text
```jsx
<p className="text-base text-gray-700 leading-relaxed">
  Regular body text
</p>

<p className="text-sm text-gray-600 leading-normal">
  Secondary text
</p>

<p className="text-xs text-gray-500">
  Caption text
</p>
```

### Buttons
```jsx
<button className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-200">
  Primary Action
</button>

<button className="px-6 py-3 bg-white hover:bg-gray-50 text-gray-900 font-semibold rounded-lg border-2 border-gray-200 hover:border-gray-300 transition-all duration-200">
  Secondary Action
</button>
```

### Cards
```jsx
<div className="bg-white rounded-xl shadow-sm hover:shadow-md border border-gray-100 p-6 transition-all duration-200">
  Card Content
</div>
```

### Gradients
```jsx
<div className="bg-gradient-to-r from-primary-600 to-secondary-600">
  Gradient Background
</div>

<div className="bg-gradient-to-br from-primary-50 to-secondary-50">
  Subtle Gradient
</div>
```

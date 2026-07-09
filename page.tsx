@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --canvas: 250 250 249;
  --surface: 255 255 255;
  --ink: 18 20 15;
  --ink-soft: 86 95 88;
  --ink-faint: 138 146 139;
  --line: 224 226 218;
}

.dark {
  --canvas: 11 13 12;
  --surface: 20 23 21;
  --ink: 244 245 241;
  --ink-soft: 168 176 168;
  --ink-faint: 108 116 108;
  --line: 38 42 38;
}

* {
  border-color: rgb(var(--line));
}

html {
  scroll-behavior: smooth;
}

body {
  background-color: rgb(var(--canvas));
  color: rgb(var(--ink));
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.001ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.001ms !important;
    scroll-behavior: auto !important;
  }
}

.glass {
  background-color: rgb(var(--surface) / 0.6);
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
}

.text-balance {
  text-wrap: balance;
}

.font-feature-display {
  font-feature-settings: "ss01" 1, "liga" 1;
}

::selection {
  background-color: rgb(var(--evergreen-500, 34 122 92) / 0.25);
}

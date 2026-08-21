import { defineConfig, presetUno } from 'unocss'

export default defineConfig({
  presets: [presetUno()],
  theme: {
    breakpoints: {
      xs: '375px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      p375: '375px',
      p390: '390px',
      p414: '414px',
      p768: '768px',
      p1440: '1440px',
    },
    colors: {
      primary: 'var(--color-primary)',
      sage: 'var(--color-secondary)',
      honey: 'var(--color-highlight)',
      ink: 'var(--color-foreground)',
      paper: 'var(--color-background)',
    },
    fontFamily: {
      display: 'var(--font-display)',
      sans: 'var(--font-sans)',
    },
  },
})

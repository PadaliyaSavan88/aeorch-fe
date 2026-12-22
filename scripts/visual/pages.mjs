// Public pages under visual comparison, mapped to their design mockups.
// mode "pixel": fixed copy, must match the reference within the threshold.
// mode "layout": real content differs from the mockup's sample content, so only the frame is compared.
export const PAGES = [
  { name: 'home', route: '/', mockup: 'Main.dc.html', mode: 'pixel' },
  { name: 'product', route: '/features', mockup: 'Features.dc.html', mode: 'pixel' },
  { name: 'pricing', route: '/pricing', mockup: 'Pricing.dc.html', mode: 'pixel' },
  { name: 'free-tool', route: '/free-tool', mockup: 'FreeTool.dc.html', mode: 'pixel' },
  { name: 'blog', route: '/blog', mockup: 'Blog.dc.html', mode: 'layout' },
  { name: 'article', route: '/blog/explaining-aeo-geo-scores-to-clients', mockup: 'Article.dc.html', mode: 'layout' },
  { name: 'about', route: '/about', mockup: 'About.dc.html', mode: 'pixel' },
  { name: 'contact', route: '/contact', mockup: 'Contact.dc.html', mode: 'pixel' },
  { name: 'privacy', route: '/privacy', mockup: 'Privacy.dc.html', mode: 'layout' },
];

export const WIDTHS = [1280, 390];
export const THEMES = ['light', 'dark'];

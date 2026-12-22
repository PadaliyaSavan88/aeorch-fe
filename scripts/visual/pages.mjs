// Public pages and sign-in screens under visual comparison, mapped to their design mockups.
// mode "pixel": fixed copy, must match the reference within the threshold.
// mode "layout": real content differs from the mockup's sample content, so only the frame is compared.
// omit: exact mockup markup removed before rendering the reference, for agreed departures from the
// design (the terms are not linked until published; password reset waits for a backend).
// The page canvas fills the window, as the site's pages do (min-height 100vh).
const FOOTER_TERMS = '<a class="mu" href="Terms.dc.html">Terms</a>';

export const PAGES = [
  { name: 'home', route: '/', mockup: 'Main.dc.html', mode: 'pixel', omit: [FOOTER_TERMS] },
  { name: 'product', route: '/features', mockup: 'Features.dc.html', mode: 'pixel', omit: [FOOTER_TERMS] },
  { name: 'pricing', route: '/pricing', mockup: 'Pricing.dc.html', mode: 'pixel', omit: [FOOTER_TERMS, ' <a href="Terms.dc.html">Read the terms</a>.'] },
  { name: 'free-tool', route: '/free-tool', mockup: 'FreeTool.dc.html', mode: 'pixel', omit: [FOOTER_TERMS] },
  { name: 'blog', route: '/blog', mockup: 'Blog.dc.html', mode: 'layout', omit: [FOOTER_TERMS] },
  { name: 'article', route: '/blog/explaining-aeo-geo-scores-to-clients', mockup: 'Article.dc.html', mode: 'layout', omit: [FOOTER_TERMS] },
  { name: 'about', route: '/about', mockup: 'About.dc.html', mode: 'pixel', omit: [FOOTER_TERMS] },
  { name: 'contact', route: '/contact', mockup: 'Contact.dc.html', mode: 'pixel', omit: [FOOTER_TERMS] },
  { name: 'privacy', route: '/privacy', mockup: 'Privacy.dc.html', mode: 'pixel', omit: [FOOTER_TERMS] },
  { name: 'login', route: '/login', mockup: 'Login.dc.html', mode: 'pixel', omit: ['<a href="Forgot.dc.html">Forgot password?</a>'] },
  { name: 'signup', route: '/signup', mockup: 'Signup.dc.html', mode: 'pixel', omit: ['<a href="Terms.dc.html">terms</a> and '] },
  { name: 'not-found', route: '/this-page-does-not-exist', mockup: 'NotFound.dc.html', mode: 'pixel', omit: [FOOTER_TERMS] },
];

export const WIDTHS = [1280, 390];
export const THEMES = ['light', 'dark'];

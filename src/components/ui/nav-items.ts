/** The site's top-level navigation, shared by the desktop bar and every phone menu. */
export type NavItem = {
  name: string;
  link: string;
  /**
   * The label has no page of its own: clicking it only opens the menu.
   * `link` is still used as the key and to mark the item active on any page
   * under that path.
   */
  menuOnly?: boolean;
  /** Mega-menu shown under this label (content in src/data/nav-menu.ts). */
  menu?: 'services' | 'industries';
};

export const NAV_ITEMS: NavItem[] = [
  { name: 'Home', link: '/' },
  { name: 'Services', link: '/services', menuOnly: true, menu: 'services' },
  { name: 'Industries', link: '/industries', menu: 'industries' },
  { name: 'Pricing', link: '/pricing' },
  { name: 'Blog', link: '/blog' },
  { name: 'About', link: '/about' },
  { name: 'FAQ', link: '/faq' },
  { name: 'Contact', link: '/contact' },
];

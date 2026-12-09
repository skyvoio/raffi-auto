export const BIZ = {
  name: 'Raffi Auto Corp.',
  full: 'Raffi Auto Corp. – Automotive Collision Centre',
  tagline: 'Family-owned collision repair | All makes and models | Since 1998',
  street: '170 Fuller Rd., Unit 10',
  city: 'Ajax, Ontario L1S 7G8',
  phone: '905-683-5897',
  tel: 'tel:9056835897',
  fax: '905-683-6243',
  email: 'raffi@raffiauto.com',
  mapQuery: '170 Fuller Rd Unit 10, Ajax, ON L1S 7G8',
};

export const NAV = [
  { key: 'index', label: 'Home', href: './index.html' },
  { key: 'about', label: 'About Us', href: './about.html' },
  { key: 'estimates', label: 'Estimates', href: './estimates.html' },
  { key: 'gallery', label: 'Photo Gallery', href: './gallery.html' },
  { key: 'feedback', label: 'Feedback', href: './feedback.html' },
  { key: 'contact', label: 'Contact Us', href: './contact.html' },
] as const;

export type PageKey = (typeof NAV)[number]['key'];

type FormKey = 'estimate' | 'contact' | 'feedback';
interface RaffiConfig {
  forms?: Partial<Record<FormKey, string>>;
  estimatePhotoUploads?: boolean;
  heroVideo?: { enabled?: boolean; mp4?: string; webm?: string };
  /** Optional YouTube URL for the homepage feature player. */
  youtubeUrl?: string;
  hours?: { days: string; time: string }[];
}
declare global {
  interface Window {
    RAFFI_CONFIG?: RaffiConfig;
  }
}

export const config = (): RaffiConfig => window.RAFFI_CONFIG ?? {};

/** Returns a usable endpoint, or null when still the YOUR_FORM_ENDPOINT placeholder. */
export function formEndpoint(key: FormKey): string | null {
  const v = (config().forms?.[key] ?? '').trim();
  if (!v || v.includes('YOUR_FORM_ENDPOINT') || !/^https:\/\//i.test(v)) return null;
  return v;
}

export type Category = 'shop' | 'team' | 'repairs';
export const CATEGORIES: { key: 'all' | Category; label: string }[] = [
  { key: 'all', label: 'All Work' },
  { key: 'shop', label: 'Auto Body Shop' },
  { key: 'team', label: 'Technicians & Team' },
  { key: 'repairs', label: 'Before & After' },
];

export interface GalleryItem {
  src: string;
  title: string;
  caption: string;
  cat: Category;
  tall?: boolean;
}

// Photos migrated from Raffi Auto Corp.'s original photo gallery.
export const GALLERY: GalleryItem[] = [
  { src: './assets/gallery/original/shop-01-gedc0046.jpg', title: 'Raffi Auto sign', caption: 'Shop signage from the original gallery.', cat: 'shop' },
  { src: './assets/gallery/original/shop-02-pb140723.jpg', title: 'Raffi Auto exterior', caption: 'Exterior photo from the original gallery.', cat: 'shop' },
  { src: './assets/gallery/original/shop-03-pb140722.jpg', title: 'Shop exterior', caption: 'Exterior photo from the original gallery.', cat: 'shop' },
  { src: './assets/gallery/original/team-01-pa070542.jpg', title: 'Technicians & team · 01', caption: 'Team photo from the original gallery.', cat: 'team' },
  { src: './assets/gallery/original/team-02-gedc55.jpg', title: 'Technicians & team · 02', caption: 'Team photo from the original gallery.', cat: 'team' },
  { src: './assets/gallery/original/team-03-gedc0066.jpg', title: 'Technicians & team · 03', caption: 'Team photo from the original gallery.', cat: 'team' },
  { src: './assets/gallery/original/team-04-gedc0065.jpg', title: 'Technicians & team · 04', caption: 'Team photo from the original gallery.', cat: 'team' },
  { src: './assets/gallery/original/team-05-gedc0077.jpg', title: 'Technicians & team · 05', caption: 'Team photo from the original gallery.', cat: 'team' },
  { src: './assets/gallery/original/team-06-gedc0074.jpg', title: 'Technicians & team · 06', caption: 'Team photo from the original gallery.', cat: 'team' },
  { src: './assets/gallery/original/team-07-pa150615.jpg', title: 'Technicians & team · 07', caption: 'Team photo from the original gallery.', cat: 'team' },
  { src: './assets/gallery/original/toyota-before.jpg', title: 'Toyota · Before', caption: 'Before photo from the original gallery.', cat: 'repairs' },
  { src: './assets/gallery/original/toyota-after.jpg', title: 'Toyota · After', caption: 'After photo from the original gallery.', cat: 'repairs' },
  { src: './assets/gallery/original/bmw-z3-pa070540.jpg', title: 'BMW Z3 · Repair photo 01', caption: 'BMW Z3 photo from the original gallery.', cat: 'repairs' },
  { src: './assets/gallery/original/bmw-z3-before.jpg', title: 'BMW Z3 · Before', caption: 'Before photo from the original gallery.', cat: 'repairs' },
  { src: './assets/gallery/original/bmw-z3-pa070535.jpg', title: 'BMW Z3 · Repair photo 02', caption: 'BMW Z3 photo from the original gallery.', cat: 'repairs' },
  { src: './assets/gallery/original/bmw-z3-after.jpg', title: 'BMW Z3 · After', caption: 'After photo from the original gallery.', cat: 'repairs' },
  { src: './assets/gallery/original/bmw-z3-pa070536.jpg', title: 'BMW Z3 · Repair photo 03', caption: 'BMW Z3 photo from the original gallery.', cat: 'repairs' },
  { src: './assets/gallery/original/bmw-z3-pa070538.jpg', title: 'BMW Z3 · Repair photo 04', caption: 'BMW Z3 photo from the original gallery.', cat: 'repairs' },
  { src: './assets/gallery/original/bmw-z3-pa070539.jpg', title: 'BMW Z3 · Repair photo 05', caption: 'BMW Z3 photo from the original gallery.', cat: 'repairs' },
];

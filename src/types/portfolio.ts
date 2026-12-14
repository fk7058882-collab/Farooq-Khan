export type PageId = 'home' | 'about' | 'services' | 'contact';

export interface ProfileConfig {
  name: string;
  headline: string;
  supportingHeadline: string;
  email: string;
  whatsappDisplay: string;
  whatsappNumber: string;
  facebookUrl: string;
  instagramUrl: string;
  linkedinUrl: string;
  profileImage: string;
}

export type ServiceCategory = 'all' | 'design' | 'advertising' | 'strategy';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  description: string;
  deliverables: string[];
  iconName:
    | 'palette'
    | 'target'
    | 'megaphone'
    | 'compass'
    | 'shoppingBag'
    | 'share2'
    | 'calendarCheck'
    | 'clapperboard'
    | 'layers'
    | 'trendingUp';
}

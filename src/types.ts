export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description?: string;
  image?: string;
}

export interface MenuCategory {
  id: string;
  name: string;
  items: MenuItem[];
}

export interface RestaurantInfo {
  name: string;
  phone: string;
  phoneForDialing: string;
  address: string;
  description: string;
  openingHours: string;
  logo?: string;
  heroImage?: string;
  socials?: {
    facebook?: string;
    instagram?: string;
  };
}

export interface AppData {
  restaurant: RestaurantInfo;
  menu: MenuCategory[];
  media: {
    images: string[];
    videos: string[];
  };
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface UserDetails {
  name: string;
  address: string;
  note?: string;
}

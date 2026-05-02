import { AppData } from './types';

export const APP_DATA: AppData = {
  restaurant: {
    name: "The Burger House and Crunchy Fried Chicken mirchaiya",
    phone: "+977 9769793489",
    phoneForDialing: "+977 9769793489",
    address: "Mahendra Hwy, Mirchaiya 56500",
    geoLocation: "The Burger House and Crunchy Fried Chicken mirchaiya",
    email: "burgerhousemirchaiya@gamil.com",
    description: "Authentic flavors served with love. Specializing in Momo, Chicken and traditional Nepali cuisine.",
    openingHours: "9:30 AM - 9:30 PM",
    heroImage: "/front.jpg",
    socials: {
      facebook: "https://www.facebook.com/profile.php?id=100090017860526",
    }
  },
  menu: [
    {
      id: "favourites",
      name: "Nepali favourites",
      items: [
        {
          id: "f1",
          name: "Momo",
          price: 160,
          description: "Hand-folded dumplings filled with love.",
          image: "/momo.jpg",
        },
        {
          id: "f2",
          name: "Chatpatte",
          price: 100,
          description: "Special Chatpatte filled with spices.",
          image: "/chatPatte.jpg",
        },
        {
          id: "f3",
          name: "Fried Chicken",
          price: 240,
          description: "Chicken roasted with flavour of love.",
          image: "/friedCh.jpg",
        },
        {
          id: "f4",
          name: "Burger",
          price: 70,
          description: "Burger filled with ingredients of love.",
          image: "/burger.jpg",
        }
      ]
    },
    {
      id: "drinks",
      name: "Refreshing Drinks",
      items: [
        {
          id: "d1",
          name: "Latte",
          price: "200",
          description: "Hand made latte with decoration.",
          image: "/latte.jpg",
        },
        {
          id: "d2",
          name: "Shake",
          price: 250,
          description: "Tasty drink with a blend of sweets.",
          image: "/shake.jpg",
        }
      ]
    }
  ],
  media: {
    images: [
      "/birthday.jpg",
      "/love.jpg"
    ],
    videos: [
      "/video.mp4",
      "/video1.mp4",
      "/video2.mp4"
    ]
  }
};

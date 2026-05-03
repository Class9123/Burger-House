import { AppData } from "./types";

export const APP_DATA: AppData = {
  restaurant: {
    name: "The burger house and crunchy fried chicken Golbazar",
    phone: "+977 9818949651",
    phoneForDialing: "+977 9818949651",
    address: "6 GolBazar Rd, Golbazar 56500",
    geoLocation: "The burger house and crunchy fried chicken Golbazar",
    email: "burgerhousemirchaiya@gamil.com",
    description:
      "Authentic flavors served with love. Specializing in Momo, Chicken and traditional Nepali cuisine.",
    openingHours: "9:30 AM - 9:30 PM",
    heroImage: "/banner.jpg",
    socials: {
      facebook: "https://www.facebook.com/golbazarburgerhouse"
    }
  },
  media: {
    images: ["/offer.jpg", "/cute.jpg", "/happy.jpg"],
    videos: ["/video.mp4", "/video1.mp4"]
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
          image: "/momo.jpg"
        },
        {
          id: "f2",
          name: "Chowmein",
          price: 100,
          description: "SPECIAL noodles filled with spices.",
          image: "/chow.jpg"
        },
        {
          id: "f3",
          name: "Chai ",
          price: 240,
          description: "Every Nepali's snd Indian's favourite thing.",
          image: "/chai.jpg"
        }
      ]
    }
  ]
};

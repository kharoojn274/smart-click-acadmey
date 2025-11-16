import logo from "./logo.jpg";
import search_icon from "./search_icon.svg";
import remove_icon from "./remove_icon.svg";
import arrow_right_icon_colored from "./arrow_right_icon_colored.svg";
import star_icon from "./star_icon.svg";
import star_dull_icon from "./star_dull_icon.svg";
import cart_icon from "./cart_icon.svg";
import nav_cart_icon from "./nav_cart_icon.svg";
import add_icon from "./add_icon.svg";
import refresh_icon from "./refresh_icon.svg";
import product_list_icon from "./product_list_icon.svg";
import order_icon from "./order_icon.svg";
import upload_area from "./upload_area.png";
import profile_icon from "./profile_icon.png";
import menu_icon from "./menu_icon.svg";
import delivery_truck_icon from "./delivery_truck_icon.svg";
import leaf_icon from "./leaf_icon.svg";
import coin_icon from "./coin_icon.svg";
import box_icon from "./box_icon.svg";
import trust_icon from "./trust_icon.svg";
import black_arrow_icon from "./black_arrow_icon.svg";
import white_arrow_icon from "./white_arrow_icon.svg";
import main_banner_bg from "./main_banner_bg.jpg";
import main_banner_bg_sm from "./main_banner_bg_sm.jpg";

import bottom_banner_image_sm from "./bottom_banner_image_sm.png";
import add_address_iamge from "./add_address_image.svg";

// images by me
import comp from "./comp.jpg";
import english from "./english.jpg";
import tuition from "./tuition.jpg";
import graphic from "./graphic.jpg";
import professional from "./profes.png";
import shorthand from "./Shorthand.png";
import airline from "./airline.jpg";
import dit from "./dit.jpg";
import bottom_banner_image from "./bottom_banner_image.jpg";

export const assets = {
  logo,
  search_icon,
  remove_icon,
  arrow_right_icon_colored,
  star_icon,
  star_dull_icon,
  cart_icon,
  nav_cart_icon,
  add_icon,
  refresh_icon,
  product_list_icon,
  order_icon,
  upload_area,
  profile_icon,
  menu_icon,
  delivery_truck_icon,
  leaf_icon,
  coin_icon,
  trust_icon,
  black_arrow_icon,
  white_arrow_icon,
  main_banner_bg,
  main_banner_bg_sm,
  bottom_banner_image,
  bottom_banner_image_sm,
  add_address_iamge,
  box_icon,
};

export const categories = [
  {
    text: "Computer Courses",
    path: "computer",
    image: comp,
    bgColor: "#FEF6DA",
  },
  {
    text: "English Language",
    path: "language",
    image: english,
    bgColor: "#FEE0E0",
  },
  {
    text: "Tution Classes",
    path: "tuition",
    image: tuition,
    bgColor: "#F0F5DE",
  },
  {
    text: "Graphic Desiging",
    path: "graphics",
    image: graphic,
    bgColor: "#E1F5EC",
  },
  {
    text: "Shorthand Courses",
    path: "uiux",
    image: shorthand,
    bgColor: "#FEE6CD",
  },
  {
    text: "Professional Courses",
    path: "professional",
    image: professional,
    bgColor: "#E0F6FE",
  },
  {
    text: "Airline Ticketing Galileo",
    path: "ariline",
    image: airline,
    bgColor: "#F1E3F9",
  },
];

export const footerLinks = [
  {
    title: "Quick Links",
    links: [
      { text: "Home", url: "#" },
      { text: "Best Courses", url: "#" },
      { text: "Offers & Deals", url: "#" },
      { text: "Contact Us", url: "#" },
      { text: "FAQs", url: "#" },
    ],
  },
  {
    title: "Need help?",
    links: [
      // { text: "Delivery Information", url: "#" },
      { text: "Return & Refund Policy", url: "#" },
      { text: "Payment Methods", url: "#" },
      // { text: "Track your Order", url: "#" },
      { text: "Contact Us", url: "#" },
    ],
  },
  {
    title: "Follow Us",
    links: [
      { text: "Instagram", url: "#" },
      { text: "Twitter", url: "#" },
      { text: "Facebook", url: "#" },
      { text: "YouTube", url: "#" },
    ],
  },
];

export const features = [
  {
    icon: trust_icon,
    title: "We are the best",
    description: "we are the best.",
  },
  {
    icon: trust_icon,
    title: "we are the best",
    description: "we are the best",
  },
  {
    icon: trust_icon,
    title: "we are the best",
    description: "we are the best",
  },
  {
    icon: trust_icon,
    title: "we are the best",
    description: "we are the best",
  },
];

export const dummyProducts = [
  // Computer Courses
  {
    _id: "gd46g23h",
    name: "DIT",
    category: "computer",
    price: "2000/mon",
    offerPrice: 1800,
    image: [dit],
    description: ["Government Affiliated", "1 Year Course", "Diploma"],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "gd47g34h",
    name: "CIT",
    category: "computer",
    price: "2000/mon",
    offerPrice: 1800,
    image: [dit],
    description: ["Government Affiliated", "1 Year Course", "Diploma"],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "gd48g45h",
    name: "MS office",
    category: "Computer Courses",
    price: "2000/mon",
    offerPrice: 1800,
    image: [dit],
    description: ["Government Affiliated", "1 Year Course", "Diploma"],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "gd49g56h",
    name: "DIT",
    category: "Computer Courses",
    price: "2000/mon",
    offerPrice: 1800,
    image: [dit],
    description: ["Government Affiliated", "1 Year Course", "Diploma"],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "gd50g67h",
    name: "DIT",
    category: "Computer Courses",
    price: "2000/mon",
    offerPrice: 1800,
    image: [dit],
    description: ["Government Affiliated", "1 Year Course", "Diploma"],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },

  // English Language
  {
    _id: "ek51j12k",
    name: "DIT",
    category: "Computer Courses",
    price: "2000/mon",
    offerPrice: 1800,
    image: [dit],
    description: ["Government Affiliated", "1 Year Course", "Diploma"],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "ek52j23k",
    name: "DIT",
    category: "Computer Courses",
    price: "2000/mon",
    offerPrice: 1800,
    image: [dit],
    description: ["Government Affiliated", "1 Year Course", "Diploma"],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "ek53j34k",
    name: "DIT",
    category: "Computer Courses",
    price: "2000/mon",
    offerPrice: 1800,
    image: [dit],
    description: ["Government Affiliated", "1 Year Course", "Diploma"],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "ek54j45k",
    name: "DIT",
    category: "Computer Courses",
    price: "2000/mon",
    offerPrice: 1800,
    image: [dit],
    description: ["Government Affiliated", "1 Year Course", "Diploma"],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "ek55j56k",
    name: "DIT",
    category: "Computer Courses",
    price: "2000/mon",
    offerPrice: 1800,
    image: [dit],
    description: ["Government Affiliated", "1 Year Course", "Diploma"],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },

  // Tuition
  {
    _id: "ek56j67k",
    name: "DIT",
    category: "Computer Courses",
    price: "2000/mon",
    offerPrice: 1800,
    image: [dit],
    description: ["Government Affiliated", "1 Year Course", "Diploma"],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "ek57j78k",
    name: "DIT",
    category: "Computer Courses",
    price: "2000/mon",
    offerPrice: 1800,
    image: [dit],
    description: ["Government Affiliated", "1 Year Course", "Diploma"],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "ek58j89k",
    name: "DIT",
    category: "Computer Courses",
    price: "2000/mon",
    offerPrice: 1800,
    image: [dit],
    description: ["Government Affiliated", "1 Year Course", "Diploma"],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "ek59j90k",
    name: "DIT",
    category: "Computer Courses",
    price: "2000/mon",
    offerPrice: 1800,
    image: [dit],
    description: ["Government Affiliated", "1 Year Course", "Diploma"],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "ek60j01k",
    name: "DIT",
    category: "Computer Courses",
    price: "2000/mon",
    offerPrice: 1800,
    image: [dit],
    description: ["Government Affiliated", "1 Year Course", "Diploma"],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },

  // Graphic Desigining
  {
    _id: "ek61j12k",
    name: "DIT",
    category: "Computer Courses",
    price: "2000/mon",
    offerPrice: 1800,
    image: [dit],
    description: ["Government Affiliated", "1 Year Course", "Diploma"],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "ek62j23k",
    name: "DIT",
    category: "Computer Courses",
    price: "2000/mon",
    offerPrice: 1800,
    image: [dit],
    description: ["Government Affiliated", "1 Year Course", "Diploma"],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "ek63j34k",
    name: "DIT",
    category: "Computer Courses",
    price: "2000/mon",
    offerPrice: 1800,
    image: [dit],
    description: ["Government Affiliated", "1 Year Course", "Diploma"],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "ek64j45k",
    name: "DIT",
    category: "Computer Courses",
    price: "2000/mon",
    offerPrice: 1800,
    image: [dit],
    description: ["Government Affiliated", "1 Year Course", "Diploma"],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "ek65j56k",
    name: "DIT",
    category: "Computer Courses",
    price: "2000/mon",
    offerPrice: 1800,
    image: [dit],
    description: ["Government Affiliated", "1 Year Course", "Diploma"],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },

  // Short hand
  {
    _id: "ek66j67k",
    name: "DIT",
    category: "Computer Courses",
    price: "2000/mon",
    offerPrice: 1800,
    image: [dit],
    description: ["Government Affiliated", "1 Year Course", "Diploma"],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "ek67j78k",
    name: "DIT",
    category: "Computer Courses",
    price: "2000/mon",
    offerPrice: 1800,
    image: [dit],
    description: ["Government Affiliated", "1 Year Course", "Diploma"],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "ek68j89k",
    name: "DIT",
    category: "Computer Courses",
    price: "2000/mon",
    offerPrice: 1800,
    image: [dit],
    description: ["Government Affiliated", "1 Year Course", "Diploma"],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "ek69j90k",
    name: "DIT",
    category: "Computer Courses",
    price: "2000/mon",
    offerPrice: 1800,
    image: [dit],
    description: ["Government Affiliated", "1 Year Course", "Diploma"],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "ek70j01k",
    name: "DIT",
    category: "Computer Courses",
    price: "2000/mon",
    offerPrice: 1800,
    image: [dit],
    description: ["Government Affiliated", "1 Year Course", "Diploma"],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },

  // Professional Courses
  {
    _id: "bk01a24z",
    name: "DIT",
    category: "Computer Courses",
    price: "2000/mon",
    offerPrice: 1800,
    image: [dit],
    description: ["Government Affiliated", "1 Year Course", "Diploma"],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "bk02b30y",
    name: "DIT",
    category: "Computer Courses",
    price: "2000/mon",
    offerPrice: 1800,
    image: [dit],
    description: ["Government Affiliated", "1 Year Course", "Diploma"],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "bk03c31x",
    name: "DIT",
    category: "Computer Courses",
    price: "2000/mon",
    offerPrice: 1800,
    image: [dit],
    description: ["Government Affiliated", "1 Year Course", "Diploma"],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "bk04d32w",
    name: "DIT",
    category: "Computer Courses",
    price: "2000/mon",
    offerPrice: 1800,
    image: [dit],
    description: ["Government Affiliated", "1 Year Course", "Diploma"],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "bk05e33v",
    name: "DIT",
    category: "Computer Courses",
    price: "2000/mon",
    offerPrice: 1800,
    image: [dit],
    description: ["Government Affiliated", "1 Year Course", "Diploma"],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },

  // Airline Ticketing
  {
    _id: "in01f25u",
    name: "DIT",
    category: "Computer Courses",
    price: "2000/mon",
    offerPrice: 1800,
    image: [dit],
    description: ["Government Affiliated", "1 Year Course", "Diploma"],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "in02g26t",
    name: "DIT",
    category: "Computer Courses",
    price: "2000/mon",
    offerPrice: 1800,
    image: [dit],
    description: ["Government Affiliated", "1 Year Course", "Diploma"],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "in03h27s",
    name: "DIT",
    category: "Computer Courses",
    price: "2000/mon",
    offerPrice: 1800,
    image: [dit],
    description: ["Government Affiliated", "1 Year Course", "Diploma"],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "in04i28r",
    name: "DIT",
    category: "Computer Courses",
    price: "2000/mon",
    offerPrice: 1800,
    image: [dit],
    description: ["Government Affiliated", "1 Year Course", "Diploma"],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "in05j29q",
    name: "DIT",
    category: "Computer Courses",
    price: "2000/mon",
    offerPrice: 1800,
    image: [dit],
    description: ["Government Affiliated", "1 Year Course", "Diploma"],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
];

export const dummyAddress = [
  {
    _id: "67b5b9e54ea97f71bbc196a0",
    userId: "67b5880e4d09769c5ca61644",
    firstName: "Ali",
    lastName: "Khan",
    email: "user.user@user.com",
    street: "Street 123",
    city: "Main City",
    state: "New State",
    zipcode: 123456,
    country: "Pak",
    phone: "1234567890",
  },
];

export const dummyOrders = [
  {
    _id: "67e2589a8f87e63366786400",
    userId: "67b5880e4d09769c5ca61644",
    items: [
      {
        product: dummyProducts[3],
        quantity: 2,
        _id: "67e2589a8f87e63366786401",
      },
    ],
    amount: 89,
    address: dummyAddress[0],
    status: "Order Placed",
    paymentType: "Online",
    isPaid: true,
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
  },
  {
    _id: "67e258798f87e633667863f2",
    userId: "67b5880e4d09769c5ca61644",
    items: [
      {
        product: dummyProducts[0],
        quantity: 1,
        _id: "67e258798f87e633667863f3",
      },
      {
        product: dummyProducts[1],
        quantity: 1,
        _id: "67e258798f87e633667863f4",
      },
    ],
    amount: 43,
    address: dummyAddress[0],
    status: "Order Placed",
    paymentType: "COD",
    isPaid: false,
    createdAt: "2025-03-25T07:17:13.068Z",
    updatedAt: "2025-03-25T07:17:13.068Z",
  },
];

import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar, User, ChevronLeft, ChevronRight } from "lucide-react";

export default function Blog() {
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 9;

  const posts = [
    {
      id: 1,
      title: "we have AR10 main generators for sale!",
      excerpt: "Looking for reliable AR10 main generators? We have them in stock and ready to ship. Contact us today for pricing and availability.",
      date: "October 15, 2023",
      author: "S&S Sales and Leasing",
      category: "Parts & Components",
      image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 2,
      title: "We have locomotive horns for sale!",
      excerpt: "Enhance your locomotive's safety and compliance with our selection of high-quality locomotive horns. Available now.",
      date: "September 28, 2023",
      author: "S&S Sales and Leasing",
      category: "Parts & Components",
      image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      title: "Locomotive Generator Flex plate and Locomotive Horns available for Sale!",
      excerpt: "Locomotive Generator Flex plate and Locomotive Horns available for Sale!",
      date: "September 15, 2023",
      author: "S&S Sales and Leasing",
      category: "Parts & Components",
      image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 4,
      title: "GP15 Locomotive is ready for sale or lease!",
      excerpt: "Our fully serviced GP15 locomotive is now available for immediate sale or lease. Perfect for switching and light road duties.",
      date: "August 12, 2023",
      author: "S&S Sales and Leasing",
      category: "Locomotives",
      image: "https://images.unsplash.com/photo-1496262967815-132206202600?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 5,
      title: "NEW in box locomotive fuel pumps for sale and ready to ship!",
      excerpt: "Keep your engines running smoothly with our brand new, in-box locomotive fuel pumps. Fast shipping available nationwide.",
      date: "July 5, 2023",
      author: "S&S Sales and Leasing",
      category: "Parts & Components",
      image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 6,
      title: "S&S Sales and Leasing Locomotive Fleet",
      excerpt: "S&S Sales and Leasing Locomotive Fleet",
      date: "June 25, 2023",
      author: "S&S Sales and Leasing",
      category: "Locomotives",
      image: "https://images.unsplash.com/photo-1563207153-f403bf289096?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 7,
      title: "8464117 Reversers IN STOCK",
      excerpt: "8464117 Reversers IN STOCK",
      date: "June 10, 2023",
      author: "S&S Sales and Leasing",
      category: "Parts & Components",
      image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 8,
      title: "SW1500 Switcher Locomotive Available",
      excerpt: "Looking for a reliable switcher? We have an SW1500 switcher locomotive available for your yard operations.",
      date: "June 18, 2023",
      author: "S&S Sales and Leasing",
      category: "Locomotives",
      image: "https://images.unsplash.com/photo-1563207153-f403bf289096?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 9,
      title: "Locomotive Coupler, Pocket and Draft Gear",
      excerpt: "We have a wide selection of locomotive couplers, pockets, and draft gear available for immediate shipment.",
      date: "May 22, 2023",
      author: "S&S Sales and Leasing",
      category: "Parts & Components",
      image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 10,
      title: "Locomotive Parts Available!",
      excerpt: "Locomotive Parts Available!",
      date: "May 10, 2023",
      author: "S&S Sales and Leasing",
      category: "Parts & Components",
      image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 11,
      title: "SD40-2 Locomotive for Sale or Lease",
      excerpt: "SD40-2 Locomotive for Sale or Lease",
      date: "April 15, 2023",
      author: "S&S Sales and Leasing",
      category: "Locomotives",
      image: "https://images.unsplash.com/photo-1496262967815-132206202600?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 12,
      title: "Locomotive Engine Cooling Fan for Sale!",
      excerpt: "Locomotive Engine Cooling Fan for Sale!",
      date: "April 5, 2023",
      author: "S&S Sales and Leasing",
      category: "Parts & Components",
      image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 13,
      title: "EMD D77/D78 Combos for Sale",
      excerpt: "EMD D77/D78 Combos for Sale",
      date: "March 20, 2023",
      author: "S&S Sales and Leasing",
      category: "Parts & Components",
      image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 14,
      title: "MP15 AC Locomotive for sale",
      excerpt: "MP15 AC Locomotive for sale",
      date: "March 10, 2023",
      author: "S&S Sales and Leasing",
      category: "Locomotives",
      image: "https://images.unsplash.com/photo-1563207153-f403bf289096?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 15,
      title: "Large Locomotive Parts Inventory Sale",
      excerpt: "Large Locomotive Parts Inventory Sale",
      date: "February 25, 2023",
      author: "S&S Sales and Leasing",
      category: "Parts & Components",
      image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 16,
      title: "Locomotive Snow Plows Available",
      excerpt: "Locomotive Snow Plows Available",
      date: "February 10, 2023",
      author: "S&S Sales and Leasing",
      category: "Parts & Components",
      image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 17,
      title: "GE Controllers RTO Available",
      excerpt: "GE Controllers RTO Available",
      date: "January 20, 2023",
      author: "S&S Sales and Leasing",
      category: "Parts & Components",
      image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 18,
      title: "D77 RTO Combos",
      excerpt: "D77 RTO Combos",
      date: "January 10, 2023",
      author: "S&S Sales and Leasing",
      category: "Parts & Components",
      image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 19,
      title: "65 Ton GE Locomotive For Sale",
      excerpt: "65 Ton GE Locomotive For Sale",
      date: "December 15, 2022",
      author: "S&S Sales and Leasing",
      category: "Locomotives",
      image: "https://images.unsplash.com/photo-1496262967815-132206202600?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 20,
      title: "Introducing our New Sales Associate!",
      excerpt: "Introducing our New Sales Associate!",
      date: "December 5, 2022",
      author: "S&S Sales and Leasing",
      category: "Company News",
      image: "https://images.unsplash.com/photo-1563207153-f403bf289096?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 21,
      title: "Locomotives Available for sale or lease!",
      excerpt: "Locomotives Available for sale or lease!",
      date: "November 20, 2022",
      author: "S&S Sales and Leasing",
      category: "Locomotives",
      image: "https://images.unsplash.com/photo-1496262967815-132206202600?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 22,
      title: "Refinished Locomotive Seat for Sale",
      excerpt: "Refinished Locomotive Seat for Sale",
      date: "November 10, 2022",
      author: "S&S Sales and Leasing",
      category: "Parts & Components",
      image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 23,
      title: "Traction Motor",
      excerpt: "Traction Motor",
      date: "October 25, 2022",
      author: "S&S Sales and Leasing",
      category: "Parts & Components",
      image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 24,
      title: "SW900 Locomotive for sale or lease",
      excerpt: "SW900 Locomotive for sale or lease",
      date: "October 10, 2022",
      author: "S&S Sales and Leasing",
      category: "Locomotives",
      image: "https://images.unsplash.com/photo-1563207153-f403bf289096?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 25,
      title: "GP38-2 Locomotive for Sale or Lease",
      excerpt: "GP38-2 Locomotive for Sale or Lease",
      date: "September 20, 2022",
      author: "S&S Sales and Leasing",
      category: "Locomotives",
      image: "https://images.unsplash.com/photo-1496262967815-132206202600?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 26,
      title: "Come Visit our Booth at the ASLRRA 2015 Convention!",
      excerpt: "Come Visit our Booth at the ASLRRA 2015 Convention!",
      date: "September 5, 2022",
      author: "S&S Sales and Leasing",
      category: "Company News",
      image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 27,
      title: "Our Wear-house is growing!",
      excerpt: "Our Wear-house is growing!",
      date: "August 20, 2022",
      author: "S&S Sales and Leasing",
      category: "Company News",
      image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 28,
      title: "GP38 Locomotive Available for Lease",
      excerpt: "GP38 Locomotive Available for Lease",
      date: "August 5, 2022",
      author: "S&S Sales and Leasing",
      category: "Locomotives",
      image: "https://images.unsplash.com/photo-1563207153-f403bf289096?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 29,
      title: "16-645 E Prime Mover Available for Immediate Shipment to you",
      excerpt: "16-645 E Prime Mover Available for Immediate Shipment to you",
      date: "July 20, 2022",
      author: "S&S Sales and Leasing",
      category: "Parts & Components",
      image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 30,
      title: "GG20B Hybrid Locomotive Now Available",
      excerpt: "GG20B Hybrid Locomotive Now Available",
      date: "July 5, 2022",
      author: "S&S Sales and Leasing",
      category: "Locomotives",
      image: "https://images.unsplash.com/photo-1496262967815-132206202600?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 31,
      title: "Locomotives For Sale",
      excerpt: "Locomotives For Sale",
      date: "June 20, 2022",
      author: "S&S Sales and Leasing",
      category: "Locomotives",
      image: "https://images.unsplash.com/photo-1563207153-f403bf289096?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 32,
      title: "S&S Sales and Leasing seeking additional Locomotive Parts for our inventory!",
      excerpt: "S&S Sales and Leasing seeking additional Locomotive Parts for our inventory!",
      date: "June 5, 2022",
      author: "S&S Sales and Leasing",
      category: "Company News",
      image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 33,
      title: "Locomotive Prime Mover",
      excerpt: "Locomotive Prime Mover",
      date: "May 20, 2022",
      author: "S&S Sales and Leasing",
      category: "Parts & Components",
      image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 34,
      title: "WANTED!!",
      excerpt: "WANTED!!",
      date: "May 5, 2022",
      author: "S&S Sales and Leasing",
      category: "Company News",
      image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 35,
      title: "S&S Sales and Leasing Opening a New Warehouse",
      excerpt: "S&S Sales and Leasing Opening a New Warehouse",
      date: "April 20, 2022",
      author: "S&S Sales and Leasing",
      category: "Company News",
      image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 36,
      title: "GEAPS Expo",
      excerpt: "GEAPS Expo",
      date: "April 5, 2022",
      author: "S&S Sales and Leasing",
      category: "Company News",
      image: "https://images.unsplash.com/photo-1563207153-f403bf289096?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 37,
      title: "SD40 Locomotive for sale",
      excerpt: "SD40 Locomotive for sale",
      date: "March 20, 2022",
      author: "S&S Sales and Leasing",
      category: "Locomotives",
      image: "https://images.unsplash.com/photo-1496262967815-132206202600?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 38,
      title: "Used locomotive for sale - Locomotive parts Supplier",
      excerpt: "Used locomotive for sale - Locomotive parts Supplier",
      date: "March 5, 2022",
      author: "S&S Sales and Leasing",
      category: "Locomotives",
      image: "https://images.unsplash.com/photo-1563207153-f403bf289096?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 39,
      title: "GE Locomotive Dismantle Currently In Progress!",
      excerpt: "GE Locomotive Dismantle Currently In Progress!",
      date: "February 20, 2022",
      author: "S&S Sales and Leasing",
      category: "Company News",
      image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 40,
      title: "Dyno Test for 12-645E EMD Diesel Engines",
      excerpt: "Dyno Test for 12-645E EMD Diesel Engines",
      date: "February 5, 2022",
      author: "S&S Sales and Leasing",
      category: "Parts & Components",
      image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 41,
      title: "EMD Locomotive Blow Out Sale!!",
      excerpt: "EMD Locomotive Blow Out Sale!!",
      date: "January 20, 2022",
      author: "S&S Sales and Leasing",
      category: "Locomotives",
      image: "https://images.unsplash.com/photo-1496262967815-132206202600?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 42,
      title: "Looking forward to another great year!",
      excerpt: "Looking forward to another great year!",
      date: "January 5, 2022",
      author: "S&S Sales and Leasing",
      category: "Company News",
      image: "https://images.unsplash.com/photo-1563207153-f403bf289096?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 43,
      title: "Happy New Year!",
      excerpt: "Happy New Year!",
      date: "January 1, 2022",
      author: "S&S Sales and Leasing",
      category: "Company News",
      image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 44,
      title: "Traction Motor",
      excerpt: "Traction Motor",
      date: "December 20, 2021",
      author: "S&S Sales and Leasing",
      category: "Parts & Components",
      image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 45,
      title: "S&S Sales and Leasing - locomotive components, sales and service",
      excerpt: "S&S Sales and Leasing - locomotive components, sales and service",
      date: "December 5, 2021",
      author: "S&S Sales and Leasing",
      category: "Company News",
      image: "https://images.unsplash.com/photo-1563207153-f403bf289096?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 46,
      title: "Let S&S take away the stress of locating your locomotive parts",
      excerpt: "Let S&S take away the stress of locating your locomotive parts",
      date: "November 20, 2021",
      author: "S&S Sales and Leasing",
      category: "Company News",
      image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 47,
      title: "Let our professional staff help you!",
      excerpt: "Let our professional staff help you!",
      date: "November 5, 2021",
      author: "S&S Sales and Leasing",
      category: "Company News",
      image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 48,
      title: "SW1500 Locomotive for Sale",
      excerpt: "SW1500 Locomotive for Sale",
      date: "October 20, 2021",
      author: "S&S Sales and Leasing",
      category: "Locomotives",
      image: "https://images.unsplash.com/photo-1496262967815-132206202600?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 49,
      title: "S&S has the locomotive components you need to get through this winter season.",
      excerpt: "S&S has the locomotive components you need to get through this winter season.",
      date: "October 5, 2021",
      author: "S&S Sales and Leasing",
      category: "Parts & Components",
      image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 50,
      title: "I love my job!",
      excerpt: "I love my job!",
      date: "September 20, 2021",
      author: "S&S Sales and Leasing",
      category: "Company News",
      image: "https://images.unsplash.com/photo-1563207153-f403bf289096?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 51,
      title: "Winter Season is fast approaching",
      excerpt: "Winter Season is fast approaching",
      date: "September 5, 2021",
      author: "S&S Sales and Leasing",
      category: "Company News",
      image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 52,
      title: "We have the Traction Motor you need!",
      excerpt: "We have the Traction Motor you need!",
      date: "August 20, 2021",
      author: "S&S Sales and Leasing",
      category: "Parts & Components",
      image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 53,
      title: "EMD Locomotive for sale",
      excerpt: "EMD Locomotive for sale",
      date: "August 5, 2021",
      author: "S&S Sales and Leasing",
      category: "Locomotives",
      image: "https://images.unsplash.com/photo-1496262967815-132206202600?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 54,
      title: "We've got what your looking for!",
      excerpt: "We've got what your looking for!",
      date: "July 20, 2021",
      author: "S&S Sales and Leasing",
      category: "Company News",
      image: "https://images.unsplash.com/photo-1563207153-f403bf289096?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 55,
      title: "Helpful Tips - Locomotive rotating electrical equipment",
      excerpt: "Helpful Tips - Locomotive rotating electrical equipment",
      date: "July 5, 2021",
      author: "S&S Sales and Leasing",
      category: "Company News",
      image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 56,
      title: "EMD SD10 Locomotive for sale",
      excerpt: "EMD SD10 Locomotive for sale",
      date: "June 20, 2021",
      author: "S&S Sales and Leasing",
      category: "Locomotives",
      image: "https://images.unsplash.com/photo-1496262967815-132206202600?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 57,
      title: "Locomotive Specialists",
      excerpt: "Locomotive Specialists",
      date: "June 5, 2021",
      author: "S&S Sales and Leasing",
      category: "Company News",
      image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 58,
      title: "Discount offers on Locomotive Parts",
      excerpt: "Discount offers on Locomotive Parts",
      date: "May 20, 2021",
      author: "S&S Sales and Leasing",
      category: "Parts & Components",
      image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 59,
      title: "Locomotive for sale",
      excerpt: "Locomotive for sale",
      date: "May 5, 2021",
      author: "S&S Sales and Leasing",
      category: "Locomotives",
      image: "https://images.unsplash.com/photo-1496262967815-132206202600?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 60,
      title: "SD40-2 Locomotive For Sale",
      excerpt: "SD40-2 Locomotive For Sale",
      date: "April 20, 2021",
      author: "S&S Sales and Leasing",
      category: "Locomotives",
      image: "https://images.unsplash.com/photo-1563207153-f403bf289096?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 61,
      title: "SD9 Locomotive For Sale",
      excerpt: "SD9 Locomotive For Sale",
      date: "April 5, 2021",
      author: "S&S Sales and Leasing",
      category: "Locomotives",
      image: "https://images.unsplash.com/photo-1496262967815-132206202600?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 62,
      title: "Traction Motor and Generator Rebuilds",
      excerpt: "Traction Motor and Generator Rebuilds",
      date: "March 20, 2021",
      author: "S&S Sales and Leasing",
      category: "Parts & Components",
      image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 63,
      title: "Main Generators for sale",
      excerpt: "Main Generators for sale",
      date: "March 5, 2021",
      author: "S&S Sales and Leasing",
      category: "Parts & Components",
      image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 64,
      title: "Used Locomotive Industry",
      excerpt: "Used Locomotive Industry",
      date: "February 20, 2021",
      author: "S&S Sales and Leasing",
      category: "Company News",
      image: "https://images.unsplash.com/photo-1563207153-f403bf289096?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 65,
      title: "Locomotive Traction Motors",
      excerpt: "Locomotive Traction Motors",
      date: "February 5, 2021",
      author: "S&S Sales and Leasing",
      category: "Parts & Components",
      image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 66,
      title: "Thanks to our staff",
      excerpt: "Thanks to our staff",
      date: "January 20, 2021",
      author: "S&S Sales and Leasing",
      category: "Company News",
      image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 67,
      title: "Picking the right Locomotive...",
      excerpt: "Picking the right Locomotive...",
      date: "January 5, 2021",
      author: "S&S Sales and Leasing",
      category: "Company News",
      image: "https://images.unsplash.com/photo-1563207153-f403bf289096?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 68,
      title: "S&S Sales and Leasing is here to help your Railroad.",
      excerpt: "S&S Sales and Leasing is here to help your Railroad.",
      date: "December 20, 2020",
      author: "S&S Sales and Leasing",
      category: "Company News",
      image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 69,
      title: "How can a Rebuilt Used Locomotive help your Railroad?",
      excerpt: "How can a Rebuilt Used Locomotive help your Railroad?",
      date: "December 5, 2020",
      author: "S&S Sales and Leasing",
      category: "Company News",
      image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 70,
      title: "Finding Power",
      excerpt: "Finding Power",
      date: "November 20, 2020",
      author: "S&S Sales and Leasing",
      category: "Company News",
      image: "https://images.unsplash.com/photo-1563207153-f403bf289096?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 71,
      title: "Locomotive For Sale",
      excerpt: "Locomotive For Sale",
      date: "November 5, 2020",
      author: "S&S Sales and Leasing",
      category: "Locomotives",
      image: "https://images.unsplash.com/photo-1496262967815-132206202600?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 72,
      title: "Hybrid Locomotive Power!",
      excerpt: "Hybrid Locomotive Power!",
      date: "October 20, 2020",
      author: "S&S Sales and Leasing",
      category: "Locomotives",
      image: "https://images.unsplash.com/photo-1563207153-f403bf289096?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 73,
      title: "Helpful Tip to Keep your locomotive critter free!",
      excerpt: "Helpful Tip to Keep your locomotive critter free!",
      date: "October 5, 2020",
      author: "S&S Sales and Leasing",
      category: "Company News",
      image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 74,
      title: "Load Regulators Available",
      excerpt: "Load Regulators Available",
      date: "September 20, 2020",
      author: "S&S Sales and Leasing",
      category: "Parts & Components",
      image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 75,
      title: "Happy Labor Day",
      excerpt: "Happy Labor Day",
      date: "September 5, 2020",
      author: "S&S Sales and Leasing",
      category: "Company News",
      image: "https://images.unsplash.com/photo-1563207153-f403bf289096?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 76,
      title: "Helping you find the proper locomotive to fit your needs",
      excerpt: "Helping you find the proper locomotive to fit your needs",
      date: "August 20, 2020",
      author: "S&S Sales and Leasing",
      category: "Company News",
      image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 77,
      title: "How can I help you?",
      excerpt: "How can I help you?",
      date: "August 5, 2020",
      author: "S&S Sales and Leasing",
      category: "Company News",
      image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 78,
      title: "I am excited to announce!!!",
      excerpt: "I am excited to announce!!!",
      date: "July 20, 2020",
      author: "S&S Sales and Leasing",
      category: "Company News",
      image: "https://images.unsplash.com/photo-1563207153-f403bf289096?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 79,
      title: "New to Twitter and Facebook",
      excerpt: "New to Twitter and Facebook",
      date: "July 5, 2020",
      author: "S&S Sales and Leasing",
      category: "Company News",
      image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 80,
      title: "Thanks to our Customers",
      excerpt: "Thanks to our Customers",
      date: "June 20, 2020",
      author: "S&S Sales and Leasing",
      category: "Company News",
      image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 81,
      title: "Let us be your Locomotive Parts Supplier",
      excerpt: "Let us be your Locomotive Parts Supplier",
      date: "June 5, 2020",
      author: "S&S Sales and Leasing",
      category: "Company News",
      image: "https://images.unsplash.com/photo-1563207153-f403bf289096?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 82,
      title: "Keeping up with the changing times",
      excerpt: "Keeping up with the changing times",
      date: "May 20, 2020",
      author: "S&S Sales and Leasing",
      category: "Company News",
      image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 83,
      title: "S&S Sales and Leasing Changing Website",
      excerpt: "S&S Sales and Leasing Changing Website",
      date: "May 5, 2020",
      author: "S&S Sales and Leasing",
      category: "Company News",
      image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
  ];

  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = posts.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(posts.length / postsPerPage);

  const paginate = (pageNumber: number) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex flex-col w-full">
      {/* Header */}
      <section className="bg-slate-900 text-white py-16">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Our Blog</h1>
          <p className="text-xl text-slate-300">
            Stay up to date with the latest news, inventory updates, and industry insights from S&S Sales and Leasing.
          </p>
        </div>
      </section>

      {/* Blog Listing */}
      <section className="py-20 bg-slate-50 min-h-screen">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {currentPosts.map((post) => (
              <article key={post.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col transition-transform hover:-translate-y-1 hover:shadow-md">
                <div className="aspect-video w-full relative overflow-hidden">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                    {post.category}
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      {post.author}
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-slate-900 mb-3 line-clamp-2 hover:text-green-700 transition-colors">
                    <Link to={`/blog`}>{post.title}</Link>
                  </h2>
                  <p className="text-slate-600 mb-6 line-clamp-3 flex-grow">
                    {post.excerpt}
                  </p>
                  <Link 
                    to={`/blog`} 
                    className="inline-flex items-center text-green-700 font-semibold hover:text-green-800 transition-colors mt-auto"
                  >
                    Read More <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-16 flex justify-center">
              <nav className="flex items-center gap-2 flex-wrap justify-center">
                <button 
                  onClick={() => paginate(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="w-10 h-10 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50 hover:text-green-700 transition-colors disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:text-slate-500"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((number) => {
                  // Show first page, last page, current page, and pages immediately surrounding current page
                  if (
                    number === 1 || 
                    number === totalPages || 
                    (number >= currentPage - 1 && number <= currentPage + 1)
                  ) {
                    return (
                      <button 
                        key={number}
                        onClick={() => paginate(number)}
                        className={`w-10 h-10 rounded-lg flex items-center justify-center font-medium transition-colors ${
                          currentPage === number 
                            ? "bg-green-600 text-white border border-green-600" 
                            : "border border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-green-700"
                        }`}
                      >
                        {number}
                      </button>
                    );
                  } else if (
                    number === currentPage - 2 || 
                    number === currentPage + 2
                  ) {
                    return <span key={number} className="px-1 text-slate-400">...</span>;
                  }
                  return null;
                })}

                <button 
                  onClick={() => paginate(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="w-10 h-10 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50 hover:text-green-700 transition-colors disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:text-slate-500"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </nav>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

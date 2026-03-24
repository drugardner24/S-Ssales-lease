import { useState, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search, Filter, Phone, ChevronLeft, ChevronRight } from "lucide-react";

export default function Inventory() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";
  
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  const categories = [
    "All",
    "Locomotives",
    "Prime movers",
    "Traction Motors",
    "Main Generators",
    "Auxiliary generators",
    "Compressors",
    "Wheels sets",
    "Miscellaneous components",
    "Equipment",
    "Rail Cars",
    "No Longer Available",
    "Locomotive Air Brake",
    "Locomotive Resistors",
    "Locomotive Qualification Projects",
    "S&S Locomotive Lease Fleet"
];
  
  const inventoryItems = [
    {
        "id": 1,
        "title": "MP15DC Locomotive",
        "category": "Locomotives",
        "price": "Available for Sale or Lease",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/210/result_IMG8484-2.jpg",
        "specs": [
            "Condition: Re-qualified",
            "Ready for shipment"
        ]
    },
    {
        "id": 2,
        "title": "SW1001 Switcher Locomotive",
        "category": "Locomotives",
        "price": "Available for Sale or Lease",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/206/result_IMG5164.jpg",
        "specs": [
            "Condition: Ready for Service"
        ]
    },
    {
        "id": 3,
        "title": "54\" Fan Assembly",
        "category": "Miscellaneous components",
        "price": "New Old Stock",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/201/result_2814640---Fan-Assembly-.jpg",
        "specs": [
            "Condition: New Old Stock"
        ]
    },
    {
        "id": 4,
        "title": "GP15 Locomotive",
        "category": "Locomotives",
        "price": "Available Now",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/193/result_IMG0133-2.jpg",
        "specs": [
            "Condition: Rebuilt"
        ]
    },
    {
        "id": 5,
        "title": "7 Groove Sheave",
        "category": "Miscellaneous components",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/192/result_image2.jpg",
        "specs": [
            "Condition: RTO"
        ]
    },
    {
        "id": 6,
        "title": "MP15 AC Locomotive",
        "category": "Locomotives",
        "price": "Available for Lease or Sale",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/89/result_20251005172047.jpg",
        "specs": [
            "Condition: Excellent"
        ]
    },
    {
        "id": 7,
        "title": "Locomotive Seat",
        "category": "Miscellaneous components",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/86/result_IMG8690.jpg",
        "specs": [
            "Condition: Re-qualified"
        ]
    },
    {
        "id": 8,
        "title": "EMD GP38 Locomotive",
        "category": "Locomotives",
        "price": "Available for Lease",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/81/result_IMG0282.jpg",
        "specs": [
            "Condition: Ready for Service"
        ]
    },
    {
        "id": 9,
        "title": "Rebuilt Traction Motor",
        "category": "Traction Motors",
        "price": "For Sale",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/51/result_Traction-Motor.jpg",
        "specs": [
            "Condition: Rebuilt"
        ]
    },
    {
        "id": 10,
        "title": "SW 1500 Switcher Locomotive",
        "category": "Locomotives",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/50/result_sw1500-2-sold.jpg",
        "specs": [
            "Condition: Re-qualified"
        ]
    },
    {
        "id": 11,
        "title": "MP15DC Locomotive Available for Sale or Lease",
        "category": "Locomotives",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/210/result_IMG8484-2.jpg",
        "specs": [
            "Condition: S&S sales and leasing currently has an MP15 DC ..."
        ]
    },
    {
        "id": 12,
        "title": "GP38-2 Locomotive NOW Available for Sale or Lease",
        "category": "Locomotives",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/116/result_CA837C73-461F-4567-8C99-6E7000A5A6EB.jpg",
        "specs": [
            "Condition: S&S Sales and Leasing has a good inventory of G..."
        ]
    },
    {
        "id": 13,
        "title": "MP15 AC Locomotive Available for Lease",
        "category": "Locomotives",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/89/result_20251005172047.jpg",
        "specs": [
            "Condition: You are looking at a beautiful MP15 AC Locomoti..."
        ]
    },
    {
        "id": 14,
        "title": "GP38-2 - Unit #2273",
        "category": "Locomotives",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/219/result_crop_med_IMG8603.jpg",
        "specs": [
            "Condition: S&S sales and leasing has a nice GP38-2 availab..."
        ]
    },
    {
        "id": 15,
        "title": "GP38-2 - Unit # 2220",
        "category": "Locomotives",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/218/result_IMG8413.jpg",
        "specs": [
            "Condition: S&S sales and leasing has a nice GP38-2 availab..."
        ]
    },
    {
        "id": 16,
        "title": "GP38-2 - Unit # 2343",
        "category": "Locomotives",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/216/result_IMG8861.jpg",
        "specs": [
            "Condition: S&S sales and leasing has a nice GP38-2 availab..."
        ]
    },
    {
        "id": 17,
        "title": "GP38-2 - Unit # 2041",
        "category": "Locomotives",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/215/result_IMG8325.jpg",
        "specs": [
            "Condition: S&S sales and leasing has a nice GP38-2 availab..."
        ]
    },
    {
        "id": 18,
        "title": "GP38-2 - Unit # 2040",
        "category": "Locomotives",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/214/result_crop_med_IMG8783.jpg",
        "specs": [
            "Condition: S&S sales and leasing has a nice GP38-2 availab..."
        ]
    },
    {
        "id": 19,
        "title": "GP15 Switcher Locomotive available for sale or lease!",
        "category": "Locomotives",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/213/result_IMG2141.jpg",
        "specs": [
            "Condition: S&S Sales and Leasing has a nice GP15 locomotiv..."
        ]
    },
    {
        "id": 20,
        "title": "SD60M Locomotive Available for Sale or Lease",
        "category": "Locomotives",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/207/result_IMG5275.jpg",
        "specs": [
            "Condition: S&S Sales and Leasing currently has an SD60M Lo..."
        ]
    },
    {
        "id": 21,
        "title": "GP9 Switcher locomotive Available Now",
        "category": "Locomotives",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/205/result_IMG7571.jpg",
        "specs": [
            "Condition: S&S Sales and Leasing currently has a very nice..."
        ]
    },
    {
        "id": 22,
        "title": "SW1500 Switcher Locomotive Available",
        "category": "Locomotives",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/84/result_Sw1500-Sold.jpg",
        "specs": [
            "Condition: S&S Sales and Leasing just added some SW1500 lo..."
        ]
    },
    {
        "id": 23,
        "title": "EMD GP38 Locomotive NOW available for Sale or Lease",
        "category": "Locomotives",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/81/result_IMG0282.jpg",
        "specs": [
            "Condition: You are looking at an EMD GP38 Locomotive now a..."
        ]
    },
    {
        "id": 24,
        "title": "SD40-2 Locomotive For Sale",
        "category": "Locomotives",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/78/result_IMG2283-2.jpg",
        "specs": [
            "Condition: S&S Sales and Leasing has some SD40-2's in our ..."
        ]
    },
    {
        "id": 25,
        "title": "Locomotive Prime Mover Available - 16-710G3A",
        "category": "Prime movers",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/203/result_16-710-Prime-Mover-1.jpg",
        "specs": [
            "Condition: S&S Sales and Leasing has a 16-710 prime mover ..."
        ]
    },
    {
        "id": 26,
        "title": "Locomotive Prime Movers",
        "category": "Prime movers",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/179/result_IMG1468.jpg",
        "specs": [
            "Condition: S&S Sales and Leasing has a great inventory of ..."
        ]
    },
    {
        "id": 27,
        "title": "FDL16 Prime Mover Available",
        "category": "Prime movers",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/110/result_IMG1886.jpg",
        "specs": [
            "Condition: S&S Sales and Leasing, your locomotive parts su..."
        ]
    },
    {
        "id": 28,
        "title": "16-645E Prime Mover For Sale",
        "category": "Prime movers",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/3/result_16-645E-07.jpg",
        "specs": [
            "Condition: 16-645E Prime Mover Fully Re-qualified availabl..."
        ]
    },
    {
        "id": 29,
        "title": "GE 752 Traction Motors",
        "category": "Traction Motors",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/174/result_IMG3628.jpg",
        "specs": [
            "Condition: S&S Sales and Leasing has a large inventory of ..."
        ]
    },
    {
        "id": 30,
        "title": "Traction Motor Combo",
        "category": "Traction Motors",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/108/result_image001.jpg",
        "specs": [
            "Condition: You are looking at a traction motor combo. We h..."
        ]
    },
    {
        "id": 31,
        "title": "Traction Motor Blower Available",
        "category": "Traction Motors",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/61/result_photo-1.jpg",
        "specs": [
            "Condition: S&S Sales and Leasing has traction motor blower..."
        ]
    },
    {
        "id": 32,
        "title": "Rebuilt Traction Motor for Sale",
        "category": "Traction Motors",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/51/result_Traction-Motor.jpg",
        "specs": [
            "Condition: S&S Sales and Leasing always has Locomotive tra..."
        ]
    },
    {
        "id": 33,
        "title": "D77E Combos and D77E Traction Motor For Sale",
        "category": "Traction Motors",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/10/result_1.jpg",
        "specs": [
            "Condition: 65/12 Gear Ratio RTO Motors with Core Wheel Set..."
        ]
    },
    {
        "id": 34,
        "title": "D15C Main Generator",
        "category": "Main Generators",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/153/result_20190116115510.jpg",
        "specs": [
            "Condition: S&S Sales and Leasing has a Rebuilt D15C Main G..."
        ]
    },
    {
        "id": 35,
        "title": "AR10 Main Generator",
        "category": "Main Generators",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/107/result_SAM0157.jpg",
        "specs": [
            "Condition: You are looking at an AR10 Main Generator we've..."
        ]
    },
    {
        "id": 36,
        "title": "Main Generators For Sale",
        "category": "Main Generators",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/15/result_AR10-Back-Corner-View-1.jpg",
        "specs": [
            "Condition: RTO – Requalified and Rebuilt With Warranty – A..."
        ]
    },
    {
        "id": 37,
        "title": "D32P Main Generator For Sale",
        "category": "Main Generators",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/2/result_D32P-Main-Generator-5-.jpg",
        "specs": [
            "Condition: D32P Main Generator Fully Rebuilt Available for..."
        ]
    },
    {
        "id": 38,
        "title": "18KW DC Auxiliary Generator for sale",
        "category": "Auxiliary generators",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/62/result_Complete-001.jpg",
        "specs": [
            "Condition: S&S Sales and Leasing has a newly rebuilt 18KW ..."
        ]
    },
    {
        "id": 39,
        "title": "Auxiliary Generators For Sale",
        "category": "Auxiliary generators",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/14/result_a.jpg",
        "specs": [
            "Condition: RTO – Requalified and rebuilt With Warranty Ava..."
        ]
    },
    {
        "id": 40,
        "title": "Locomotive Compressor - New Old Stock - Now Available",
        "category": "Compressors",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/202/result_IMG9567.jpg",
        "specs": [
            "Condition: S&S Sales and Leasing as a NEW - Old Stock - Co..."
        ]
    },
    {
        "id": 41,
        "title": "7 groove sheave",
        "category": "Compressors",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/192/result_image2.jpg",
        "specs": [
            "Condition: <img loading='lazy' src=\"https://www.sssalesand..."
        ]
    },
    {
        "id": 42,
        "title": "Locomotive Compressors",
        "category": "Compressors",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/166/result_IMG1723.jpg",
        "specs": [
            "Condition: S&S Sales and Leasing has locomotive compressor..."
        ]
    },
    {
        "id": 43,
        "title": "GG Bearing Locomotive Wheel Sets Available for Sale",
        "category": "Compressors",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/65/result_G.G-Loco-Wheel.jpg",
        "specs": [
            "Condition: S&S Sales and Leasing has GG Bearing Wheel Set ..."
        ]
    },
    {
        "id": 44,
        "title": "Bloomberg Locomotive Switcher Truck Frame",
        "category": "Wheels sets",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/198/result_image007.jpg",
        "specs": [
            "Condition: Bloomberg Locomotive Switcher Truck Frames avai..."
        ]
    },
    {
        "id": 46,
        "title": "D78 Combo",
        "category": "Wheels sets",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/88/result_D78-Combos.jpg",
        "specs": [
            "Condition: S&S Sales and Leasing has great D78 Combo Take ..."
        ]
    },
    {
        "id": 47,
        "title": "GG Bearing Wheel Sets Available",
        "category": "Wheels sets",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/72/result_photo-2.jpg",
        "specs": [
            "Condition: We currently have a large lot of Take Out Wheel..."
        ]
    },
    {
        "id": 48,
        "title": "Switcher Bearing Locomotive Wheel Sets For Sale",
        "category": "Wheels sets",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/68/result_Switchers.jpg",
        "specs": [
            "Condition: S&S Sales and Leasing currently have Swithcer B..."
        ]
    },
    {
        "id": 49,
        "title": "Hyatt Bearing Locomotive Wheel Sets Available for purchase",
        "category": "Wheels sets",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/67/result_Hyatt-Loco-Wheel.jpg",
        "specs": [
            "Condition: S&S Sales and Leasing currently have Hyatt Bear..."
        ]
    },
    {
        "id": 50,
        "title": "F Bearing Switcher Locomotive Wheel Sets For Sale",
        "category": "Wheels sets",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/66/result_F-Bearing-Wheel-Set.jpg",
        "specs": [
            "Condition: S&S Sales and Leasing currently have F Bearing ..."
        ]
    },
    {
        "id": 52,
        "title": "Rachet style hand brake",
        "category": "Miscellaneous components",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/211/result_Screen-Shot-2025-10-01-at-3.49.40-PM.png",
        "specs": [
            "Condition: S&S currently has new and rebuilt both right an..."
        ]
    },
    {
        "id": 53,
        "title": "Locomotive Cooling Fan",
        "category": "Miscellaneous components",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/176/result_image003.jpg",
        "specs": [
            "Condition: S&S Sales and Leasing has some nice locomotive ..."
        ]
    },
    {
        "id": 54,
        "title": "GE Locomotive Parts",
        "category": "Miscellaneous components",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/111/result_fullsizeoutput5c.jpg",
        "specs": [
            "Condition: S&S Sales and Leasing has a large inventory of ..."
        ]
    },
    {
        "id": 57,
        "title": "Locomotive Fuel oil filter",
        "category": "Miscellaneous components",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/106/result_8479355.jpg",
        "specs": [
            "Condition: Your Locomotive Parts Supplier Locomotive Fuel/..."
        ]
    },
    {
        "id": 58,
        "title": "Locomotive Isolation Switch",
        "category": "Miscellaneous components",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/105/result_8213289.jpg",
        "specs": [
            "Condition: Your locomotive parts supplier Locomotive Isola..."
        ]
    },
    {
        "id": 59,
        "title": "Locomotive Relay Switch",
        "category": "Miscellaneous components",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/104/result_8369154.jpg",
        "specs": [
            "Condition: Your Locomotive Part Supplier Locomotive Relay ..."
        ]
    },
    {
        "id": 60,
        "title": "Locomotive Dynamic Auto Controller",
        "category": "Miscellaneous components",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/103/result_8226959.jpg",
        "specs": [
            "Condition: Your locomotive parts supplier Locomotive used ..."
        ]
    },
    {
        "id": 61,
        "title": "Locomotive Door Handle",
        "category": "Miscellaneous components",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/102/result_8069798.jpg",
        "specs": [
            "Condition: S&S Sales and Leasing is your locomotive parts ..."
        ]
    },
    {
        "id": 62,
        "title": "Locomotive Pressure Switch",
        "category": "Miscellaneous components",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/101/result_IMG3185.jpg",
        "specs": [
            "Condition: S&S Sales and Leasing is your locomotive parts ..."
        ]
    },
    {
        "id": 63,
        "title": "Locomotive Snow Plow",
        "category": "Miscellaneous components",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/90/result_Locomotive-Snow-Plow-For-Sale.jpg",
        "specs": [
            "Condition: S&S Sales and Leasing currently has a large num..."
        ]
    },
    {
        "id": 65,
        "title": "Kim Hot Start",
        "category": "Miscellaneous components",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/79/result_Kim-Hot-Start.jpg",
        "specs": [
            "Condition: Locomotive Kim Hot Start - New condition - Wate..."
        ]
    },
    {
        "id": 66,
        "title": "Men At Work Blue Light",
        "category": "Miscellaneous components",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/73/result_IMG4389.jpg",
        "specs": [
            "Condition: New to S&S Sales and Leasing inventory, Men at ..."
        ]
    },
    {
        "id": 72,
        "title": "Locomotive Load Box",
        "category": "Equipment",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/119/result_IMG3433.jpg",
        "specs": [
            "Condition: S&S Sales and Leasing currently has grid hatche..."
        ]
    },
    {
        "id": 74,
        "title": "6 Cylinder Compressor",
        "category": "No Longer Available",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/189/result_locomotive-compressor-sold.jpg",
        "specs": [
            "Condition: S&S Sales and Leasing has a very nice 6 cylinde..."
        ]
    },
    {
        "id": 75,
        "title": "GP38AC Locomotive For Sale or Lease",
        "category": "No Longer Available",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/199/result_crop_med_ajaximagesold.jpg",
        "specs": [
            "Condition: S&S Sales and Leasing recently SOLD this GP38AC..."
        ]
    },
    {
        "id": 76,
        "title": "GP39-2 Locomotive available for Sale or Lease",
        "category": "No Longer Available",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/197/result_gp39-2-sold.jpg",
        "specs": [
            "Condition: S&S Sales and Leasing has some GP39-2 locomotiv..."
        ]
    },
    {
        "id": 77,
        "title": "GP40-3 Available",
        "category": "No Longer Available",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/195/result_gp40-2-sold.jpg",
        "specs": [
            "Condition: S&S Sales and Leasing just added some nice GP40..."
        ]
    },
    {
        "id": 78,
        "title": "GEB13 Traction Motors",
        "category": "No Longer Available",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/188/result_GEB13-traction-motor-sold.jpg",
        "specs": [
            "Condition: S&S Sales and Leasing has some very nice GEB13 ..."
        ]
    },
    {
        "id": 79,
        "title": "SW600 Switcher locomotive Available",
        "category": "No Longer Available",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/185/result_Screenshot-2025-12-04-150535.jpg",
        "specs": [
            "Condition: S&S Sales and Leasing has a very nice SW600 loc..."
        ]
    },
    {
        "id": 80,
        "title": "SW900 Switcher Locomotive Available",
        "category": "No Longer Available",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/183/result_SW900-sold.jpg",
        "specs": [
            "Condition: S&S Sales and Leasing has a very nice SW900 ava..."
        ]
    },
    {
        "id": 81,
        "title": "GS14B Switcher Locomotive",
        "category": "No Longer Available",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/180/result_GS14B-sold.jpg",
        "specs": [
            "Condition: GS14B Switcher Locomotive - Ultra Low Emissions..."
        ]
    },
    {
        "id": 82,
        "title": "SW10 Switcher Locomotive Available",
        "category": "No Longer Available",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/178/result_sw10-sold.jpg",
        "specs": [
            "Condition: S&S Sales and Leasing has a very nice SW10 loco..."
        ]
    },
    {
        "id": 83,
        "title": "Gradall Excavator XL3100",
        "category": "No Longer Available",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/177/result_Gradall-Excavator-SX3100-SOLD.jpg",
        "specs": [
            "Condition: You are looking at a 2004 Gradall XL3100 Excava..."
        ]
    },
    {
        "id": 84,
        "title": "GP39 Locomotive Available for Sale or Lease",
        "category": "No Longer Available",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/175/result_GP39-SOLD.jpg",
        "specs": [
            "Condition: S&S Sales and Leasing currently has a very nice..."
        ]
    },
    {
        "id": 85,
        "title": "GE 12R Series II Locomotive Radio",
        "category": "No Longer Available",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/118/result_Locomotive-Radio-SOLD.jpg",
        "specs": [
            "Condition: S&S Sales and Leasing has a large inventory of ..."
        ]
    },
    {
        "id": 86,
        "title": "65 Ton GE Locomotive For Sale",
        "category": "No Longer Available",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/100/result_65-Ton-GE-Locomotive-SOLD.jpg",
        "specs": [
            "Condition: You are looking at a 65 Ton GE Locomotive Recen..."
        ]
    },
    {
        "id": 87,
        "title": "GP10 Available for Lease or Purchase",
        "category": "No Longer Available",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/87/result_GP10-SOLD.jpg",
        "specs": [
            "Condition: We have a very nice GP10 locomotive that just c..."
        ]
    },
    {
        "id": 88,
        "title": "40' Flat Car for Sale",
        "category": "No Longer Available",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/85/result_40-Flat-Cart-SOLD.jpg",
        "specs": [
            "Condition: You are looking at a 40 foot flat car. Currentl..."
        ]
    },
    {
        "id": 90,
        "title": "SW900 Locomotive For Sale or Lease",
        "category": "No Longer Available",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/83/result_SW900-2-SOLD.jpg",
        "specs": [
            "Condition: You are looking at an SW900 Locomotive. Beautif..."
        ]
    },
    {
        "id": 91,
        "title": "SD38-2 Locomotive for Sale",
        "category": "No Longer Available",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/82/result_sd38-2-sold.jpg",
        "specs": [
            "Condition: This is a paint primed SD38-2 Locomotive for sa..."
        ]
    },
    {
        "id": 92,
        "title": "SW1200 Locomotive For Sale",
        "category": "No Longer Available",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/80/result_1109-locomotive-sold.jpg",
        "specs": [
            "Condition: S&S Sales and Leasing recently sold out of our ..."
        ]
    },
    {
        "id": 93,
        "title": "B40-8 Locomotive For Sale",
        "category": "No Longer Available",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/77/result_b40-8-locomotive-sold.jpg",
        "specs": [
            "Condition: This B40-8 Locomotive is new on the Market. Loc..."
        ]
    },
    {
        "id": 94,
        "title": "Locomotive C-1 Strainer/Check Valve",
        "category": "Locomotive Air Brake",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/144/result_Screen-Shot-2018-11-09-at-4.36.33-PM.png",
        "specs": [
            "Condition: Locomotive C-1 Strainer/Check Valve Rebuilt and..."
        ]
    },
    {
        "id": 95,
        "title": "Locomotive MU2A Valve",
        "category": "Locomotive Air Brake",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/142/result_Screen-Shot-2018-11-09-at-4.30.58-PM.png",
        "specs": [
            "Condition: MU2A Locomotive Valve 26 Air Valve Rebuilt and ..."
        ]
    },
    {
        "id": 96,
        "title": "Locomotive 26-F Service Portion",
        "category": "Locomotive Air Brake",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/141/result_Screen-Shot-2018-11-09-at-4.29.46-PM.png",
        "specs": [
            "Condition: Locomotive 26-F Service Portion for 26 air brak..."
        ]
    },
    {
        "id": 97,
        "title": "Locomotive 26-F Quick Release Valve",
        "category": "Locomotive Air Brake",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/140/result_Screen-Shot-2018-11-09-at-4.29.14-PM.png",
        "specs": [
            "Condition: Locomotive 26-F Quick Release Valve for 26 Air ..."
        ]
    },
    {
        "id": 98,
        "title": "H-5 Relay air brake valve",
        "category": "Locomotive Air Brake",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/130/result_Screen-Shot-2018-11-09-at-2.25.26-PM.png",
        "specs": [
            "Condition: H-5 Relay Locomotive air brake valve Rebuilt an..."
        ]
    },
    {
        "id": 99,
        "title": "Distributor Valve",
        "category": "Locomotive Air Brake",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/127/result_Screen-Shot-2018-11-09-at-2.23.59-PM.png",
        "specs": [
            "Condition: 6K or 6KR Distributor Valve, with Type A Safety..."
        ]
    },
    {
        "id": 100,
        "title": "J-1.6-16 Valve",
        "category": "Locomotive Air Brake",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/126/result_Screen-Shot-2018-11-09-at-2.21.41-PM.png",
        "specs": [
            "Condition: J-1.6-16 Valve for locomotive 26L Air Brake Sys..."
        ]
    },
    {
        "id": 101,
        "title": "P2A Penalty Valve",
        "category": "Locomotive Air Brake",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/125/result_Screen-Shot-2018-11-09-at-2.19.36-PM.png",
        "specs": [
            "Condition: P2A Penalty Valve for Locomotive 26L Air Brake ..."
        ]
    },
    {
        "id": 102,
        "title": "SA-26 Independent Valve",
        "category": "Locomotive Air Brake",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/124/result_Screen-Shot-2018-11-09-at-2.18.14-PM.png",
        "specs": [
            "Condition: SAS-26 Independent for 26 Air Brake System - Re..."
        ]
    },
    {
        "id": 103,
        "title": "26C Automatic Brake Valve",
        "category": "Locomotive Air Brake",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/122/result_Screen-Shot-2018-11-09-at-10.19.34-AM.png",
        "specs": [
            "Condition: 26C Automatic Brake Valve - Take out and Rebuil..."
        ]
    },
    {
        "id": 104,
        "title": "26-F Quick Release Valve",
        "category": "Locomotive Air Brake",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/121/result_Screen-Shot-2018-11-09-at-10.16.55-AM.png",
        "specs": [
            "Condition: 26-F Quick Release Valve for 26L air brake syst..."
        ]
    },
    {
        "id": 105,
        "title": "#8 Vent Valve",
        "category": "Locomotive Air Brake",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/120/result_Screen-Shot-2018-11-09-at-10.11.18-AM.png",
        "specs": [
            "Condition: #8 Vent Valve for a 26L air brake system We sto..."
        ]
    },
    {
        "id": 106,
        "title": "Locomotive Resistor.. RE5- 3.75/3.75 Ohms 400 watt",
        "category": "Locomotive Resistors",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/143/result_Screen-Shot-2018-11-09-at-4.34.29-PM.png",
        "specs": [
            "Condition: Locomotive Resistor.. RE5- 3.75/3.75 Ohms 400 w..."
        ]
    },
    {
        "id": 107,
        "title": "SD70 Mac Qualification Project",
        "category": "Locomotive Qualification Projects",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/186/result_IMG6435.jpg",
        "specs": [
            "Condition: Call for details"
        ]
    },
    {
        "id": 108,
        "title": "GP15 Locomotive Available now!",
        "category": "S&S Locomotive Lease Fleet",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/193/result_IMG0133-2.jpg",
        "specs": [
            "Condition: S&S Sales and Leasing has a nice GP15 locomotiv..."
        ]
    },
    {
        "id": 111,
        "title": "SW1001 Switcher Locomotive now part of our lease fleet!",
        "category": "S&S Locomotive Lease Fleet",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/206/result_IMG5164.jpg",
        "specs": [
            "Condition: we just completed the qualification work scope ..."
        ]
    },
    {
        "id": 112,
        "title": "SW1000 Switcher Locomotive Coming Soon",
        "category": "S&S Locomotive Lease Fleet",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/204/result_IMG9881.jpg",
        "specs": [
            "Condition: Call for details"
        ]
    },
    {
        "id": 113,
        "title": "GP38-2 Locomotive Ready to work",
        "category": "S&S Locomotive Lease Fleet",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/182/result_IMG6436.jpg",
        "specs": [
            "Condition: S&S Sales and Leasing just completed the qualif..."
        ]
    },
    {
        "id": 114,
        "title": "SW1000 Locomotive Available for Lease",
        "category": "S&S Locomotive Lease Fleet",
        "price": "Call for Pricing",
        "image": "https://www.sssalesandleasing.com/uploads/listing_mgr/159/result_SSRX-SW1000--8.jpg",
        "specs": [
            "Condition: S&S Sales and Leasing has a very nice SW1000 ne..."
        ]
    }
];

  const filteredItems = useMemo(() => {
    return inventoryItems.filter(item => {
      const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
      const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            item.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredItems.slice(indexOfFirstItem, indexOfLastItem);

  const paginate = (pageNumber: number) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setCurrentPage(1);
    if (category === "All") {
      searchParams.delete("category");
    } else {
      searchParams.set("category", category);
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="flex flex-col w-full">
      {/* Header */}
      <section className="bg-slate-900 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">View Our Inventory</h1>
          <p className="text-xl text-slate-300 max-w-2xl">
            We have an extensive inventory of rebuilt, re-qualified and Running Take Out (RTO) components currently available and ready for shipment.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 bg-slate-50 min-h-screen">
        <div className="container mx-auto px-4 flex flex-col md:flex-row gap-8">
          
          {/* Sidebar Filters */}
          <aside className="w-full md:w-1/4">
            <Card className="sticky top-24 border-slate-200 shadow-sm">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Filter className="w-5 h-5" /> Categories
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <Input 
                      placeholder="Search inventory..." 
                      className="pl-9" 
                      value={searchQuery}
                      onChange={(e) => {
                        setSearchQuery(e.target.value);
                        setCurrentPage(1);
                      }}
                    />
                  </div>
                </div>
                
                <div>
                  <div className="space-y-2">
                    {categories.map((cat, i) => (
                      <label key={i} className="flex items-center gap-2 cursor-pointer">
                        <input 
                          type="radio" 
                          name="category" 
                          checked={selectedCategory === cat}
                          onChange={() => handleCategoryChange(cat)}
                          className="text-green-600 focus:ring-green-600" 
                        />
                        <span className="text-sm text-slate-700">{cat}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </aside>

          {/* Inventory Grid */}
          <div className="w-full md:w-3/4">
            <div className="flex justify-between items-center mb-6">
              <p className="text-slate-600 font-medium">Showing {filteredItems.length} results</p>
            </div>

            {filteredItems.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-lg text-slate-500">No items found matching your criteria.</p>
                <Button 
                  variant="outline" 
                  className="mt-4"
                  onClick={() => {
                    setSearchQuery("");
                    handleCategoryChange("All");
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            ) : (
              <>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {currentItems.map((item) => (
                    <Card key={item.id} className="overflow-hidden flex flex-col border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                      <div className="aspect-[4/3] relative overflow-hidden bg-slate-100">
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        <div className="absolute top-2 left-2 bg-slate-900 text-white text-xs font-bold px-2 py-1 rounded">
                          {item.category}
                        </div>
                      </div>
                      <CardHeader className="p-4 pb-2">
                        <CardTitle className="text-lg line-clamp-2 leading-tight">{item.title}</CardTitle>
                        <CardDescription className="text-green-700 font-bold text-lg mt-1">{item.price}</CardDescription>
                      </CardHeader>
                      <CardContent className="p-4 pt-0 flex-grow">
                        <ul className="text-sm text-slate-600 space-y-1 mt-2">
                          {item.specs.map((spec, i) => (
                            <li key={i} className="flex items-center gap-1.5">
                              <div className="w-1 h-1 bg-slate-400 rounded-full" /> {spec}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                      <CardFooter className="p-4 pt-0 flex gap-2">
                        <Button variant="accent" className="w-full" asChild>
                          <Link to="/contact">Request Pricing</Link>
                        </Button>
                      </CardFooter>
                    </Card>
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="mt-12 flex justify-center">
                    <nav className="flex items-center gap-2 flex-wrap justify-center">
                      <button 
                        onClick={() => paginate(currentPage - 1)}
                        disabled={currentPage === 1}
                        className="w-10 h-10 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50 hover:text-green-700 transition-colors disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:text-slate-500"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((number) => {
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
              </>
            )}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-slate-900 py-16 text-center border-t border-slate-800">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-white mb-4">Don't see what you're looking for?</h2>
          <p className="text-lg text-slate-400 mb-8 max-w-2xl mx-auto">
            If we don't have it, we will get it, just ask! We go the extra mile to assist you in keeping your railroad running safely.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" variant="accent" className="text-lg font-bold px-8 rounded-xl" asChild>
              <Link to="/contact">Contact Our Sourcing Team</Link>
            </Button>
            <Button size="lg" variant="outline" className="text-lg font-bold px-8 rounded-xl bg-transparent border-slate-600 text-white hover:bg-slate-800 hover:text-white" asChild>
              <a href="tel:801-451-2796"><Phone className="w-5 h-5 mr-2" /> Call 801.451.2796</a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

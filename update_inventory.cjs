const fs = require('fs');

const items = JSON.parse(fs.readFileSync('items.json', 'utf8'));

const originalItems = [
    {
      id: 1,
      title: "MP15DC Locomotive",
      category: "Locomotives",
      price: "Available for Sale or Lease",
      image: "https://www.sssalesandleasing.com/uploads/listing_mgr/210/result_IMG8484-2.jpg",
      specs: ["Condition: Re-qualified", "Ready for shipment"]
    },
    {
      id: 2,
      title: "SW1001 Switcher Locomotive",
      category: "Locomotives",
      price: "Available for Sale or Lease",
      image: "https://www.sssalesandleasing.com/uploads/listing_mgr/206/result_IMG5164.jpg",
      specs: ["Condition: Ready for Service"]
    },
    {
      id: 3,
      title: '54" Fan Assembly',
      category: "Miscellaneous components",
      price: "New Old Stock",
      image: "https://www.sssalesandleasing.com/uploads/listing_mgr/201/result_2814640---Fan-Assembly-.jpg",
      specs: ["Condition: New Old Stock"]
    },
    {
      id: 4,
      title: "GP15 Locomotive",
      category: "Locomotives",
      price: "Available Now",
      image: "https://www.sssalesandleasing.com/uploads/listing_mgr/193/result_IMG0133-2.jpg",
      specs: ["Condition: Rebuilt"]
    },
    {
      id: 5,
      title: "7 Groove Sheave",
      category: "Miscellaneous components",
      price: "Call for Pricing",
      image: "https://www.sssalesandleasing.com/uploads/listing_mgr/192/result_image2.jpg",
      specs: ["Condition: RTO"]
    },
    {
      id: 6,
      title: "MP15 AC Locomotive",
      category: "Locomotives",
      price: "Available for Lease or Sale",
      image: "https://www.sssalesandleasing.com/uploads/listing_mgr/89/result_20251005172047.jpg",
      specs: ["Condition: Excellent"]
    },
    {
      id: 7,
      title: "Locomotive Seat",
      category: "Miscellaneous components",
      price: "Call for Pricing",
      image: "https://www.sssalesandleasing.com/uploads/listing_mgr/86/result_IMG8690.jpg",
      specs: ["Condition: Re-qualified"]
    },
    {
      id: 8,
      title: "EMD GP38 Locomotive",
      category: "Locomotives",
      price: "Available for Lease",
      image: "https://www.sssalesandleasing.com/uploads/listing_mgr/81/result_IMG0282.jpg",
      specs: ["Condition: Ready for Service"]
    },
    {
      id: 9,
      title: "Rebuilt Traction Motor",
      category: "Traction Motors",
      price: "For Sale",
      image: "https://www.sssalesandleasing.com/uploads/listing_mgr/51/result_Traction-Motor.jpg",
      specs: ["Condition: Rebuilt"]
    },
    {
      id: 10,
      title: "SW 1500 Switcher Locomotive",
      category: "Locomotives",
      price: "Call for Pricing",
      image: "https://www.sssalesandleasing.com/uploads/listing_mgr/50/result_sw1500-2-sold.jpg",
      specs: ["Condition: Re-qualified"]
    }
];

// Combine and remove duplicates based on title
const allItems = [...originalItems, ...items];
const uniqueItemsMap = new Map();
for (const item of allItems) {
  if (!uniqueItemsMap.has(item.title)) {
    uniqueItemsMap.set(item.title, item);
  }
}
const finalItems = Array.from(uniqueItemsMap.values());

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

let inventoryFile = fs.readFileSync('src/pages/Inventory.tsx', 'utf8');

// Replace categories array
const categoriesRegex = /const categories = \[[\s\S]*?\];/;
inventoryFile = inventoryFile.replace(categoriesRegex, `const categories = ${JSON.stringify(categories, null, 4)};`);

// Replace inventoryItems array
const inventoryItemsRegex = /const inventoryItems = \[[\s\S]*?\];/;
inventoryFile = inventoryFile.replace(inventoryItemsRegex, `const inventoryItems = ${JSON.stringify(finalItems, null, 4)};`);

fs.writeFileSync('src/pages/Inventory.tsx', inventoryFile);
console.log('Updated Inventory.tsx');

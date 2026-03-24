const fs = require('fs');
const https = require('https');

const urls = [
  "https://www.sssalesandleasing.com/locomotive-parts/category/locomotives",
  "https://www.sssalesandleasing.com/locomotive-parts/category/prime-movers",
  "https://www.sssalesandleasing.com/locomotive-parts/category/traction-motors",
  "https://www.sssalesandleasing.com/locomotive-parts/category/main-generators",
  "https://www.sssalesandleasing.com/locomotive-parts/category/auxiliary-generators",
  "https://www.sssalesandleasing.com/locomotive-parts/category/compressors",
  "https://www.sssalesandleasing.com/locomotive-parts/category/wheels-sets",
  "https://www.sssalesandleasing.com/locomotive-parts/category/miscellaneous-components",
  "https://www.sssalesandleasing.com/locomotive-parts/category/equipment",
  "https://www.sssalesandleasing.com/locomotive-parts/category/rail-cars",
  "https://www.sssalesandleasing.com/locomotive-parts/category/no-longer-available",
  "https://www.sssalesandleasing.com/locomotive-parts/category/locomotive-air-brake",
  "https://www.sssalesandleasing.com/locomotive-parts/category/locomotive-resistors",
  "https://www.sssalesandleasing.com/locomotive-parts/category/locomotive-qualification-projects",
  "https://www.sssalesandleasing.com/locomotive-parts/category/s-s-locomotive-lease-fleet"
];

function fetchUrl(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        resolve(data);
      });
    }).on('error', (err) => {
      reject(err);
    });
  });
}

function decodeHtmlEntities(text) {
  return text.replace(/&amp;/g, '&')
             .replace(/&lt;/g, '<')
             .replace(/&gt;/g, '>')
             .replace(/&quot;/g, '"')
             .replace(/&#039;/g, "'")
             .replace(/&nbsp;/g, ' ')
             .replace(/\s+/g, ' ')
             .trim();
}

async function scrape() {
  const allItems = [];
  let id = 11; // Start from 11

  for (const url of urls) {
    try {
      const html = await fetchUrl(url);
      
      let category = url.split('/').pop().replace(/-/g, ' ');
      category = category.replace(/\b\w/g, l => l.toUpperCase());
      if (category === 'Locomotives') category = 'Locomotives';
      if (category === 'Prime Movers') category = 'Prime movers';
      if (category === 'Traction Motors') category = 'Traction Motors';
      if (category === 'Main Generators') category = 'Main Generators';
      if (category === 'Auxiliary Generators') category = 'Auxiliary generators';
      if (category === 'Wheels Sets') category = 'Wheels sets';
      if (category === 'Miscellaneous Components') category = 'Miscellaneous components';
      if (category === 'Rail Cars') category = 'Rail Cars';
      if (category === 'Locomotive Air Brake') category = 'Locomotive Air Brake';
      if (category === 'Locomotive Resistors') category = 'Locomotive Resistors';
      if (category === 'Locomotive Qualification Projects') category = 'Locomotive Qualification Projects';
      if (category === 'S S Locomotive Lease Fleet') category = 'S&S Locomotive Lease Fleet';

      const blocks = html.split('class="listing_mgr-listing');
      blocks.shift(); // remove first part

      for (const block of blocks) {
        let imageMatch = block.match(/<img[^>]*src="([^"]+)"/);
        let image = imageMatch ? imageMatch[1] : 'https://images.unsplash.com/photo-1496262967815-132206202600?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';
        if (image.startsWith('/')) {
          image = 'https://www.sssalesandleasing.com' + image;
        }
        
        // Use high-res image if possible
        image = image.replace('/large_', '/result_');

        let titleMatch = block.match(/<h1[^>]*>[\s\S]*?<a[^>]*>([\s\S]*?)<\/a>[\s\S]*?<\/h1>/);
        let title = titleMatch ? decodeHtmlEntities(titleMatch[1]) : 'Unknown Item';

        let descMatch = block.match(/<p>([\s\S]*?)<br\/>/);
        let desc = descMatch ? decodeHtmlEntities(descMatch[1]) : 'Call for details';

        allItems.push({
          id: id++,
          title: title,
          category: category,
          price: "Call for Pricing",
          image: image,
          specs: ["Condition: " + (desc.length > 50 ? desc.substring(0, 47) + "..." : desc)]
        });
      }
    } catch (e) {
      console.error("Error fetching " + url, e);
    }
  }
  
  fs.writeFileSync('items.json', JSON.stringify(allItems, null, 2));
  console.log("Found " + allItems.length + " items");
}

scrape();

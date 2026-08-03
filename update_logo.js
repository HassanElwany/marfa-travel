const fs = require('fs');
const path = require('path');

const dir = 'c:/Code/marftravel-host';
const files = [
  'index.html', 'about.html', 'corporate-travel.html', 'family-travel.html', 'offers.html', 'faq.html', 'quote.html', 'contact.html',
  'en/index.html', 'en/about.html', 'en/corporate-travel.html', 'en/family-travel.html', 'en/offers.html', 'en/faq.html', 'en/quote.html', 'en/contact.html'
];

files.forEach(file => {
  const filePath = path.join(dir, file);
  if(fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    content = content.replace(/<img src="\/assets\/images\/logo\/logo-svg\.svg" alt="([^"]+)" class="logo-img" onerror="this\.src='\/assets\/images\/logo\/removebg-logo\.png'([^"]*)">/g, '<img src="/assets/images/logo/removebg-logo.png" alt="$1" class="logo-img">');
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated ${file}`);
  }
});

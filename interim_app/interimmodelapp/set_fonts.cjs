const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf-8');
html = html.replace(/<link href="https:\/\/fonts.googleapis.com\/css2\?family=DM\+Sans.*?" rel="stylesheet">/, '<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Outfit:wght@400;500;600;700;800&display=swap" rel="stylesheet">');
fs.writeFileSync('index.html', html, 'utf-8');

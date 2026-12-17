// GitHub Pages has no SPA fallback: give /contact/ its own copy of the app shell.
const fs = require('fs');
const path = require('path');

const build = path.join(__dirname, '..', 'build');
const dir = path.join(build, 'contact');
fs.mkdirSync(dir, { recursive: true });
fs.copyFileSync(path.join(build, 'index.html'), path.join(dir, 'index.html'));
console.log('postbuild: wrote build/contact/index.html');

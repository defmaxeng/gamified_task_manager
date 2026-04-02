// Creates minimal valid PNG placeholder icons
const { writeFileSync } = require('fs');

// A minimal 1x1 PNG with purple color (#7c3aed)
// This is a valid PNG that will work as a placeholder icon
const minimalPNG = Buffer.from(
  '89504e470d0a1a0a0000000d49484452000000010000000108020000009001' +
  '2e00000000c4944415408d76360f8cf40000000020001e221bc330000000049454e44ae426082',
  'hex'
);

writeFileSync('./public/icon-192.png', minimalPNG);
writeFileSync('./public/icon-512.png', minimalPNG);
console.log('Placeholder icons created.');

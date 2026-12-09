'use strict';
// Copy the authoritative project licence and notices into both packaged components.
var fs = require('fs');
var path = require('path');
var root = path.join(__dirname, '..');
var license = fs.readFileSync(path.join(root, 'LICENSE'));
var notices = fs.readFileSync(path.join(root, 'docs', 'third-party.md'));
if (license.length < 34000 || license.toString('utf8').indexOf('GNU GENERAL PUBLIC LICENSE') === -1) {
    throw new Error('Missing or incomplete GPLv3 license');
}
['src', 'service'].forEach(function (dir) {
    fs.writeFileSync(path.join(root, dir, 'LICENSE'), license);
    fs.writeFileSync(path.join(root, dir, 'THIRD-PARTY.md'), notices);
});
console.log('GPLv3 license and third-party notices staged for app and service.');

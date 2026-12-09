'use strict';
// Export build-time Node.js bundled Mozilla roots, not custom local CAs.
var tls=require('tls'),fs=require('fs'),path=require('path');
var roots=tls.rootCertificates;
if(!Array.isArray(roots)||roots.length<50||!roots.every(function(p){return /^-----BEGIN CERTIFICATE-----[\s\S]+-----END CERTIFICATE-----\s*$/.test(p);})){throw new Error('Modern build Node.js with bundled CA roots required');}
var target=path.join(__dirname,'..','service','update-ca.pem');
fs.writeFileSync(target,roots.join('\n')+'\n','ascii');
console.log('Update CA bundle: '+roots.length+' roots · '+target);

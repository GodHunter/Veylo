'use strict';
var fs = require('fs');
var path = require('path');
var acorn = require('acorn');
var project = path.resolve(__dirname, '..');
var root = path.join(project, 'src');
var count = 0;
var failed = false;
function check(name, source) {
    try {
        acorn.parse(source, {ecmaVersion: 5, sourceType: 'script'});
        count++;
        console.log('[ES5 OK] ' + name);
    } catch (error) {
        failed = true;
        console.error('[ES5 FAIL] ' + name + ': ' + error.message);
    }
}
function walk(dir) {
    fs.readdirSync(dir).forEach(function(name) {
        if (name === 'node_modules' || name.charAt(0) === '.') { return; }
        var file = path.join(dir, name);
        if (fs.statSync(file).isDirectory()) { walk(file); }
        else if (/\.js$/i.test(name)) { check(path.relative(project, file), fs.readFileSync(file, 'utf8')); }
    });
}
walk(root);
walk(path.join(project, 'service'));
var html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
var scripts = /<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi;
var match;
while ((match = scripts.exec(html))) {
    if (!/\bsrc\s*=/i.test(match[1]) && match[2].trim()) {
        check('index.html inline script at line ' + (html.slice(0, match.index).split('\n').length), match[2]);
    }
}
if (!count || failed) { process.exitCode = 1; }

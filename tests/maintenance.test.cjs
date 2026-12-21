const test = require('node:test');
const assert = require('node:assert/strict');
const box=require('../box00');
test('rectangle',()=>assert.equal(box(5,3),'o---o\n|   |\no---o\n'));
test('single cell',()=>assert.equal(box(1,1),'o\n'));

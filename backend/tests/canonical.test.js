import test from 'node:test';
import assert from 'node:assert/strict';
import {canonicalize} from '../utils/canonical.js';
test('canonicalization is deterministic for nested objects',()=>{
  const a={b:2,a:{z:1,y:[3,{b:2,a:1}]}};
  const b={a:{y:[3,{a:1,b:2}],z:1},b:2};
  assert.equal(canonicalize(a),canonicalize(b));
});

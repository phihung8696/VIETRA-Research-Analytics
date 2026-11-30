const assert=require('assert'),{advancedQCA}=require('./qca_advanced');
let z=advancedQCA([[0,0,0],[0,1,0],[1,0,1]],['A','B'],false,1,.8,.5,['?','+']);
assert.equal(z.complex[0].expression,'A*~B');assert.equal(z.parsimonious[0].expression,'A');assert.equal(z.intermediate[0].expression,'A');assert.equal(z.intermediate[0].details[0].unique,1);
z=advancedQCA([[0,0,0],[0,1,0],[1,0,1]],['A','B'],false,1,.8,.5,['?','-']);assert.equal(z.intermediate[0].expression,'A*~B');console.log('Advanced QCA tests PASS');

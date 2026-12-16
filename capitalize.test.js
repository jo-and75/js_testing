import { capitalize } from "./capitalize";

test('capitalize A', ()=> { 
    expect(capitalize('alpha')).toMatch('Alpha');
});
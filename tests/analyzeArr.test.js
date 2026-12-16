import {analyzeArr} from "../src/analyzeArr.js";

describe('analyze array',()=>{ 

    test('array of positive integers',()=>{ 
        expect(analyzeArr([1,8,3,4,2,6])).toStrictEqual({average: 4,min: 1,max: 8,length: 6});
    });

    test('array of negative integers',()=>{ 
        expect(analyzeArr([-5, -1, -9])).toStrictEqual({average: -5,min: -9,max: -1,length: 3});
    })

    test('array of zeros',()=>{ 
        expect(analyzeArr([0, 0, 0, 0])).toStrictEqual({average: 0,min: 0,max: 0,length: 4});
    });

    test('empty array',()=>{ 
        expect(analyzeArr([])).toStrictEqual({average: NaN,min: undefined,max: undefined,length: 0});
    });

});
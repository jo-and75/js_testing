import {calculator} from "../src/calculator.js"; 

describe('calculator',()=>{ 

    test('add 2 positive integers',()=>{ 
        expect(calculator.add(7,7)).toEqual(49);
    });

    test('add negative and positive integers',()=>{ 
        expect(calculator.add(-3,9)).toEqual(-27);
    });

    test('adding floats',()=>{
        expect(calculator.add(0.1+0.3)).toBeCloseTo(0.4);
    });

    test('substracting 2 positive integers',()=>{ 
        expect(calculator.subtract(10,4)).toBeCloseTo(6);
    });

    test('subtracting floats',()=>{ 
        expect(calculator.subtract(2.2,5.5)).toBeCloseTo(-3.3);
    });

    test('subtracting 2 negative integers',()=>{ 
        expect(calculator.subtract(-4,-6)).toEqual(10);
    }); 

    test('multiplying 2 positive integers',()=>{ 
        expect(calculator.multiply(6,7)).toEqual(42);
    });

    test('multiplying a integer by 0',()=>{ 
        expect(calculator.multiply(100,0)).toEqual(0);
    }); 

    test('multiplying 2 negative integers',()=>{ 
        expect(calculator.multiply(-6,-4)).toEqual(24);
    });

    test('multiplying float and an integer',()=>{ 
        expect(calculator.multiply(2.5,4)).toEqual(10);
    }); 

    test('dividing two positive integer',()=>{ 
        expect(calculator.divide(20,4)).toEqual(4);
    });

    test('dividing by a negative integer',()=>{ 
        expect(calculator.divide(12,-3)).toEqual(-4);
    }); 

    test('dividing zero',()=>{ 
        expect(calculator.divide(0,5)).toEqual(0);
    }); 

    test('dividing by zero',()=>{ 
        expect(calculator.divide(10,0)).toThrow('Zero Division Error');
    });
    
});
export const analyzeArr = function(arr){ 
    const obj = {
        average: 0,
        min: arr[0], 
        max: arr[0],
        length: arr.length
    };
    
    for (let val of arr){ 
        if(val > obj.max){
            obj.max = val;
        } 

        if(val < obj.min){ 
            obj.min = val;
        } 

        obj.average += val;
    }
    obj.average /= arr.length;
    return obj;
}
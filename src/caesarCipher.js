export const caesarShift = function(str,shift){ 
    let res = [];
    for (let ch of str){ 
        if((ch.codePointAt(0) >= 65 && ch.codePointAt(0) <= 90)||(ch.codePointAt(0) >= 97 && ch.codePointAt(0) <= 122)){
            res.push(String.fromCodePoint(checkRange(ch,shift)));
        }else{ 
            res.push(ch);
        }
    }
    return res.join("");
} 

function checkRange(ch,shift){ 
    let sum = 0;
    let lb = 0;
    let ub = 0;
    if (ch.codePointAt(0) >= 65 && ch.codePointAt(0) <= 90){ 
        sum = ch.codePointAt(0) + shift;
        lb = 65; 
        ub = 90;
    } else if (ch.codePointAt(0) >= 97 && ch.codePointAt(0) <= 122){ 
        sum = ch.codePointAt(0) + shift;
        lb = 97;
        ub = 122;
    }
    return checkOverflow(sum,lb,ub);
}

function checkOverflow(sum,lb,ub){ 
    if(sum > ub){ 
        sum = (sum-ub)%26 + (lb-1);
    }
    return sum;
}

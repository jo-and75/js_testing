export const revStr = function(str){ 
    let res = []; //used arr since time complexity is O(n) compared to string implementation thats O(n^2)
    for (let ch of str){ 
        res.push(ch);
    }
    return res.reverse().join("");
}
export const capitalize = function(string){ 
    // let start = string.substr(0,1).toUpperCase();
    // let rest = string.substr(1); 
    return string.substr(0,1).toUpperCase() + string.substr(1);
}
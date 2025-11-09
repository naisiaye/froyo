const froyoFlavor =prompt("Please pick a flavor");
const flavors = froyoFlavor.split(',');
function flavorCount(flavors){
    const myFlavors  = {};
    for(let i =0; i<flavors.length; i++){
        const currentFlavor = flavors[i];
        if(!Object.keys(myFlavors).includes(currentFlavor)){
            myFlavors[currentFlavor] = 1;
        }
        else{
            myFlavors[currentFlavor] = myFlavors[currentFlavor] + 1;
        }
    }
    return myFlavors;
}
    
(flavorCount(flavors));

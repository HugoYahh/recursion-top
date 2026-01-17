const mergeSort = function(arr){
    if(arr.length<=1){
        return arr;
    }
    else{
        const middle = Math.floor(arr.length / 2);
        const arrLeft = arr.slice(0, middle)
        const arrRight = arr.slice(middle)

        const sortedLeft=mergeSort(arrLeft)
        const sortedRight=mergeSort(arrRight)

        const result=[];
        while(sortedLeft.length > 0 && sortedRight.length > 0){
            if(sortedLeft[0]<=sortedRight[0]){
                result.push(sortedLeft.shift())
            } else{
                result.push(sortedRight.shift())
            }
        }
        if(sortedLeft.length > 0){
            result.push(...sortedLeft);
        } else if(sortedRight.length > 0){
            result.push(...sortedRight);
        }

        

        return result;
    }
}

console.log(mergeSort([])); // []
console.log(mergeSort([73])); // [73]
console.log(mergeSort([1, 2, 3, 4, 5])); // [1, 2, 3, 4, 5]
console.log(mergeSort([3, 2, 1, 13, 8, 5, 0, 1])); // [0, 1, 1, 2, 3, 5, 8, 13]
console.log(mergeSort([105, 79, 100, 110])); // [79, 100, 105, 110]
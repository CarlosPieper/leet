const subarraySum = (nums, target) => {
    if (!nums || nums.length == 0) {
        return []
    }

    const map = new Map()
    map.set(0, -1)

    let totalSum = 0;

    for (let i = 0; i < nums.length; i++) {
        totalSum += nums[i]
        if (totalSum == target) {
            return [0, i]
        }
        
        let indexToRemove = map.get(totalSum - target)
        if (indexToRemove !== undefined) {
            return [indexToRemove + 1, i]
        }
        else if (!map.has(totalSum)) {
            map.set(totalSum, i)
        }
    }

    return []
}


// ---------------
// Positive Numbers
// ---------------
console.log("Positive Numbers:");
console.log("Input: [2, 4, 6, 3], Target: 10");
console.log("Output: ", JSON.stringify(subarraySum([2, 4, 6, 3], 10)));
console.log("---------------");

// ---------------
// Includes Zero
// ---------------
console.log("Includes Zero:");
console.log("Input: [1, 2, 3, 0, 4], Target: 6");
console.log("Output: ", JSON.stringify(subarraySum([1, 2, 3, 0, 4], 6)));
console.log("---------------");

// ---------------
// Negative Numbers
// ---------------
console.log("Negative Numbers:");
console.log("Input: [1, -1, 2, 3], Target: 4");
console.log("Output: ", JSON.stringify(subarraySum([1, -1, 2, 3], 4)));
console.log("---------------");

// ---------------
// No Subarray
// ---------------
console.log("No Subarray:");
console.log("Input: [1, 2, 3, 4], Target: 10");
console.log("Output: ", JSON.stringify(subarraySum([1, 2, 3, 4], 10)));
console.log("---------------");

// ---------------
// Empty Array
// ---------------
console.log("Empty Array:");
console.log("Input: [], Target: 1");
console.log("Output: ", JSON.stringify(subarraySum([], 1)));
console.log("---------------");



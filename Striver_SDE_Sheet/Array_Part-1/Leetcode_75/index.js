/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */

function swap(arr, i, j){
    let temp = arr[i];
    arr[i] = arr[j];
    arr[j] = temp;
}

var sortColors = function(nums) {
    let zero = -1, currIdx = 0, two = nums.length - 1;
    while(currIdx <= two){
        let currNo = nums[currIdx];
        if(currNo === 0){
            swap(nums, currIdx++, ++zero);
        } else if(currNo === 2){
            swap(nums, currIdx, two--);
        } else {
            currIdx++;
        }
    }
};
class Solution {
    public void swap(int[] arr, int i, int j){
        int temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
    }

    public void sortColors(int[] nums) {
        int zero = -1, currIdx = 0, two = nums.length - 1;
        while(currIdx <= two){
            int currNo = nums[currIdx];

            if(currNo == 0){
                swap(nums, currIdx++, ++zero);
            } else if(currNo == 2){
                swap(nums, currIdx, two--);
            } else {
                currIdx++;
            }
        }
    }
}

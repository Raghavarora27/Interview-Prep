class Solution {
    public List<List<Integer>> generate(int numRows) {
        List<List<Integer>> result = new ArrayList<>();
        for(int i = 0;i < numRows; i++){
            List<Integer> subRes = new ArrayList<>();
            for(int j = 0;j <= i; j++){
                if(j == 0 || j == i){
                    subRes.add(1);
                } else {
                    int ele = result.get(i - 1).get(j - 1) + result.get(i - 1).get(j);
                    subRes.add(ele);
                }
            }

            result.add(subRes);
        }

        return result;
    }
}
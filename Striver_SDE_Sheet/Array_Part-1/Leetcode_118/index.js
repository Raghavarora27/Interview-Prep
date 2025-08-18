/**
 * @param {number} numRows
 * @return {number[][]}
 */

var generate = function(numRows) {
    let result = [];
    for(let i = 0;i < numRows; i++){
        let subRes = [];
        for(let j = 0;j <= i; j++){
            if(j === 0 || j === i){
                subRes.push(1);
            } else {
                let ele = result[i - 1][j - 1] + result[i - 1][j];
                subRes.push(ele);
            }
        }
        result.push(subRes);
    }

    return result;
};

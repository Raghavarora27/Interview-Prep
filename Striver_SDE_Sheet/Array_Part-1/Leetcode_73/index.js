/**
 * @param {number[][]} matrix
 * @return {void} Do not return anything, modify matrix in-place instead.
 */

var setZeroes = function(matrix) {
    let row = [];
    let col = [];
    let n = matrix.length, m = matrix[0].length;

    for(let i = 0;i < n; i++){
        for(let j = 0;j < m; j++){
            if(matrix[i][j] == 0){
                row[i] = true;
                col[j] = true;
            }
        }
    }

    for(let i = 0;i < n; i++){
        for(let j = 0;j < m; j++){
            if(row[i] || col[j]){
                matrix[i][j] = 0;
            }
        }
    }
};
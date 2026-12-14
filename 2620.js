/**
 * @param {number} n
 * @return {Function} counter
 */
var createCounter = function(n) {
    let count,inc = 0
    return function() {
        while (true) {
            count = n + inc
            inc++
            return count
        }
    };
};

/** 
 * const counter = createCounter(10)
 * counter() // 10
 * counter() // 11
 * counter() // 12
 */
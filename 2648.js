/**
 * @return {Generator<number>}
 */
var fibGenerator = function*() {
    let x = 1
    let n = 0
    while (true) {

        yield n
        let temp = x
        x = x + n
        n = temp
    }
};

/**
 * const gen = fibGenerator();
 * gen.next().value; // 0
 * gen.next().value; // 1
 */
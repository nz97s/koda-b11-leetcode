/**
 * @param {Array} arr1
 * @param {Array} arr2
 * @return {Array}
 */
var join = function(arr1, arr2) {
    const comboArray = arr1.concat(arr2)
    const merge = {}

    comboArray.forEach((object) => {
        if (!merge[object.id]) {
            merge[object.id] = {...object}
        } else {
            merge[object.id] = {...merge[object.id],...object}
        }
    })
  return Object.values(merge)
};
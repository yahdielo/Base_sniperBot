
const { defi } = require('./vars');

class Utils {
    constructor(){}
    scanBytecodeForSelectors(byteCode){
        let selector = defi.badFunctions.selectors
        if (byteCode.indexOf(selector.claimGas.slice(2,))) {
            console.log("Selector found in bytecode!");
            return true
        } else {
            console.log("Selector not found in bytecode.");
            return false
        }

    }

}
module.exports  = {Utils}

const { defi } = require('./vars');

class Utils {
    
    scanBytecodeForSelectors(byteCode){
        let selector = defi.badFunctions.selectors
        if (byteCode.indexOf(selector.claimGas.slice(2,))) {
            return true
        } else {
            return false
        }

    }
    sleep = (delay) => new Promise((resolve) => setTimeout(resolve, delay))

}
module.exports  = {Utils}
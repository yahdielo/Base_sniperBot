//http://127.0.0.1:9000/

const axios  = require('axios')


async function loadTo_db(txObj){

    try{
        let obj = JSON.stringify(txObj)
        console.log('obj from Tx: \n', obj)

        const data = await axios.post('http://127.0.0.1:9000/add_token_with_transaction/',  obj, {

        headers: {
            "Content-Type": "application/json"
        }
    }
    
    )

    return data
    
    } catch (e){
        console.log("\nERROR SAVE TO DB FILE\n", e)
        return false
    }
}
//loadTo_db(txObj)
module.exports = { loadTo_db }
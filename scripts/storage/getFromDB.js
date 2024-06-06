//http://127.0.0.1:9000/

const axios  = require('axios')

async function getTxFromDB(){

    try{

        const data = await axios.get('http://127.0.0.1:9000/get_open_transactions', {

        headers: {
            "Content-Type": "application/json"
            }
        }
    
        )

        return data.data.response
    
    } catch (e){
        console.log("GET FROM TXs from DB\n", e)
        return false
    }
}
module.exports = { getTxFromDB }
//http://127.0.0.1:9000/

const axios  = require('axios')

async function getTxFromDB(txObj){

    try{

        const data = await axios.get('http://127.0.0.1:9000/get_transactions', {

        headers: {
            "Content-Type": "application/json"
        }
    }
    
    )
    console.log('Data: \n',data.data.response.config.response)

    return data
    
    } catch (e){
        console.log("GET FROM TXs from DB\n", e)
        return false
    }
}
getTxFromDB()
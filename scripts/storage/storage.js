const axios  = require('axios')

class DB{

    async load(endPoint, obj){

        const data = await axios.post(`http://127.0.0.1:9000/${endPoint}`, obj , {

        headers: {
            "Content-Type": "application/json"
            }
        }
    
        )

        return data.data.response
    }
    async get(endPoint){

        const data = await axios.get(`http://127.0.0.1:9000/${endPoint}`,{

        headers: {
            "Content-Type": "application/json"
            }
        }
    
        )

        return data.data.response
    }

   async loadToDB(obj)
   {
            try{

                let data = await this.load('/add_token_with_transaction', obj)
                return data
            
            } catch (e){
                console.log("ERROR loadToDB --> storage.js\n", e)
                return false
        }
   }

   async getOpenTxs(){

        try{

            let data = await this.get('get_open_transactions')
            return data
        
        } catch (e){
            console.log("ERROR loadFROMDB --> storage.js\n", e)
            return false
        }

   }

}
module.exports = { DB }
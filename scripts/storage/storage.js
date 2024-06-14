const axios  = require('axios')

class DB{

    //enspoint example http://127.0.0.1:9000/ 
    constructor(dbEndPoint){
        this.dbEndPoint = dbEndPoint
    }

    async load(path, obj){

        const data = await axios.post(`${this.dbEndPoint}${path}`, obj , {

        headers: {
            "Content-Type": "application/json"
            }
        }
    
        )

        return data.data
    }
    async get(patht){

        const data = await axios.get(`${this.dbEndPoint}${patht}`,{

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

                let data = await this.load('/add_token_with_transactions', obj)

                return data
            
            } catch(e){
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

   async changeStatus(transactionId) {
    try {
      const response = await axios.put(`http://127.0.0.1:9000/change_tx_status/${transactionId}`);
      return response.data

    } catch (error) {
      console.error('Error during request:', error);
    }
  }

  async status(txId){
      
      let r = await this.get(`/get_status/${txId}`)
      return r
  }
  

}
module.exports = { DB }
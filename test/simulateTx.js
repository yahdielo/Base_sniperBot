const axios = require("axios");
const { OP } = require('../scripts/rpcCall')

require('dotenv').config()

const rpc =  new OP(process.env.BASE_RPC)
async function simulate(){
    const _deadline = Math.floor(Date.now() / 1000) + 60 * 2; // Deadline in 2 minutes
    let deadline = rpc.toHex(_deadline)

let swapCallData = `0x18cbafe5000000000000000000000000000000000000000000000000000000003b9aca00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000a0000000000000000000000000b4d0bd19178ea860d5aefcdefeab7fcfe9d8ef1700000000000000000000000000000000000000000000000000000000${deadline}0000000000000000000000000000000000000000000000000000000000000002000000000000000000000000698dc45e4f10966f6d1d98e3bfd7071d8144c2330000000000000000000000004200000000000000000000000000000000000006`
    const options = {
          id: 1,
          jsonrpc: '2.0',
          method: 'alchemy_simulateExecution',//'alchemy_simulateExecutionBundle',
          headers: {
            "Content-Type": "application/json",
        },
          params: [
              {
                from: '0xb4d0bd19178ea860d5aefcdefeab7fcfe9d8ef17',
                to: '0x4752ba5dbc23f44d87826276bf6fd6b1c372ad24',
                value: '0x0',
                data: `${swapCallData}`
              }
          ]
        }

      
       try{
        let response = await axios.post(`${process.env.BASE_RPC}`, options);
        if(response.data.result.calls.error == 'execution reverted'){
            console.log('can sell this shit')
        }
        console.log(response.data.result.calls)
       } catch(e){
           console.log(e)
       }
       
}

simulate()
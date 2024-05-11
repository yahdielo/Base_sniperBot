
require('dotenv').config();



//@TODO: get the contractfactory abi to get reserve for each pair and get current price
//loop it to call it every 2 seconds, if a profit target is met, sell
async function test(name, address, supply){
   
   try{
      axios.post(`http://127.0.0.1:9000/new_token/${name}/${address}/${supply}`)
    } catch(e){
       console.log(e)
    }
     
}

test();


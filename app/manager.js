
const { scan } = require('../scripts/scan')

async function maneger(){

    while(true){
        try{
            scan()
        } catch(e){
            console.log('scan err: \n', e)
        }
        sleep(2000)
    }
}

maneger()
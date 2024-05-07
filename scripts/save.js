const fs = require("fs");

function save(address, obj){

  //pull data from the json
  const data = fs.readFileSync('trades.json', 'utf8');
  const jsonData = JSON.parse(data);
  
  jsonData[`${address}`] = obj

/**
 *   // converting the JSON object to a string*/
  const newdata = JSON.stringify(jsonData);
    // writing the JSON string content to a file
  fs.writeFile("trades.json", newdata, (error) => {
    // throwing the error
    // in case of a writing problem
    if (error) {
      // logging the error
      console.error(error);

      throw error;
    }
  })
}

module.exports = { save }

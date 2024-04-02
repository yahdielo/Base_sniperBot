async function bLog (obj) {

    console.log('=====================================================');
    console.log(obj.contractAddress);
    console.log(parseInt(obj.tokenBalance));
  }

  module.exports = { bLog } 
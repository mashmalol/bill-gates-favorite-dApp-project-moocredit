export const MOOCREDITS_ABI = [
  {
    "inputs": [],
    "stateMutability": "nonpayable",
    "type": "constructor"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "internalType": "uint256",
        "name": "batchId",
        "type": "uint256"
      },
      {
        "indexed": false,
        "internalType": "string",
        "name": "farmName",
        "type": "string"
      },
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "collectionDate",
        "type": "uint256"
      },
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "creditsMinted",
        "type": "uint256"
      },
      {
        "indexed": true,
        "internalType": "address",
        "name": "registrar",
        "type": "address"
      }
    ],
    "name": "BatchRegistered",
    "type": "event"
  },
  {
    "inputs": [
      {
        "internalType": "string",
        "name": "farmName",
        "type": "string"
      },
      {
        "internalType": "uint256",
        "name": "collectionDate",
        "type": "uint256"
      },
      {
        "internalType": "string",
        "name": "cowBreed",
        "type": "string"
      },
      {
        "internalType": "uint256",
        "name": "methaneOffsetKg",
        "type": "uint256"
      }
    ],
    "name": "registerFartBatch",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "batchId",
        "type": "uint256"
      }
    ],
    "name": "getFartBatch",
    "outputs": [
      {
        "components": [
          {
            "internalType": "string",
            "name": "farmName",
            "type": "string"
          },
          {
            "internalType": "uint256",
            "name": "collectionDate",
            "type": "uint256"
          },
          {
            "internalType": "string",
            "name": "cowBreed",
            "type": "string"
          },
          {
            "internalType": "uint256",
            "name": "methaneOffsetKg",
            "type": "uint256"
          },
          {
            "internalType": "uint256",
            "name": "totalCredits",
            "type": "uint256"
          }
        ],
        "internalType": "struct MooCredits.FartBatch",
        "name": "",
        "type": "tuple"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "batchId",
        "type": "uint256"
      }
    ],
    "name": "uri",
    "outputs": [
      {
        "internalType": "string",
        "name": "",
        "type": "string"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "owner",
    "outputs": [
      {
        "internalType": "address",
        "name": "",
        "type": "address"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "account",
        "type": "address"
      },
      {
        "internalType": "uint256",
        "name": "id",
        "type": "uint256"
      }
    ],
    "name": "balanceOf",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  }
] as const;

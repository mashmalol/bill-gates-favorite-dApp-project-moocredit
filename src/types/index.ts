export interface FartBatch {
  farmName: string;
  collectionDate: bigint;
  cowBreed: string;
  methaneOffsetKg: bigint;
  totalCredits: bigint;
}

export interface BatchWithId extends FartBatch {
  batchId: number;
}

export interface ContractConfig {
  address: `0x${string}`;
  chainId: number;
}

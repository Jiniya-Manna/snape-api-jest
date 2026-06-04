interface OpTime {}
interface Result {
  ok: number;
  n: number;
  opTime: OpTime;
}
interface InsertedIds {
  "0": string;
}
interface Data {
  result: Result;
  ops: OpTime[];
  insertedCount: number;
  insertedIds: InsertedIds;
}
export interface AddFavAddressResponseInterface {
  message: string;
  data: Data;
}

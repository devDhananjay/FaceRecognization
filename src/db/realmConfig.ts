import { ObjectSchema } from 'realm';

export const AEP_SCHEMA: ObjectSchema = {
  name: 'AEP',
  primaryKey: '_id',
  properties: {
    _id: 'objectId',
    aepNo: 'string',
    validFrom: 'date',
    validTo: 'date',
    airports: 'string',
    terminals: 'string',
    name: 'string',
    desig: 'string',
    org: 'string',
    imageUri: 'string',
    faceId:'string'
  },
};
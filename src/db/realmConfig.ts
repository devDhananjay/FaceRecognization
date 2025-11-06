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
    faceId: 'string'
  },
};


// ImageModel.ts

export class SavedImage extends Realm.Object<SavedImage> {
  _id!: string;
  uri!: string;
  name!: string;
  createdAt!: Date;

  static schema = {
    name: 'SavedImage',
    primaryKey: '_id',
    properties: {
      _id: 'string',
      uri: 'string',
      name: 'string',
      createdAt: 'date',
    },
  };
}
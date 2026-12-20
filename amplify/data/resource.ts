import { type ClientSchema, a, defineData } from '@aws-amplify/backend';

const schema = a.schema({
  Donation: a
    .model({
      donorName: a.string().required(),
      donorEmail: a.string().required(),
      donorPhone: a.string().required(),
      pickupAddress: a.string().required(),
      pickupArea: a.string().required(),
      items: a.json().required(),
      notes: a.string(),
      status: a.string().required(),
    })
    .authorization((allow) => [allow.publicApiKey()]),

  ShelterRequest: a
    .model({
      shelterName: a.string().required(),
      shelterEmail: a.string().required(),
      shelterPhone: a.string().required(),
      deliveryAddress: a.string().required(),
      deliveryArea: a.string().required(),
      items: a.json().required(),
      notes: a.string(),
      status: a.string().required(),
    })
    .authorization((allow) => [allow.publicApiKey()]),

  Claim: a
    .model({
      donationId: a.string().required(),
      shelterRequestId: a.string().required(),
      volunteerId: a.string().required(),
      volunteerName: a.string().required(),
      itemType: a.string().required(),
      quantity: a.integer().required(),
      status: a.string().required(),
      donorName: a.string().required(),
      donorPhone: a.string().required(),
      donorEmail: a.string().required(),
      pickupAddress: a.string().required(),
      pickupArea: a.string().required(),
      shelterName: a.string().required(),
      shelterPhone: a.string().required(),
      shelterEmail: a.string().required(),
      deliveryAddress: a.string().required(),
      deliveryArea: a.string().required(),
      claimedAt: a.string().required(),
      pickedUpAt: a.string(),
      deliveredAt: a.string(),
      cancelledAt: a.string(),
    })
    .authorization((allow) => [allow.publicApiKey()]),

  ActivityLog: a
    .model({
      type: a.string().required(),
      actorId: a.string().required(),
      actorName: a.string().required(),
      timestamp: a.string().required(),
      details: a.json().required(),
      description: a.string().required(),
    })
    .authorization((allow) => [allow.publicApiKey()]),
});

export type Schema = ClientSchema<typeof schema>;

export const data = defineData({
  schema,
  authorizationModes: {
    defaultAuthorizationMode: 'apiKey',
    apiKeyAuthorizationMode: {
      expiresInDays: 30,
    },
  },
});

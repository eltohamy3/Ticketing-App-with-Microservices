import { MongoMemoryServer } from "mongodb-memory-server";
import { beforeAll, jest  , afterAll, beforeEach} from "@jest/globals";

import mongoose from "mongoose";
import { DatabaseConnectionError } from "@eltoo-tickets/common";
import  request  from "supertest";
import { app } from "../app";


import  Jwt   from "jsonwebtoken";
import { env } from "../config/env";
import { Ticket } from "../models/ticket";
declare global{
  var signup : ()=>string[]; 
  var createTicket: ()=>Promise<string> ;
}
global.createTicket=async()=>{
  const title = 'test title';
  const price ='20' ;
  const response = await request(app).post('/api/tickets').set('Cookie' , global.signup()).send({title,price}).expect(201) ;
  const ticketId : string = response.body.id; 
  return ticketId ;
}
global.signup= ()=>{
  // build a JWT payload {id , email}
  const payload = {
    id : '5353k35k34' , 
    email : 'test@test.com'
  }
  // create the JWT 
  const myJWT =   Jwt.sign(payload, env.jwtKey);
  // build session Object . {jwt : myjwt}
  const session  = {
    jwt : myJWT
  }
  // turn that session into JSON 
  const sessionJson = JSON.stringify(session);
  // take JSON and encode it as base64
  const base64 = Buffer.from(sessionJson).toString('base64')

  // return a string thats the cookie with the encoded data
  return [`session=${base64}`];
}
jest.setTimeout(60000);

let mongo: MongoMemoryServer | undefined;

beforeAll(async () => {
  mongo = await MongoMemoryServer.create();
  const mongoUri = mongo.getUri();

  await mongoose.connect(mongoUri, {});
});

beforeEach(async () => {
  const db = mongoose.connection.db;
  if (!db) {
    throw new DatabaseConnectionError();
  }

  const collections = (await db.collections()) || [];
  for (const collection of collections) {
    await collection.deleteMany({});
  }
});

afterAll(async () => {
  try {
    await mongoose.disconnect();
  } finally {
    await mongo?.stop();
  }
});

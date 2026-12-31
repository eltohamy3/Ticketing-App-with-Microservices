import  request   from "supertest";
import { expect, it } from '@jest/globals';

import { app } from '../../app' 
import { NotAuthorizedError } from "@eltoo-tickets/common";


it ('has a route Handler listening to /api/tickets for post request ' , async()=>{
  const response = await request(app).post('/api/tickets').send({});

  expect(response.status).not.toEqual(404);

});
it ('can only be access if the user is signed in' , async()=>{
  const response = await request(app).post('/api/tickets').send({

  }); 
  expect(response.status).toEqual(401);

});
it("returns a status other than 401 if the user is signed in" ,async()=>{
  

})
it ('returns an error if an invalid title is provided ' , async()=>{
  // const cookie = await global.signup();
  //   const response = await request(app).post('/api/tickets').set('Cookie' , cookie)
  //   .send({});
  //   expect(response.status).toEqual(400);
});

it ('returns an error if an invalid price is provided ' , async()=>{

});

it ('creates the ticket with valid inputs ' , async()=>{

});

it ('has a route Handler listening to /api/tickets for post request ' , async()=>{

});

it ('has a route Handler listening to /api/tickets for post request ' , async()=>{

});

it ('has a route Handler listening to /api/tickets for post request ' , async()=>{

});

it ('has a route Handler listening to /api/tickets for post request ' , async()=>{

});

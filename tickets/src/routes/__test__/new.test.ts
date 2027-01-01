import  request   from "supertest";
import { expect, it } from '@jest/globals';

import { app } from '../../app' 
import { NotAuthorizedError } from "@eltoo-tickets/common";
import { Ticket } from "../../models/ticket";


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
  const cookie =  global.signup();
    const response = await request(app).post('/api/tickets').set('Cookie' , cookie)
    .send({});
    expect(response.status).not.toEqual(401);


})
it ('returns an error if an invalid title is provided ' , async()=>{
  const cookie =  global.signup();
    const response = await request(app).post('/api/tickets').set('Cookie' , cookie)
    .send({
      
    }).expect(400);
});


it ('returns an error if an invalid price is provided ' , async()=>{
  const cookie =  global.signup();
    const response = await request(app).post('/api/tickets').set('Cookie' , cookie)
    .send({
      title : 'that is  a title'
      
    }).expect(400);
    const response2 = await request(app).post('/api/tickets').set('Cookie' , cookie)
    .send({
      title : 'that is  a title',
      price :"hfhh"

    }).expect(400);

});

it ('creates the ticket with valid inputs ' , async()=>{
     let tickets = await Ticket.find({});
     expect(tickets.length).toEqual(0);
    await request(app).post('/api/tickets').set('Cookie' , global.signup())
    .send({
      title : 'that is  a title' ,
      price: 232
    }).expect(201);
    // console.log(res.body) ;
      tickets = await Ticket.find({});
     expect(tickets.length).toEqual(1);

});

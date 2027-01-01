import  request   from "supertest";
import { expect, it } from '@jest/globals';

import { app } from '../../app' 
import { Ticket } from "../../models/ticket";

it("Returns a 404 if the ticket is not found " , async ()=>{

  await request(app).get('/api/tickets/6b37b64786b5d73843ca0a15').set('Cookie' , global.signup()) .send({}).expect(404);

});

it("returns the ticket if the ticket is found" , async ()=>{
  let tickets = await Ticket.find({});
  expect(tickets.length).toEqual(0);

  const ticketId = await global.createTicket() ;
  tickets = await Ticket.find({});
  expect(tickets.length).toEqual(1);
  await request(app).get(`/api/tickets/${ticketId}`).set('Cookie' , global.signup()) .send({}).expect(200);
});


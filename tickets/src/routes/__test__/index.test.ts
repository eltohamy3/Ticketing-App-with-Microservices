import  request   from "supertest";
import { expect, it } from '@jest/globals';

import { app } from '../../app' 





it('can fetch a list of tickets' , async()=>{

  for (let i =0 ; i<5 ; i++)
     await createTicket();
  const response = await request(app).get('/api/tickets').set('Cookie',global.signup()).send() ;


  expect(response.body.length).toEqual(5);

})
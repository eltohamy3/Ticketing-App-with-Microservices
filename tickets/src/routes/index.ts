import express, { Request, Response, NextFunction } from "express";
import { Ticket } from "../models/ticket";
import { NotFoundError } from "@eltoo-tickets/common";

const route = express.Router();




route.get('/api/tickets' , async(req:Request , res:Response)=>{
  const tickets = await Ticket.find({});

  res.status(200).send(tickets);

}); 

export {route as indexTicketRouter};
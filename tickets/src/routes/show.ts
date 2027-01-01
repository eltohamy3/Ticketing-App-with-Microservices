import express, { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";
import { Ticket } from "../models/ticket";
import { NotFoundError } from "@eltoo-tickets/common";

const route = express.Router();

route.get(
  "/api/tickets/:id",
  async (req: Request, res: Response, next: NextFunction) => {
    // get ALl tickets a ticket
    // const userId = req.currentUser?.id ;
    const id = req.params.id ;
    console.log(id)
    if (typeof id !== "string" || !mongoose.Types.ObjectId.isValid(id)) {
      throw new NotFoundError();
    }
    const ticket = await Ticket.findById(id);
    if (!ticket){
      throw new NotFoundError();
    }

    res.status(200).send(ticket);
  },
);

export {route as showTicketRouter }
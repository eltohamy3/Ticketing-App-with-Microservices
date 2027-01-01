import express, { Request, Response, NextFunction } from "express";
import { body } from "express-validator";

import {
  currentUser,
  requireAuth,
  validateRequest,
} from "@eltoo-tickets/common";
import { Ticket } from "../models/ticket";
const route = express.Router();

route.post(
  "/api/tickets",
  requireAuth,
  [
    body("title").trim().notEmpty().withMessage("you must supply a title"),
    body("price")
      .notEmpty()
      .withMessage("you must supply a price")
      .toFloat()
      .isFloat({ gt: 0 })
      .withMessage("price must be a Number greater than zero"),
  ],
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    // creating a ticket
    const title :string = req.body.title; 
    const price : number = req.body.price ;
    const userId:string = req.currentUser?.id !; 
    const ticket = Ticket.build({
      title , price , userId
    });
    await ticket.save();

    res.status(201).send({ticket});
  },
);

export { route as createTicketRouter };

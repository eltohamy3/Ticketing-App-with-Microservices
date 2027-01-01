import express, { Request, Response, NextFunction } from "express";
import { body } from "express-validator";

import {
  currentUser,
  requireAuth,
  validateRequest,
} from "@eltoo-tickets/common";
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

    res.status(201).send({});
  },
);

export { route as createTicketRouter };

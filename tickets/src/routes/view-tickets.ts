import express, { Request, Response, NextFunction } from "express";

const route = express.Router();

route.get(
  "/api/tickets",
  async (req: Request, res: Response, next: NextFunction) => {
    // get ALl tickets a ticket
    const userId = req.currentUser?.id ;
    

    res.status(200).send({
      
    });
  },
);

export {route as createNewTicket }
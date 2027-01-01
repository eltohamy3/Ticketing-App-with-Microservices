import express from "express";
import "express-async-errors";
import { json } from "body-parser";


import cookieSession from "cookie-session";


import { currentUser, errorHandeler , NotFoundError } from "@eltoo-tickets/common";;
import { env } from "./config/env";
import { createTicketRouter } from "./routes/new";
import { showTicketRouter } from "./routes/show";
import { indexTicketRouter } from "./routes";
const app = express();


app.set ('trust proxy' , true); // the proxy is Nginx
app.use(json());
app.use(cookieSession({
  name : 'session' , 
  maxAge : 15 * 60 *60*1000 , 
  signed :false , 
  secure : env.nodeEnv === "production",
  httpOnly : true

}));
app.use(currentUser);
app.use(showTicketRouter);
app.use(indexTicketRouter);
app.use(createTicketRouter);
app.all("*", (req, res, next) => {
  throw new NotFoundError();
});
app.use(errorHandeler);

export {app} ;

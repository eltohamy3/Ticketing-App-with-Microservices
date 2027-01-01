import mongoose  from "mongoose";



// An interface that describes the properties that are requried to create a new Ticket


interface TicketAttrs{
  title : string ; 
  price : number ; 
  userId : string; 
}
 // an interface that describes the properties that a Ticket Document has

 interface TicketDoc extends mongoose.Document{
  title : string ; 
  price : number ; 
  userId : string; 
  createdAt : Date  ;
  updatedAt : Date ;
 }

 // an interface that describe the User model has 
interface TicketModel extends mongoose.Model<TicketDoc>{
  build(attrs: TicketAttrs):TicketDoc;
}


const TicketSchema = new mongoose.Schema({
  title:{
    type:String , 
    required: true , 
    trim : true
  } , 
  price : {
    type : Number, 
    required: true , 

  } , 
  userId : {
    type:String , 
    required: true , 

  }
} , 
{
  timestamps : true, // adds createdAt and UpdatedAt , 
  toJSON : {
    transform (doc, ret) {
      const ticket = ret as any;
      ticket.id = ticket._id;
      delete ticket._id;
      delete ticket.__v;
      return ticket;
    }
  }
}
); 

 
TicketSchema.statics.build = (attrs : TicketAttrs)=>{
  return new Ticket(attrs);

}


const Ticket =  mongoose.model<TicketDoc,TicketModel>('Ticket' , TicketSchema);


export{Ticket}


export interface CommonErrorStructure{
  errors :{
    message : string ;
    field ? :string ;
  }[]   // [] for telling typescript that it is array of errors
}
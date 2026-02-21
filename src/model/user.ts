import {Schema,Document} from 'mongoose'


export Interface Message extends Document {
    content :string,
    createdAt:Date


}


export Interface IUser extends Document{
    fullname:string,
    email:string,
    password:string,
    verifyCode:string,
    verfiyCodeExpiry:string,
    isAcceptingMessage:string,

}




const messageSchema :Schema<Message>=new Schema({
    content:{
        type:String,
        required:true,
    },
    createdAt:{
        type:Date,
        required:true,
        default.Date.now,
    }
})


const userSchema:Schema<IUser>=new Schema({
    fullname:{
        type:String,
        required:true,
        trim:true

    },
    email:{
        type:String,
        required:true,
        trim:true,
        unique:true

    },
    password:{
        type:String,
        required:true,

    },
    verifyCode:{
        type:boolean,
        required:true,

    },
    verifyCodeExpiry:{
        type:boolean,
        required:true,


    },
    message:{
        type:[messageSchema]
    }

})

  const UserModel=(mongoose.models.User as mongoose.Model<User>)||
  mongoose.model<User>("User ",userSchema);

  export default  UserModel;

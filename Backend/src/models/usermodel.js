const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const userSchema = new mongoose.Schema({
    email:{
        type:String,
        required:[true, "Email is required for creating a user"],
        trim:true,
        unique:true,
        lowercase : true,
        match:[/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Invalid email address"]
    },
    name: {
        type:String,
        required:[true , "Name is required for registration"]
    },
    password:{
        type:String,
        required:[true , "Password is required for creating an account"],
        minlength:[ 6 , "Minnimum password length should be 6 "],
        select: false,// not send password to 
    },
    systemUser:{
        type: Boolean,
        default: false,
        immutable: true,
        select: false
    }
},{
     timestamps: true

})
// if password modified
userSchema.pre("save" , async function (next) {
    if(!this.isModified("password")){
       return; 
    }
    const hash = await bcrypt.hash(this.password , 10)
    this.password = hash
    
})

userSchema.methods.comparePassword = async function (password){

    return bcrypt.compare(password , this.password)
}

module.exports = mongoose.model("user",userSchema)
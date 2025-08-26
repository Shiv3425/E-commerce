function Tea(type){
    if(!new.target){
        throw new Error ("bc new keyword ka use kar la define karta samaya")
    }
    this.type = type
    this.describe = function(){
        return `this is a fucking ${this.type}`
    }
}
let dog = new Tea("russian")
console.log(dog.describe())
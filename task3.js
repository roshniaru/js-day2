let name = prompt("enter your name!");
let age = prompt("enter your age")
if( age>=18)
{
    alert(" hey " +" " +name +" "+ " you are eligible to vote")
}
else{
    alert( "sorry" +" " + name+ "you are not eligible to vote")

}

let final = confirm("Do you want to check again?")
if(final ==true)
{
    alert("repeat")
}
else{
    alert("Good bye!")
} 


let username=prompt("enter your name")
let password=prompt("enter your password")
if(username=="roshni" && password=="book123")
{
 let borrow=confirm("do you want to borrow a book?")
  
 if(borrow)
 {
    let category =prompt("select your type of book:\n fiction\n science\n history")
    
switch(category)
{
    case "ficition" :
        alert(" you selected ficition")
        break;
    case "science":
        alert(" you selected science")
        break;
    case "history" :
        alert(" you selected history")
        break;
    default:
        alert("invalid category")        
} }

else 
    {
        alert("may be next time! goodbye! buddy")

}
}

else{
    alert("invalid login!")
}


// console.log("ohh bhai")

        // Object creation

// const obj={
//     id:1,
//     name:"bhai",
//     myData:[10,"hello","ok-bye"]
// }
// console.log(obj);
// console.log(obj.name);
// console.log(obj.myData);


        //object creation in array

// const r=[
//     {
//         id:1,
//         name:"user1"
//     }
//     ,
//     {
//         id:2,
//         name:"user2"
//     }

// ]
// console.log(r);
// console.log(r[0]);
// console.log(r[1].name);


            //for of - arrays
            //for in - objects

// for (const key in object) {
//     if (!Object.hasOwn(object, key)) continue;
    
//     const element = object[key];
    
    
// }


            //functions/methods

// function myfunc()
// {
//     console.log("hi");
// }
// myfunc()

// function myfun()
// {
//     return 10;
// }
// console.log(myfun());

// function add(a,b)
// {
//     return a+b;
// }
// console.log(add(85,11));

// function add(a,b)
// {
//     return a+b;
// }
// console.log(add(85,"hi"));

// function add(a,b)
// {
//     return a+b;
// }
// console.log(add(85,11));
//                             //latest method will be called everyTIme
// function add(a,b)
// {
//     return a-b;
// }
// console.log(add(85,11));


        // calculator using switch 

function calculator(a,b,operator){
        let res
        switch(operator)
        {
            case '+':
                res=a+b;
                console.log("The addition of "+a+ " and "+b+" is : "+res);
                break;
            case '-':
                res=a-b;
                 console.log("The subtraction of "+a+ " and "+b+" is : "+res);
                break;
            case '*':
                res=a*b;
                 console.log("The multiplication of "+a+ " and "+b+" is : "+res);
                break;
            case '/':
                res=a/b;
                 console.log("The division of "+a+ " and "+b+" is : "+res);
                break;
            case '%':
                res=a%b;
                 console.log("The modular division of "+a+ " and "+b+" is : "+res);
                break;
            default:
                console.log("Enter valid operator");
                break;
        }
}
calculator(10,20,'*');
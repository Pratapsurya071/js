// let arr=[4,2,5,3,6,4,2,1];
// arr.sort((a,b)=>a-b);
// console.log("thats our siring array:",arr);


// let arr = [4, 2, 5, 3, 6, 4, 2, 1];
// arr.sort((a, b) => a - b);
// console.log("That's our sorted array:", arr);


// let num=147;
//  let last=num % 10;   //7

// let last2=parseInt(num/10);   //14

// let secondlast=  last2 % 10   //4

// let first= parseInt(last2/10);   //1

// console.log(first);
// console.log(secondlast);
// console.log(last);


// let num =248;

// let last =num % 10;     //8

//  let last2=parseInt(num/10);   //24
 

//  let secondlast=last2%10;   //4

// let first= parseInt(last2/10);  //2

// console.log(first);
// console.log(secondlast);
// console.log(last);



// tofixed
// let num=14.54862221453;

// ans=num.toFixed(2);
// console.log(ans);

// celcius to  fareinheit
// let c=25
// let f=c*9/5+32;
// console.log(f.toFixed(6));


 // swap values

//  a =10;
//  b =20;
//   a=a+b;
//   b=a-b;
//   a=a-b

//   console.log(a);
//   console.log(b)


// function grade(marks){
//     if(marks>=90){
//         console.log("this is A grade")
//     }
//     else if(marks>=89){
//         console.log("this is B grade")
//     }
//     else if(marks>=79){
//         console.log("this is grade C")
//     }
//     else if(marks>=69){
//         console.log("this is grade D")
//     }
//     else if(marks>=33){
//         console.log("this is grade f")
//     }
//     else{
//         console.log("sorry you are fail!");
//     }
// }
// grade(55);
// grade(75);
// grade(25);
  
    // switch case //

    // function dayname(day){
    //     switch(day){
    //        case "monday":
    //         console.log("start of the week");
    //         break;

    //         case "tuesday":
    //         console.log("start of the week");
    //         break;

    //         case "wednesday":
    //         console.log("mid of the week");
    //         break;

    //         case "thursday":
    //         console.log("mid of the week");
    //         break;

    //         case "friday":
    //         console.log("mid of the week");
    //         break;

    //         default:
    //             console.log("weekend of the week")
    //     }   
    // }

    // dayname("sunday")



//    function watch(user){
//     if(user.paid && user.hasid && !user.isunderage){
//         console.log("you can watch the movie");
//     }
//     else{
//         console.log("you can not watch");
//     }
//    }
//    watch({
//     paid:true,
//     hasid:true,
//     isunderage:false
//    });
   

    // let month=8;
    // switch(month){
    //     case 1:
    //         console.log("january of 31 day")
    //         break;
    //     case 2:
    //         console.log("fabruary")
    //         break;
    //     case 3:
    //         console.log("march of 31 day")
    //         break;
    //     case 4:
    //         console.log("april of 30 days")
    //         break;
    //     case 5:
    //         console.log("may of 31 day")
    //         break;
    //     case 6:
    //         console.log("june  of 30 days")
    //         break;
    //     case 7:
    //         console.log("july of 31 day")
    //         break;
    //     case 8:
    //         console.log("august of 31 day")
    //         break;
    //     case 9:
    //         console.log("september  of 30 days")
    //         break;
    //     case 10:
    //         console.log("october of 31 day")
    //         break;
    //     case 11:
    //         console.log("november  of 30 days")
    //         break;
    //     case 12:
    //         console.log("december of 31 day")
    //         break;
       
           
    //         default:console.log("plz enter valid case")
              

    // }


// let arr=[2,5,6,2,7,8,616,4];
// let min=arr[0];
// let i=1;
// while(i<=arr.length){
//    if(arr[i]<min)
//     min=arr[i]
   
//     i++
// }

// console.log(min)
 
// count the numbers
// let num=3967963964;
// let i=0;
// while (num>0){
// 		num=parseInt(num/10);
// 		i++;
// 	}
// 		console.log(i)
	


//Armstrong number
// let m=0;
// let n=160;
// for(let i=m;i<=n;i++){
//     let digit=0;
//     let temp=i;
//     while(temp>0){
//         temp=parseInt(temp/10);
//         digit++
//     }
//     temp=i;
//     let sum=0;
//     while(temp>0){
//         let last=temp%10;
//         let value=last**digit;
//         sum+=value;
//         temp=parseInt(temp/10);
//     }
//     if(i==sum){
//         console.log(i);
//     }
// }

// let x=Math.floor(n/2)+1;
// let count =1;
// for(let i=1;i<=x;i++){
//     let line="";
//     for(let j=1;j<=x-1;j++){
//         line+="  ";
//     }
//     for(let j=1;j<=count;j++){
//         line+="* "
//     }
//     count+=2;
// }
// console.log(line);


// arayy sort by function

// let arr = [2, 5, 6, 7, 1, 3, 4, 2];
 
// function sort(arr){
//     arr.sort()
//     return arr;
// }
// console.log(sort(arr))


// function greek(object){
//    let name:name.object,
//    let address: "delhi"
//     console.log(`hello my name is &{name} i from &{address}`)
// }

// greek();


// let arr=[
// {
//     name:"accio",
//     address:"noida"
// },
// {
//     name:"google",
//     address:"california"
// },
// {
//      name:"amazone",
//     address:"gurgaon"
// }

// ];

// for(let i=0;i<arr.length;i++){
//    great(arr[i])
// }

  
// function great(object){
//     const name=object.name;
//     const address=object.address;
//     console.log(`hello my name is ${name} i m from ${address}`)
// }


// for(var i=0;i<3;i++){
//     setTimeout(()=>console.log("var",i))
// }
// let name="sunny";
//    for(let i=0;i<5;i++){
 
//   console.log(name)
 
// }
//  var localVar = "I am local";
// function test() {
  
   
//     // Accessible
//      console.log(localVar);
// }

// test();

// max=0;
//   let arr=[4,7,65,24,5];
//   for(let i=0;i<arr.length;i++){
//     if(arr[i]>max){
//       max=arr[i]
//     }
//     let min=[0];
//     for(let j=0;j<arr.length;j++){
//         if(arr[i]<min){
//             min=arr[i]
//         }
//     }
//   }

// let obj={
//     name:"sunny",
//     roll:12,
//     mob:838487,
// }
// function fun1 ({name,roll,mob}){
//     console.log(nam)
// }
// fun1(obj)
        // NEW TOPIC
// let arr=[2,4,64,51,33,6,8];

// function print(val){
//     console.log(val)
// }
// arr.forEach((val)=>{
//     console.log(val)
// })
        // MAP
// const newarr=arr.map((val)=>val*=2);
// console.log(newarr)

     //FILTER

// const newarr=arr.filter((val)=>{
//     if(val<=33){
//         return val
//     }
// })
// console.log(newarr)

// let newarr=arr.filter((val)=>val<=33)

//    console.log(newarr)
        // REDUCE
// let newarr=arr.reduce((accumlator,curr)=>{
//     accumlator+=curr;
//     return accumlator;
// },0)
// console.log(newarr)

// let newarr=arr.reduce((acc,curr)=> acc+=curr,0);
// console.log(newarr)

    // let students=[
        
    //       { name:"sunny",course:"Btech",branch:"cse"},
    //       {name:"parwesh",course:"Btech",branch:"civil"},
    //       {name:"raman",couse:"Btech",branch:"micanical"},
    //       {name:"vikash",couse:"Btech",branch:"cse"}, 
    // ]

    // let newarr=students.filter((val)=>{
    //     if(val.branch==="civil"){
    //         return val
    //     }
    // }).map((val)=>val.name)

    // console.log(newarr+branch)

    // let newarr=students.filter((val)=>val.branch==="cse")
    // console.log(newarr)

//    let user=[
//         {name:"alice",age:25},
//         {name:"Bob",age:30},
//         {name:"charli",age:35},
//    ]
//    newarr = user.reduce((accu,curr)=>{
//         acuu=accu+curr;
//         return accu
//    },0)
//    console.log(newarr.age)

// let arr=[100,5,2,12,44,2,3,6];

// let newarr=arr.filter((val)=>{
//         if(val>=10){
//                 return val;
//         }
// })
// let newarr2=newarr.reduce((acc,curr)=>{
//         acc=acc+curr;
//          return acc
// },0)
// console.log(newarr2)

// let event=[
//         {name:"A",date:"2023-01-01"},
//         {name:"B",date:"2024-05-10"},
//         {name:"C",date:"2022-12-31"}
// ];


        // let arr=[1,2,3,4,5,6,7,8,9,10];
        //  let newarr=arr.filter((val)=>{
        //         if(val%2==0){
        //                 return val
        //         } 
        //  })
        //  console.log(newarr)
        //   let newarr2=arr.filter((val)=>{
        //         if(val%2==1){
        //                 return val
        //         } 
        //  })
        //  console.log(newarr2)


//        let arr = [1,2,3,4,5,6,7,8,9,10];
// function printArray(arr) {
//   for (let i = 0; i <arr.length; i++) {
//     console.log(arr[i]);
//   }

// }
//  printArray(arr)

// let arr=[1,2,3,4,5,6,7,8];
// let sum=0;
// let min=[0];
// for(let i=0;i<arr.length;i++){
//         sum=sum+arr[i];
        
// }

       // 2D Array
     //  inslaition 2D Array 

// const matrix=Array.from({length:4},()=>Array(4).fill(0));
// console.log(matrix);

//  function getmat(row,cols){
//         let value=1;
//         let arr=Array.from({length:row},()=> Array.from({length:cols},()=>value++)
//         )
//         return arr;
//  }
//  const result=getmat(2,4);
//  console.log(result)

// let row=2
// let cols=3;
// let count=1;
// let arr=[];
// for(let i=0;i<row;i++){
//         arr[i]=[]
//         for(let j=0;j<cols;j++){
//                 arr[i][j]=count++
//         }
// }
// console.log(arr)

// let matrix1=[
//         [1,2],
//         [3,4]
// ]
// let matrix2=[
//         [5,6],
//         [7,8]
// ]
// let result=[];
// for(let i=0;i<matrix1.length;i++){
//         result[i]=[];
//         for(let j=0;j<matrix1[i].length;j++){
//                 result[i][j]=matrix1[i][j]+matrix2[i][j]
//         }
       
// }
//  console.log(result)




// hua nhi hai

// let arr=[
//         [6,10],
//         [10,12]
       
// ]
//  let result=[]
// for(let i=0;i<result.length;i++){
       
//         for(let j=0;j<<result[i].length;j++)
//                 if(arr[i]===arr[j]){
//                         console.log(result[i][j])
//                 }
// }
 
// function calculateTotalPrice(dishes) {
//     let total = 0;
//     for (let i = 0; i < dishes.length; i++) {
//         total += dishes[i][2];
//     }
//     return total;
// }
// let result= calculateTotalPrice(dishes)
// console.log(result)


// let mat=[
//         [2,2],[1,2],[2,3]
// ]
// function printAlternateMatrix(mat) {
//     for (let i = 0; i < mat.length; i++) {
//         let row = mat[i];
//         if (i % 2 === 0) {
           
//             console.log(row.join(" "));
//         } else {
           
//             console.log(row.reverse().join(" "));
//         }
//     }  
// }
// let result= printAlternateMatrix(mat)
// console.log(result)

// let arr=[1,2,3,4,5,6,7,8,9];

// let newarr=[...arr];

// console.log(newarr);

//   String


// function upp(str) {
//     let result = "";
//     for (let i = 0; i < str.length; i++) {
//         let char = str.charAt(i);
//         let ascii = char.charCodeAt(0); // Capital 'C'

//         if (ascii >= 97 && ascii <= 122) {
//             let upperAscii = ascii - 32;
//             result += String.fromCharCode(upperAscii);
//         } else {
//             result += char;
//         }
//     }
//     return result;
// }

// console.log(upp("hello world"));

        //Binary search
 
// let arr=[1,2,3,4,5,6,7,8,9];
// let target=8;
// function baniryserch(arr,target){
//        let start=0;
//        let end=arr.length-1;
       

//        while(start<=end){
//         let mid=Math.floor(start+(end-start)/2);
      
//         if(target>arr[mid]){
//                 start=mid+1
//         }
//         else if(target<arr[mid]){
//                 end=mid-1;
//         }
//         else{
//                 return mid;
//         }
//        }
//        return -1
// }
// let result=baniryserch(arr,target)
// console.log(result)

                        //First Occurrence

// let arr = [1, 2, 3, 4, 5, 6,6,6,6,6,7];
// let target = 6;

// function firstOccurrenceIndex(arr, target) {
//     let start = 0;
//     let end = arr.length - 1;
//     let result = -1;
//     while (start <= end) {
//         let mid = Math.floor(start + (end - start) / 2);
//         if (target===arr[mid]) {
//             result = mid;   
//             end = mid - 1;  
//         } else if (target < arr[mid]) {
//             end = mid - 1;
//         } else {
//             start = mid + 1;
//         }
//     }
//     return result; // returns index, or -1 if not found
// }
// let result = firstOccurrenceIndex(arr, target);
// console.log(result); 

                     //Last Occurrence

//  let arr = [1, 2, 3, 4, 5, 6,6,6,6,6,7];
// let target = 6;
// function lastOccurrenceIndex(arr, target) {
//     let start = 0;
//     let end = arr.length - 1;
//     let result = -1;
//     while (start <= end) {
//         let mid = Math.floor(start + (end - start) / 2);
//         if (target===arr[mid]) {
//             result = mid;   
//            start=mid+1;
//         } else if (target < arr[mid]) {
//             end = mid - 1;
//         } else {
//             start = mid + 1;
//         }
//     }
//     return result;
// }
// let result = lastOccurrenceIndex(arr, target);
// console.log(result); 


                        //count frecurency
let arr = [1,1,1,1,1,1,2,2,2,2,3,3,3,33,,4,4,4,4,4,4,4,5,5,5,5,5,5,6,6,6,6,6,6,,7,7,7,7,7];

let freq = {};

for (let i = 0; i < arr.length; i++) {
    let num = arr[i];
    if (num === undefined) continue;
    if (freq[num]) {
        freq[num]++;
    } else {
        freq[num] = 1;
    }
}

console.log(freq);






//1)იპოვე გამოსავალი როგორ შეიძლება გაეშვას ჯერ 
 //console.log("one") console.log("two") შემდეგ ფუნქცია
//აუცილებელია გამოიყენო ფრომისი
//let handleProblem = new Promise((res, rej) =>{
  //  res("res")
//})
//function block(){
 //   for(let i = 1 ;i <10000000000;i++){}
//}
//console.log("one")
//handleProblem.then(res => block())
//console.log("two")

//2)ორი პრომისი შექმენი (ერთმა დაარესოლვოს, ერთმა დაარეჯექთოს) და ორივე 
// შემთხვევა დაამუშავე then/catch-ით  ცალცალკეც და “ჯგუფურადაც”  - 
// ჯგუფურად Allsetteld გამოიყენე.

//let myPromise1 = new Promise((res, rej) => res("წარმატებული"));
//let myPromise2 = new Promise((res, rej) => rej("წარუმატებელი"));
//myPromise1.then(r => console.log("1", r)).catch(e => console.log("2", e));
//myPromise2.then(r => console.log("1", r)).catch(e => console.log("2", e));

//Promise.allSettled([myPromise1, myPromise2]).then(res => console.log(res));

//3)შექენი 4 პრომისი (ზოგი resolve, ზოგი reject). დააბრუნე მარტო პირველი დარესოლვებული
//let myPromise1 = new Promise((res, rej) => res("1"));
//let myPromise2 = new Promise((res, rej) => rej("2"));
//let myPromise3 = new Promise((res, rej) => res("3"));
//let myPromise4 = new Promise((res, rej) => rej("4"));
//Promise.any([myPromise1, myPromise2, myPromise3, myPromise4])
 //   .then(result => console.log("პირველი წარმატებული:", result))
   
//4)შექმენი 4 ფრომისი  და რედიუსით დაითვალე რამდენია წარმატებული და 
// რამდენი წარუმატებელი
//let myPromise1 = new Promise((res, rej) => res("1"));
//let myPromise2 = new Promise((res, rej) => rej("2"));
//let myPromise3 = new Promise((res, rej) => res("3"));
//let myPromise4 = new Promise((res, rej) => rej("4"));

//Promise.allSettled([myPromise1, myPromise2, myPromise3, myPromise4])
 //   .then(results => {
 //       const counts = results.reduce((acc, res) => {
           // if (res.status === "fulfilled") {
            //    acc.successful++;
            //} else {
              //  acc.failed++;
           // }
           // return acc;
       // }, { successful: 0, failed: 0 });
        
       // console.log("წარმატებული:", counts.successful);
       // console.log("წარუმატებელი:", counts.failed);
    //});

//5) შექმენი 5 ფრომისი და გაფილტრე ეს ფრომისები დააბრუნე მარტო წარუმატებლები
//let myPromise1 = new Promise((res, rej) => res("1"));
//let myPromise2 = new Promise((res, rej) => rej("2"));
//let myPromise3 = new Promise((res, rej) => res("3"));
//let myPromise4 = new Promise((res, rej) => rej("4"));
//let myPromise5 = new Promise((res, rej) => res("5"));

//Promise.allSettled([myPromise1, myPromise2, myPromise3, myPromise4, myPromise5])
    //.then(results => {
      //  const failedPromises = results
        //    .filter(res => res.status === "rejected")
          //  .map(res => res.reason);
        //console.log("წარუმატებლები:", failedPromises);
    //});

//6) გაუშვი ეს ორი API ერთდროულად

//const api1 = "https://jsonplaceholder.typicode.com/users";
//const api2 = "https://jsonplaceholder.typicode.com/posts";

Promise.all([fetch(api1), fetch(api2)])
    .then(data => console.log("ორივე", data));   

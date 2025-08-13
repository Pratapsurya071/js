                                            
                                        // Range of Prime numbers

let n = 50; // jitne tak prime number chahiye

for (let i = 2; i <= n; i++) {
  let count = 0;
  
  for (let j = 1; j <= i; j++) {
    if (i % j === 0) {
      count++;
    }
  }

  if (count === 2) {
    console.log(i);
  }
}

                                        //Prime numbers

  
  
   let num =4;

let count = 0;

for (let i = 1; i <= num; i++) {
  if (num % i === 0) {
    count++;
  }
}

if (count === 2) {
  console.log("Prime number");
} else {
  console.log("Not a prime number");
}

// function solveProjectEuler13(numArray) {
//     let totalSum = 0n;

//     for (const numStr of numArray) {
//         totalSum += BigInt(numStr);
//     }

//     const sumString = totalSum.toString();
//     return sumString.substring(0, 10);
// }

// const Numbers = [37107287533902102798797998220837590246510135740250];
// const firstTenDigits = solveProjectEuler13(Numbers);
// console.log(firstTenDigits);

// function numberSpiralDiagonals(size) {
//   let totalSum = 1;
//   let currentNum = 1;

//   for (let layer = 3; layer <= size; layer += 2) {
//     const step = layer - 1;
//     for (let i = 0; i < 4; i++) {
//       currentNum += step;
//       totalSum += currentNum;
//     }
//   }
//   return totalSum;
// }

// console.log(numberSpiralDiagonals(1001));
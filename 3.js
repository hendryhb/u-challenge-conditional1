let seconds = 61;

// code here
let minutes = Math.floor(seconds / 60);
seconds = seconds - minutes * 60;
// console.log(minutes, "<<<minutes")
// console.log(seconds, "<<<seconds")
let stringSeconds = seconds.toString();

// console.log(stringSeconds[0], stringSeconds[1], stringSeconds[2]); // 2 undefined

if (stringSeconds[0] !== undefined && stringSeconds[1] !== undefined) {
  console.log(minutes + ":" + seconds);
} else {
  console.log(minutes + ":" + "0" + seconds);
}

/*
Example 1:
let seconds = 88
Output: 1:28

Example 2:
let seconds = 44
Output: 0:44

Example 3:
let seconds = 61
Output: 1:01
*/

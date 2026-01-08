// Problem 1: Reverse a String
function reverseString(str) {
    let reversed = "";
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    return reversed;
}


console.log(reverseString("hello"));



// Problem 2: Count Vowels in a String
function countVowels(str) {
    let count = 0;
    let vowels = "aeiouAEIOU"; 

    for (let i = 0; i < str.length; i++) {
       
        if (vowels.includes(str[i])) {
            count++; 
        }
    }
    return count;
}


console.log(countVowels("programming")); 




// Problem 3: Check for Palindrome

function isPalindrome(str) {
    let reversedStr = "";
    

    for (let i = str.length - 1; i >= 0; i--) {
        reversedStr += str[i];
    }

    if (str === reversedStr) {
        return true; 
    } else {
        return false; 
    }
}

console.log(isPalindrome("madam"));
console.log(isPalindrome("hello"));


// Problem 4: Find the Maximum Number

function findMax(arr) {

    let max = arr[0];

    for (let i = 1; i < arr.length; i++) {
 
        if (arr[i] > max) {
            max = arr[i]; 
        }
    }
    return max;
}


console.log(findMax([5, 1, 9, 3]));



// Problem 5: Remove Duplicates

function removeDuplicates(arr) {
    let uniqueArr = []; 

    for (let i = 0; i < arr.length; i++) {
       
        if (!uniqueArr.includes(arr[i])) {
            uniqueArr.push(arr[i]);
        }
    }
    
    return uniqueArr;
}


console.log(removeDuplicates([1, 2, 2, 3, 4, 4])); 





// Problem 6: Sum of Array

function sumArray(arr) {
    let sum = 0; 
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i]; 
    }
    
    return sum;
}

console.log(sumArray([1, 2, 3, 4])); 






// Problem 7: Filter Even Numbers

function filterEvenNumbers(arr) {
    let evenNumbers = []; 
    
    for (let i = 0; i < arr.length; i++) {
   
        if (arr[i] % 2 === 0) {
            evenNumbers.push(arr[i]);
        }
    }
    
    return evenNumbers;
}


console.log(filterEvenNumbers([1, 2, 3, 4, 5, 6])); 





// Problem 8: Capitalize First Letter

function capitalizeWords(str) {

    let words = str.split(" ");
    
    for (let i = 0; i < words.length; i++) {
        words[i] = words[i][0].toUpperCase() + words[i].slice(1);
    }


    return words.join(" ");
}

console.log(capitalizeWords("hello world")); 




// Problem 9: Factorial

function factorial(num) {
    let result = 1;
    

    for (let i = 1; i <= num; i++) {
        result *= i; 
    }
    
    return result;
}


console.log(factorial(5));




// Problem 10: PingPong

function pingPong() {
    for (let i = 1; i <= 20; i++) {
    
        if (i % 3 === 0 && i % 5 === 0) {
            console.log("PingPong");
        } 

        else if (i % 3 === 0) {
            console.log("Ping");
        } 
       
        else if (i % 5 === 0) {
            console.log("Pong");
        } 

        else {
            console.log(i);
        }
    }
}

pingPong();
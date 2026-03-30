const readline = require('readline-sync'); 

let bookTitle = readline.question("What book did you just read?"); // Here we are collecting data from the user using the readline.snyc
console.log("You've just finished reading " + bookTitle + "!"); // Here we are stating that they have completed the book, the next step is to ask for a rating.

let rating = Number(readline.question("How would you rate this book from 1 to 10?")); 
if (rating >= 1 && rating <= 10) { // Here is the if / else statement to make sure our rating comes out true, using a conditional statment to incorporate the users input.
    console.log("You rated" + " " + bookTitle + " " + rating +" " + "out of 10"); // Here we are stringing characters together using the "+" making sure we have spaces added in there for an easier to read sentence to the user.
} else { 
    console.log("Invalid rating! Please enter a number between 1 and 10."); // Here is the prompt that the user will recieve if the rating they gave is outsid of 1 to 10.
}

let bookTitleTwo = readline.question("What book did you just read?"); // Here we are adding another completed book so we can put them into an array
console.log("You've just finished reading " + bookTitleTwo + "!");
let ratingTwo = Number(readline.question("How would you rate this book from 1 to 10?"));
if (ratingTwo >= 1 && ratingTwo <= 10) {
    console.log("You rated" + " " + bookTitleTwo + " " + ratingTwo +" " + "out of 10");
} else { 
     console.log("Invalid rating! Please enter a number between 1 and 10.");
}

let finishedBooksRating = [bookTitle, rating, bookTitleTwo, ratingTwo]; // Here we are building an array of books read and their scores
console.log('Your current books and ratings:' + " " + finishedBooksRating); // Here we printing to console

console.log(finishedBooksRating[0]); // Here we are accessing the data in the array printing the book title at index 0
console.log(finishedBooksRating[2]); // Here we are accessing the data in the array printing the book title at index 2

const bookOne = bookTitle.concat(" " + rating); // Here we are combining the title of the book and the rating 
console.log(bookOne); // Here we are printing
const bookTwo = bookTitleTwo.concat(" " + ratingTwo); // Here we are combining the title of the second book and the rating 
console.log(bookTwo); 

let sortedBooks = [bookOne, bookTwo]; 
console.log(sortedBooks); // Here we are listing the books out next to each other for an easier read out.
const words = ['water', 'apple', 'banana', 'watermelon']

const inputUser = document.getElementById("userInput")
const wordScreen = document.getElementById("worsScreen")
const tries = document.getElementById("tries")
const message = document.getElementById("message")
const mistakes = document.getElementById("mistakes")
const send = document.getElementById("send")
const randomBTN = document.getElementById("random")

let selectWord="";
let arrayLines ="";
let newArray
let triesCount = 0
let mistakeCount = 0

function randomWord (word){
let randomNumber= Math.floor(Math.random()*word.length)
selectWord= word[randomNumber]
newArray = selectWord.split('')
console.log(newArray);

arrayLines = Array(newArray.length).fill("_")
wordScreen.textContent= arrayLines;

}

randomBTN.addEventListener("click", () => randomWord(words))
randomWord(words)

send.addEventListener("click", () =>{
    let valueInput = inputUser.value
    triesCount++
    tries.textContent=triesCount

    
    console.log(selectWord.includes(valueInput));

    // if (valueInput === selectWord) {
    //     message.textContent="EPAAAAAA ESA ERA"
    // } else{
    //     message.textContent="Chale, no es"
    //     mistakeCount++
    //     mistakes.textContent=mistakeCount
    // }

    if (selectWord.includes(valueInput)) {
        
        message.textContent="si esta la letra"
    
        // arrayLines = Array(newArray.length).fill(valueInput)
        wordScreen.textContent= arrayLines;

        newArray.forEach(element, index => {
            if (element === valueInput) {
                newArray[index] = valueInput
            }
        });
    } else {
        message.textContent="Chale, no está"
    }
})




/* Spørsmål 1 */
console.log("Hello!")
console.log("My name is Roman")

/* Spørsmål 2 */
let tall1 = 1
let tall2 = 2
let tall3 = 3
console.log(tall1 + tall2 + tall3)

/* Spørsmål 3 */
let tall4 = 1
let tall5 = 2
let tall6 = 3
console.log(tall4 * tall5 * tall6)

/* Spørsmål 4 */
let answer = Number(prompt("Skriv et tall"))

if (answer > 0) {
    console.log(`${answer} er positiv`)
} else if (answer < 0) {
    console.log(`${answer} er negativ`)
} else {
    console.log("Tallet er 0")
}

/* Spørsmål 5 */
let answer1 = Number(prompt("Skriv første tall"))
let answer2 = Number(prompt("Skriv andre tall"))

if (answer1 > answer2) {
    console.log(`${answer1} er større`)
} else if (answer1 < answer2) {
    console.log(`${answer1} er mindre`)
} else {
    console.log(`${answer1} og ${answer2} er like`)
}

/* Spørsmål 6 */ 
let answer3 = Number(prompt("Skriv første tall"))
let answer4 = Number(prompt("Skriv første tall"))
let answer5 = Number(prompt("Skriv første tall"))

if (answer3 > answer4) {
    
} else {
    console.log(answer5)
}

/* Spørsmål 7 */
let answer6  = Number(prompt("Skriv din karakter her"))

if (answer6 > 69) {  
    console.log(`${answer6} det er maksimalt karakter`)
} else if (answer6 > 50) {
    console.log(`${answer6} er bestått`)
} else if (answer6 === 50) { 
    console.log(`${answer6} er bestått`)
} else {
    console.log(`${answer6} er ikke bestått`)
}

/* Spørsmål 8 */
let svar  = Number(prompt("Skriv tall 1-7 her"))

if (svar === 1) {
    console.log(`${svar} er mandag`)   
} else if (svar === 2) {
    console.log(`${svar} er tirsdag`) 
} else if (svar === 3){
    console.log(`${svar} er onsdag`) 
} else if(svar === 4){
    console.log(`${svar} er torsdag`) 
} else if (svar === 5) {
    console.log(`${svar} er fredag`) 
} else if(svar === 6) {
    console.log(`${svar} er lørdag`) 
} else if (svar === 7) {
    console.log(`${svar} er sundag`) 
} else {
    console.log("Uriktig!Skriv tall fra 1-7")
}

/* Spørsmål 9 */
let svar1  = Number(prompt("Skriv temperature C-celsius her"))

if (svar1){
    console.log(svar1 * 9/5 + 32)
    console.log("You gjorde riktig!")
}

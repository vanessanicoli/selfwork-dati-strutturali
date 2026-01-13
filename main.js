// Dato il seguente array mischiato e confuso:

// let array_1 = [
//   ['un', 'per', 'incatenarli.'],
//   ['Anello', 'trovarli,'],
//   ['ghermirli', 'e'],
//   ['gondor', 'mark'],
// ];

// let array_2 = [
//   [['trovarli,']],
//   ['tu,', 'sciocchi'],
//   ['tu,', 'sciocchi', ['padron', 'Sauron']],
//   ['nel', ['fuggite', 'gandalf']],
//   [['domarli,', 'passare'], 'buio']
// ];


// Stampa a schermo la frase: "Un Anello per domarli, un Anello per trovarli, un Anello per ghermirli e nel buio incatenarli.“

// HINT
// Non tutte le parole sono necessarie per la frase;
// Occhio agli array annidati


let array_1 = [
  ['un', 'per', 'incatenarli.'],
  ['Anello', 'trovarli,'],
  ['ghermirli', 'e'],
  ['gondor', 'mark'],
];

let array_2 = [
    [['trovarli,']],
    ['tu,', 'sciocchi'],
    ['tu,', 'sciocchi', ['padron', 'Sauron']],
    ['nel', ['fuggite', 'gandalf']],
    [['domarli,', 'passare'], 'buio']
];

//Elimino gli elementi non necessari per la frase
array_1.splice(3);
array_2.splice(1,2);
array_2[1].splice(1);
array_2[2][0].splice(1);

//Rimuovo gli array annidati non necessari
array_2[0]=array_2[0][0].pop();
array_2[1]=array_2[1].pop();
array_2[2][0]=array_2[2][0].pop();

// array_1 = [
//   ['un', 'per', 'incatenarli.'],
//   ['Anello', 'trovarli,'],
//   ['ghermirli', 'e'],
// ];

// array_2 = [
//   'trovarli,',
//   'nel',
//   ['domarli,', 'buio']
// ];

let fraseBase = [array_1[0][0], array_1[1][0], array_1[0][1]];  // ['un', 'Anello', 'per']
let frase1 = fraseBase.concat(array_2[2][0]);  // ['un', 'Anello', 'per', 'domarli,']
let frase2 = fraseBase.concat(array_1[1][1]);  // ['un', 'Anello', 'per', 'trovarli,']
let frase3 = fraseBase.concat(array_1[2][0]);  // ['un', 'Anello', 'per', 'ghermirli']
let frase4 = [array_1[2][1], array_2[1], array_2[2][1], array_1[0][2]]; // ['e', 'nel', 'buio', 'incatenarli.']

let frase = frase1.concat(frase2, frase3, frase4);

console.log(frase.join(" "));
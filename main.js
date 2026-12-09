/* De eerste interactie is al voor jullie uitgewerkt
   Als je op het 2e linkje klikt (Design), springt deze omhoog */

// Stap 1: selecteer het Design linkje, en sla deze op in een variabele
let designLink = document.querySelector('a[href="#design"]')

// Stap 2: voeg de (click) event listener toe aan de link, met een callback functie
// In dit geval wordt de jumpHandler functie aangeroepen, zodra je op het linkje klikt
designLink.addEventListener('click', jumpHandler)

// Deze jumpHandler functie staat klaar voor als we 'm aanroepen; deze wordt dus
// _niet_ meteen bij het laden van de pagina aangeroepen
function jumpHandler() {
  // Stap 3: toggle een class op het element (zodra er dus op een link wordt geklikt)
  designLink.classList.toggle('jump')
}

// Extraatje, waardoor de class weer weggehaald wordt zodra de animatie afgelopen is
// Dit is trouwens geen UIEvent, maar een AnimationEvent
designLink.addEventListener('animationend', jumpHandler)


// Ga zelf verder met de overige elementen, aan de hand van de instructies
// Maak bijvoorbeeld een scale animatie als je op de Frontend link klikt

// Stap 1: querySelector
// let frontendLink = document.querySelector...
let frontendLink = document.querySelector('a[href="#frontend"]')
// Stap 2: addEventListener
// frontendLink.addEventListener...
frontendLink.addEventListener('click', frontendHandler)
// Stap 3: (Callback functie met) classList (.toggle(), .add(), etc.)
// frontendLink.classList.toggle...
function frontendHandler() {
    frontendLink.classList.toggle('scale')
// Testen of het click-event werkt en de class wordt toegevoegd
    console.log('knop werkt')
    console.log(frontendLink.classList)
}

frontendLink.addEventListener('animationend', function() {
    frontendLink.classList.remove('scale')
})

// & - Translate animatie

let andLink = document.querySelector('a[href="#and"]')

andLink.addEventListener('click', andHandler)

function andHandler() {
    andLink.classList.toggle('translate')
    console.log('knop werkt')
}

andLink.addEventListener('animationend', function() {
    andLink.classList.remove('translate')
})
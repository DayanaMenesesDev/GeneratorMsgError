export const errors = {
    
/* ======== ERRORES DE DEALER ======== */
    DE01: {
        situation: 'Dealer scans in disorder',
        solution: 'Pitboss cancels the game'
    },
    DE02: {
        situation: 'Double scan.',
        solution: 'Pitboss cancels the game'
    },
    DE03: {
        situation: 'Dealer draws all cards in the middle of the game',
        solution: 'The dealer cannot continue the game, Pitboss cancels the game.'
    },
    DE04: {
        situation: 'Dealer scans extra card',
        solution: 'Pitboss cancels the game'
    },
    DE05: {
        situation: 'card exposed during the cut',
        solution: 'Pitboss change deck'
    },
    DE06: {
        situation: 'Dealer scans card at betting time.',
        solution: 'Pitboss cancels the game'
    },
    DE07: {
        situation: 'Foreign card',
        solution: 'Pitboss change the two decks'
    },
    DE08: {
        situation: 'Cards to the floor',
        solution: 'Pitboss change deck'
    },
    DE09: {
        situation: 'Dealer scans second burn card',
        solution: 'Pitboss cancels the game'
    },
    DE010: {
        situation: 'Dealer scan burn card',
        solution: 'Pitboss cancels the game'
    },
    DE011: {
        situation: 'System don’t scan the card. The Dui is refreshed and the round is lost.',
        solution: 'Game continue'
    },
    DE012: {
        situation: 'Dealer omits card',
        solution: 'Pitboss cancels the game'
    },
    DE013: {
        situation: 'The card flew to the edge table',
        solution: 'Pitboss change the deck'
    },
    DE014: {
        situation: 'Dealer collect cart without confirm game',
        solution: 'Pitboss indicates position cards again and confirm game'
    },
    
/* ======== ERRORES DE RULETA ======== */

    RT01: {
        situation: 'Ball out of cylinder',
        solution: 'Pitboss indicates to re-throw'
    },
    RT02: {
        situation: 'Ball slips',
        solution: 'Pitboss indicates to re-throw'
    },
    RT03: {
        situation: 'Dealer stops the cylinder',
        solution: 'Pitboss turns the cylinder in the right direction.'
    },
    RT04: {
        situation: 'Ball and roulette same direction',
        solution: 'Pitboss cancel round and continue'
    }, 

/* ======== ERRORES DE SICBO ======== */

    SB01: {
        situation: 'Mounted Dice', 
        solution: 'Pitboss indicates to shake the dice again'
    }, 
    SB02: {
        situation: 'Dealer sends wrong result. The wrong result is ###, The correct result is ###', 
        solution: 'Pitboss indicates continue'
    }, 
    SB03: {
        situation: 'Shake in betting time', 
        solution: 'Pitboss indicates to shake the dice again'
    }, 
    SB04: {
        situation: 'Dealer shakes two times in the same round', 
        solution: 'Pitboss indicates send first result'
    }, 
    SB05: {
        situation: 'Tilted dice', 
        solution: 'Pitboss indicates to shake the dice again'
    }, 

/* ======== ERRORES DE SISTEMA ======== */

    Sys01: {
        situation: 'Dealer closes navigator losing round',
        solution: 'Game continue'
    },
    Sys02: {
        situation: 'Machine Failure - No shuffle',
        solution: 'Pitboss changes deck red/blue'
    },
    Sys03: {
        situation: 'Machine Failure - No shuffle',
        solution: 'Pitboss changes deck red/blue and machine'
    },
}
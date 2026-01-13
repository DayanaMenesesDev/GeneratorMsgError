import { errors } from './errors.js'
const submit = document.getElementById('submit');
const tables = document.getElementById('tables')
const containerMsgError = document.getElementById('containerMsgError')
const resultGame = document.getElementById('resultGame')
const errorBy = document.getElementById('errorBy')
const form = document.getElementById('form')
const dealerName = document.getElementById('dealerName');
const time = document.getElementById('time');
const inputError = document.getElementById('inputError');
const linkVideo = document.getElementById('linkVideo');
    
    let resultState;
    var table;
    let cancelGame;

errorBy.addEventListener('input', () => {
    
    const inputDealerName = document.createElement('input');
    inputDealerName.setAttribute('type', 'text');
    inputDealerName.setAttribute('id', 'dealerName');
    inputDealerName.classList.add('dealerName');
    
    if (errorBy.checked) {
        errorBy.insertAdjacentElement('afterend', inputDealerName)
    } else {
        let dealer = document.querySelector('.dealerName');
        form.removeChild(dealer)
    }

})

form.addEventListener('submit', (e)=> {
    e.preventDefault()

    const errorMsg = inputError.value.split(" - ")
    const codeErr = errorMsg[0]
    const searchTable = (v)=> {

        let valueTable = v.value;
        if (resultGame.checked) { cancelGame = 'YES'; } else { cancelGame = 'NO'; }

        switch (valueTable) {
            case 'ATGXBAC101':
                table = {
                    tableName: 'BACCARAT', 
                    tableID: 'ATGXBAC101'}
                break;
            case 'ATGXRT101':
                table = {
                    tableName: 'ROULETTE', 
                    tableID: 'ATGXRT101'}
                break;
            case 'ATGXAB101':
                table = {
                    tableName: 'ANDAR BAHAR', 
                    tableID: 'ATGXAB101'}
                break;
            case 'ATGX1DT101':
                table = {
                    tableName: 'DRAGON TIGER ONE DAY', 
                    tableID: 'ATGX1DT101'}
                break;
            case 'ATGXB101':
                table = {
                    tableName: 'SICBO', 
                    tableID: 'ATGXB101'}
                break;
            case 'ATGXPOK101':
                table = {
                    tableName: '20-20 POKER', 
                    tableID: 'ATGXPOK101'}
                break;
            case 'ATGX1TP101':
                table = {
                    tableName: 'TEEN PATTI ONE DAY', 
                    tableID: 'ATGX1TP101'}
                break;
            case 'ATGXAK47101':
                table = {
                    tableName: 'AK47 TEENPATTI', 
                    tableID: 'ATGXAK47101'}
                break;
            case 'ATGX29BC101':
                table = {
                    tableName: '29 BACCARAT', 
                    tableID: 'ATGX29BC101'}
                break;
            case 'ATGXCAW101':
                table = {
                    tableName: 'CASINO WAR', 
                    tableID: 'ATGXCAW101'}
                break;
            case 'ATGXRT17101':
                table = {
                    tableName: 'CASINO RACE TO 17', 
                    tableID: 'ATGXRT17101'}
                break;
            case 'ATGXDT2101':
                table = {
                    tableName: 'DRAGON TIGER 2', 
                    tableID: 'ATGXDT2101'}
                break;
        
            default:
                break;
        }
    }
    searchTable(tables)
    
    const roundID = document.getElementById('roundID').value
    const div = document.createElement('div')
    console.log(errors[codeErr]);
    if (errorBy.checked) {
        
        let dealerName = document.getElementById('dealerName').value;
    containerMsgError.innerHTML = `
        <div>
            <p><b>DEALER ERROR</b></p>
            <p><b>${table.tableName}</b></p><br>
            <p>1. Table: ${table.tableID}</p>
            <p>2. Round: ${roundID}</p>
            <p>3. Result: ${cancelGame}</p>
            <p>4. Time: ${time.value}</p>
            <p>5. Dealer: ${dealerName}</p>
            <p>6. Situation: ${errors[codeErr].situation}</p>
            <p>7. Solution: ${errors[codeErr].solution}</p>
            <p>${linkVideo.value}</p>
        </div>
        `
    } else {
    containerMsgError.innerHTML = `
        <div>
            <p><b>SYSTEM ERROR</b></p>
            <p><b>${table.tableName}</b></p><br>
            <p>1. Table: ${table.tableID}</p>
            <p>2. Round: ${roundID}</p>
            <p>3. Result: ${cancelGame}</p>
            <p>4. Time: ${time.value}</p>
            <p>5. Situation: ${errors[codeErr].situation}</p>
            <p>6. Solution: ${errors[codeErr].solution}</p>
            <p>${linkVideo.value}</p>
        </div>
        `
    }



})



const localStorageKey = 'to-do-list-lv';

function validateIfExistsNewTask(){
    let values = JSON.parse(localStorage.getItem(localStorageKey) || "[]")
    let inputValue = document.getElementById('input-new-task').value
    let exists = values.find(x => x.name == inputValue)
    return !exists ? false : true
} 

function Newtask() {
    let input = document.getElementById('input-new-task');
    let taskName = input.value.trim();

    if (!taskName) {
        alert('Digite algo para inserir em sua lista');
        return;
    }

    // Usa a função de validação
    if (validateIfExistsNewTask()) {
        alert('Tarefa já existe na lista!');
        input.value = '';
        return;
    }

    let values = JSON.parse(localStorage.getItem(localStorageKey) || "[]");
    values.push({ name: taskName });
    localStorage.setItem(localStorageKey, JSON.stringify(values));

    input.value = '';
    showValues();
}


function Newtask() {
    let input = document.getElementById('input-new-task');

 
    if (!input.value) {
        alert('Digite algo para inserir em sua lista');
    }
    else if(validateIfExistsNewTask()){
        alert('já existe uma task com essa descrição!')
    } else {
      
        let values = JSON.parse(localStorage.getItem(localStorageKey) || "[]");
        

        values.push({
            name: input.value
        });
        

        localStorage.setItem(localStorageKey, JSON.stringify(values));
        
    
        input.value = '';
        
    
        showValues();
    }
}

function showValues() {

    let values = JSON.parse(localStorage.getItem(localStorageKey) || "[]");
    let list = document.getElementById('to-do-list');


    list.innerHTML = '';

    values.forEach(value => {
        list.innerHTML +=`<li>${value.name}<button id='btn-ok' onclick='removeItem("${value.name}")'><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-check-lg" viewBox="0 0 16 16">
  <path d="M12.736 3.97a.733.733 0 0 1 1.047 0c.286.289.29.756.01 1.05L7.88 12.01a.733.733 0 0 1-1.065.02L3.217 8.384a.757.757 0 0 1 0-1.06.733.733 0 0 1 1.047 0l3.052 3.093 5.4-6.425z"/>
</svg></button></li>`;
    });
}


document.addEventListener('DOMContentLoaded', showValues);

function removeItem(itemName) {
    let values = JSON.parse(localStorage.getItem(localStorageKey) || "[]");

    values = values.filter(value => value.name !== itemName);

    localStorage.setItem(localStorageKey, JSON.stringify(values));

    showValues();
}
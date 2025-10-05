// Учитывать SAVE
let myForm = document.forms.toDoForm;
let myList = document.querySelector('.list-group');
let container = document.querySelector('.container');
let sortArg = 0; // 1 - по возрастанию, -1 - по убыванию
let fontSize = 15;
let list = []

//После загрузки контента берем данные из локального хранилища
document.addEventListener('DOMContentLoaded', function() {
    getLSItem('opt');
    if (sortArg > 0){
        setSortElemVisability('sortup','sortdown');
    } else if (sortArg < 0) {
        setSortElemVisability('sortdown','sortup');
    } else {
        hideSortIcons();
    }

    getLSItem('list');
    list.forEach(element => {
        let li = document.createElement('li');
        li.innerHTML = `<span>${element.text}</span>  
                        <div class="btns">
                            <bt class="isDone">✔</bt>
                            <bt class="removeBtn">❌</bt> 
                        </div>`;
        li.className = 'list-group-item';
        if (element.isDone) {
            li.classList.add('done');
        }
        li.dataset.id = element.id;
        li.style.fontSize = fontSize + 'px';
        myList.append(li);            
    });
})

//Обработка кнопок форм
container.addEventListener('submit', function() {
    event.preventDefault();

    let title = myForm.title.value;
    // Добавление
    if (event.submitter.classList.contains('add-value')) {
        if (title.trim()) {
            let li = document.createElement('li');
            li.innerHTML = `<span>${title}</span>  
                            <div class="btns">
                                <bt class="isDone">✔</bt>
                                <bt class="removeBtn">❌</bt> 
                            </div>`;
            li.className = 'list-group-item';
            li.dataset.id = Date.now();
            li.style.fontSize = fontSize + 'px';
            myList.append(li);

            list.push({ 
                id: li.dataset.id, 
                isDone: false, 
                text: title
            })
        }
        myForm.reset();

    //Удаление выделенного значения
    } else if (event.submitter.classList.contains('clear-value')) {
        for (let i = myList.children.length - 1; i >=0 ; i--) {  
            li = myList.children[i];
            id = li.dataset.id;
            y = list.findIndex(x => x.id == id);
            if (li.classList.contains('done')) {
                list.splice(y,1);
                li.remove();
            }            
        }
        myForm.reset();
        if (list.length == 0){
            sortArg = 0;
            hideSortIcons();
        }
    
    //Очистка списка
    } else if (event.submitter.classList.contains('clear-list')) {
        myList.innerHTML = '';
        list = []
        sortArg = 0;
        hideSortIcons();
    
    //Сортировка
    } else if (event.submitter.classList.contains('sort-list')) {        
        sortArg = - sortArg;
        let arr = Array.from(myList.children);
        // console.log(myList.children);
        if (sortArg == 0) {
            sortArg = 1;
        }
        if (arr.length) {
            arr.sort(
                (s1, s2) => 
                sortArg * s1.querySelector('span').textContent.localeCompare(s2.querySelector('span').textContent)
            );
            list.sort(
                (s1, s2) =>
                    sortArg * s1.text.localeCompare(s2.text)
            )
        }
        myList.innerHTML = '';
        arr.forEach(element => {
            myList.append(element);
        });

        if (sortArg > 0){
            setSortElemVisability('sortup','sortdown');
        } else {
            setSortElemVisability('sortdown','sortup');
        }

    //Изменение размера текста
    } else if (event.submitter.classList.contains('size-up')) {     
        fontSize += 1;
        setSize(fontSize);

    } else if (event.submitter.classList.contains('size-down') && fontSize > 5) {           
        fontSize -= 1;
        setSize(fontSize);

    }
    // Отправляем в локальное хранилище
    setLSItem('list'); 
    setLSItem('opt'); 
});

//Обработка кнопок строки
myList.addEventListener('click', function() {
    id = event.target.parentElement.parentElement.dataset.id;
    i = list.findIndex(x=>x.id==id);
    // Удаление
    if (event.target.className == 'removeBtn') {
        list.splice(i,1);
        if (list.length == 0){
            sortArg = 0;
            hideSortIcons();
        }
        event.target.parentElement.parentElement.remove();
    // Выделение
    } else if (event.target.className == 'isDone') {
        list[i].isDone = !list[i].isDone;
        if (event.target.parentElement.parentElement.classList.contains('done')) {
            event.target.parentElement.parentElement.classList.remove('done');
        } else {
            event.target.parentElement.parentElement.classList.add('done');
        }
    }
    // Отправляем в локальное хранилище
    setLSItem('list'); 
    setLSItem('opt'); 
})

//Установить размер текста
function setSize(fontSize){    
    for (const child of myList.children) {
        child.style.fontSize = fontSize + 'px';
    }
    list.forEach(element => {
        element.fontSize = fontSize;
    });
}

//Отображение иконок сортировки по возрастанию/по убыванию
function setSortElemVisability(visElemName,unvisElemName){
    document.getElementsByName(visElemName)[0].style.display = 'inline';
    document.getElementsByName(unvisElemName)[0].style.display = 'none';
}

//Скрыть иконки сортировки
function hideSortIcons(){
    document.querySelectorAll('output').forEach(element => {
        element.style.display = 'none';
    });
}

//Отправляем данные в Local Storage
function setLSItem(key){
    switch (key) {
        case 'list': {
            localStorage.setItem(key, JSON.stringify(list));
            break;
        }
        case 'opt': {
            let opt = {
                sortArg: sortArg,
                fontSize: fontSize
            }
            localStorage.setItem(key, JSON.stringify(opt));
            break;
        }
    }
}

//Забираем данные из Local Storage
function getLSItem(key){
    switch (key) {
        case 'list': {
            let json = localStorage.getItem(key);
            list = JSON.parse(json);
            break;
        }
        case 'opt': {
            let json = localStorage.getItem(key);
            opt = JSON.parse(json);
            sortArg = opt.sortArg;
            fontSize = opt.fontSize;
            break;
        }
    }
}







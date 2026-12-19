const mes = document.getElementById("mes");
const cat = document.getElementById("category");
const button = document.getElementById("button");
const ButtonBySearch = document.getElementById("BySearch");
const search = document.getElementById("search");
const show = document.getElementById("Show");
const free = document.getElementById("free");

let filt = [];

const main = [
    { title: "3060", category: "видеокарты", discript: "видеокарта для пк", code: "24A", number: 1 },
    { title: "5-5600", category: "процессоры", discript: "процессор для Пк", code: "24A", number: 1 },
    { title: "crucial", category: "озу", discript: "Озу для Пк", code: "24A", number: 1 },
    { title: "1660", category: "видеокарты", discript: "видеокарта для пк", code: "24A", number: 1 }
];
function POp (){
    const yuy = filt.map((product) =>{
        return product.title
    })
    yuy.forEach((pupies) =>{
        const il = document.createElement("li");
        il.textContent = ` имя:${pupies.title}`
        show.append(il)
    })
}
function Render() {
    mes.innerHTML = "";

    filt = main.filter((pro) => {
        const ByCategory = cat.value === "" || cat.value === pro.category;
        const BySearch = pro.code.toLowerCase().includes(search.value.toLowerCase());
        const ByFree = !free.checked || pro.number > 0;
        return ByCategory && BySearch && ByFree;
    });

    filt.forEach((el) => {
        const li = document.createElement("li");
        li.textContent = `название: ${el.title}, категория: ${el.category}, описание: ${el.discript}, код: ${el.code}, количество: ${el.number}`;
        mes.append(li);
    });
}


Render();
show.addEventListener("click", POp)
button.addEventListener("click", Render);
ButtonBySearch.addEventListener("click", search);
cat.addEventListener("change", Render);
search.addEventListener("input", Render);
free.addEventListener("change", Render);

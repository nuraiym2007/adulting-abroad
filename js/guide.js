let tips = [];

function renderTips(list){
    const container=document.querySelector("#tips-container");
    container.textContent="";

    list.forEach( tip => {
        const artnew=document.createElement("article");

        const headnew=document.createElement("h3");
        headnew.textContent=tip.title;

        const parnew=document.createElement("p");
        parnew.textContent=tip.category;

        const parnew2=document.createElement("p");
        parnew2.textContent=tip.description;

        artnew.append(headnew,parnew,parnew2);
        container.append(artnew);
    }

    )
}

const sortedbutton=document.querySelector("#sort");
const resetbutton=document.querySelector("#reset");
const categorySelected=document.querySelector("#category");
const searchInput=document.querySelector("#search")

let isSorted=false;

function updateTips(){
    let results=tips.slice();

    const selected=categorySelected.value;
    if(selected !== "all"){
        results=results.filter(tip => tip.category === selected);
    }

    const search=searchInput.value.toLowerCase();
    results=results.filter(tip =>
    tip.title.toLowerCase().includes(search) ||
    tip.description.toLowerCase().includes(search) ||
    tip.category.toLowerCase().includes(search)
    );

    if(isSorted === true){
        results.sort((a,b) => a.title.localeCompare(b.title));
    }
    renderTips(results);
}

categorySelected.addEventListener("input", () => {
    updateTips();
})

searchInput.addEventListener("input", () => {
    updateTips();
})

sortedbutton.addEventListener("click" , () => {
    isSorted=true;
    updateTips();
})

resetbutton.addEventListener("click", () => {
    searchInput.value="";
    categorySelected.value="all";
    isSorted=false;
    updateTips();
})

async function loadTips(){
    const container = document.querySelector("#tips-container");
    container.textContent = "Loading survival tips...";
    
    try {
        const response = await fetch("data/tips.json");

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        tips = await response.json();
        updateTips();

    } catch (error) {
        console.log(error);
        container.textContent = "Unable to load survival tips. Please try again later.";
    }
}

loadTips();

const form = document.querySelector("#tip-form");


function feedback(message){
    document.querySelector("#feedback").textContent = message;
}

async function send(submission) {
    feedback("Sending...");

    try{
        const responce = await fetch(
            "https://jsonplaceholder.typicode.com/posts", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(submission)
            }
        );
    if(!responce.ok){
        throw new Error(`HTTP ${responce.status}`);
    }
    const result = await responce.json();

    feedback(`Tip submitted successfully! Your ID: ${result.id}`);

        form.reset();
    }
    catch (error) {
        feedback("Unable to submit your tip. Please try again: ");
        console.error(error);
    }
}


form.addEventListener("submit", (event) => {
    event.preventDefault(); /* prevents page from reloading */

let rating = "";

for (let i = 1; i <= 5; i++) {
    const radio = document.querySelector("#rating" + i);

    if (radio.checked) {
        rating = radio.value;
    }
}
    const submission = {
        name: document.querySelector("#name").value,
        email: document.querySelector("#email").value,
        category: document.querySelector("#tip-category").value,
        tip: document.querySelector("#tip").value,
        rating: rating,
        permission: document.querySelector("#permission").checked
    };
    send(submission);
});


const input1 = document.getElementById("input1");
const input2 = document.getElementById("input2");
const addbtn = document.getElementById("addbtn");
const taskctr = document.getElementById("taskctr");


addbtn.addEventListener("click",() => {
    const task1 = input1.value.trim();
    const task2 = input2.value.trim();

    if(task1 == "" && task2 == "") {
        alert("Please fill all the fields");
    } else {
        const tctr = document.createElement("div");
        tctr.classList.add("tctr");

        const cinput1 = document.createElement("p");
        cinput1.classList.add("cinput1");
        cinput1.textContent = task1;

        const cinput2 = document.createElement("p");
        cinput2.classList.add("cinput2");
        cinput2.textContent = task2;

        const cremovebtn = document.createElement("button");
        cremovebtn.classList.add("cremovebtn");
        cremovebtn.textContent = "Remove";

        cremovebtn.addEventListener("click",() => {
            tctr.remove();
        })

        tctr.appendChild(cinput1);
        tctr.appendChild(cinput2);
        tctr.appendChild(cremovebtn);

        taskctr.append(tctr);
        input1.value = "";
        input2.value = "";
    }
})
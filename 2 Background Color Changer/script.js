const parent = document.querySelector('.parent');

parent.addEventListener('click', (e) => { 
    // agar hum parent pr event lgate hai toh woh child pr bhi lgega yhin event bubbling hai.

    // e.target yhan parent ke jitne bhi child hai unko access kr lega, agar hum kisi bhi child pr click krenge toh woh click hoga
    // const child = e.target;
    const body = document.querySelector('body');
    // body.style.backgroundColor = e.target.id;
})
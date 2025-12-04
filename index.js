//Changing Theme
const root = document.documentElement;
const darkTheme = document.getElementById('theme-1');
const whiteTheme = document.getElementById('theme-2');
const magentaTheme = document.getElementById('theme-3');

//The calculator variables
const buttons = document.querySelectorAll(".calculator-items button");
const calculatorScreen = document.getElementById('Calculator-screen_number');
const calculatorResult = document.getElementById('Calculator-screen_result');

darkTheme.addEventListener('change', (event)=>{
    if(event.target.checked){
        removingTheme('theme2')
        removingTheme('theme3');
        changingTheme("theme");
    }
});

whiteTheme.addEventListener('change', (event)=>{
    if(event.target.checked){
        removingTheme('theme1');
        removingTheme('theme3');
        changingTheme("theme2");
    }
})

magentaTheme.addEventListener('change', (event)=>{
    if(event.target.checked){
        removingTheme('theme1');
        removingTheme('theme2');
        changingTheme("theme3");
    }
})

function removingTheme(className){
    root.classList.remove(className);
}

function changingTheme(className){
    root.classList.add(className);
}

buttons.forEach(btn => {
    btn.addEventListener('click', ()=>{
        const value = btn.dataset.value;
        const action = btn.dataset.action;

        if(value){
            calculatorScreen.textContent += value;
        }

        if(action === 'del'){
            calculatorScreen.textContent = calculatorScreen.textContent.slice(0, -1);
            calculatorResult.textContent = calculatorResult.textContent.slice(0,-1);
        }

        if(action === 'reset'){
            calculatorScreen.textContent = '';
            calculatorResult.textContent = '';
        }

        if(action === 'result'){
            const result = eval(calculatorScreen.textContent);
            calculatorResult.textContent = result;
        }
    })
})
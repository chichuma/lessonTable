const tableSelecter = document.getElementById("tableSelecter");
let selectcore = null;
let selectWeek = null;

function createSelectBar(week) {
    if(selectcore != null)
        tableSelecter.removeChild(selectcore)
    let bar = document.createElement('div');
    bar.id = "selectBar";
    selectcore = bar;
    if(week != 1) {
        bar.appendChild(createSelectButton(-1));
    }
    for(let i = week - 2; i <= week + 2; i++) {
        if(i>=1 && i<=17) {
            bar.appendChild(createSelectButton(i));
        } else {
            bar.appendChild(createSelectButton(-2));
        }
    }
    if(week != 17) {
        bar.appendChild(createSelectButton(0));
    }
    tableSelecter.appendChild(bar);
}

function createSelectButton(type) {
    const button = document.createElement("div");
    let text = null;
    if(type === -1) {
        text = '<';
    } else if(type === 0) {
        text = '>';
    } else if(type === -2) {
        button.innerHTML = '<div class="emptyBut">'+" "+'</div>';
        return button;
    } else{
        text = type;
    }
    button.innerHTML = '<div class="selBut" role="button" tabindex="0" onclick="jumpToWeek('+type+')">'+text+'</div>';
    if(type === selectWeek)
        button.className = "selectedBut";
    return button;
}

function jumpToWeek(target) {
    if(target === -1) {
        target = selectWeek-1;
    } else if(target === 0) {
        target = selectWeek+1;
    }
    if(target < 1 || target > 17) {
        return;
    }
    switchToWeek(target);
    createSelectBar(target);
}

document.addEventListener('keydown', function(event) {
    if (event.ctrlKey) {
        if (event.key === 'ArrowLeft') {
            event.preventDefault();
            jumpToWeek(-1);
        } else if (event.key === 'ArrowRight') {
            event.preventDefault();
            jumpToWeek(0);
        }
    }
});
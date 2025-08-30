const tableContainer = document.getElementById("tableContainer");
const weekhtml = [];
const height = 30;
var container;

function Lesson(info) {
    this.stweek = parseInt(info[0]);
    this.edweek = parseInt(info[1]);
    this.stles = parseInt(info[2]);
    this.edles = parseInt(info[3]);
    this.week = parseInt(info[4]);
    this.lesname = info[5];
    this.teacher = info[6];
    this.classroom = info[7];
    this.persons = parseInt(info[8]);
}

function loadLesFile() {
    //处理文件
    return fetch('../res/lesson.csv')
        .then(response => response.text())
        .then(data => {
            console.log('CSV数据加载成功');
            //处理行
            const lines = data
                .split(/\r?\n/)
                .filter(line => line.length > 0);
            console.log('解析行数:', lines.length);
            //处理数据
            const lessons = [];
            for(let i = 1; i < lines.length; i++) {
                var info = lines[i].split(',');
                lessons[i] = new Lesson(info);
            }
            console.log('课程数量:', lessons.length);
            //生成html块
            createHtmlPage(lessons);
            console.log('块已生成');
        })
        .catch(error => {
            alert('载入课表文件失败: ' + error);
        });
}

function createHtmlPage(lessons) {
    for(let week = 1; week <= 17; week++) {
        weekhtml[week] = document.createElement('table');
        {
            let tableline = document.createElement('tr');
            let headtable = document.createElement('td');
            let weekShow = document.createElement('div');
            weekShow.innerText = "第"+week+"周";
            weekShow.className = "timetbBlock";
            weekShow.id = "weekShow";
            headtable.appendChild(weekShow);
            tableline.appendChild(headtable);
            for(let lesday = 1; lesday <= 5; lesday++) {
                let block = document.createElement('td');
                block.className = 'timetbBlock';
                block.style.height = 40 + "px";
                block.innerHTML = 
                '<div>\
                    <div class="weekBar">'+weekChine[lesday]+'</div>\
                    <div class="dateBar">'+counTableTime(week,lesday)+'</div>\
                </div>'
                tableline.appendChild(block);
            }
            weekhtml[week].appendChild(tableline);
        }
        for(let lestime = 1; lestime <= 15; lestime++) {
            let tableline = document.createElement('tr');
            {
                let block = document.createElement('td');
                block.className = 'timetbBlock';
                block.style.height = height + "px";
                block.innerHTML = 
                '<div>\
                    <div class="Paragraph">'+lestime+'</div>\
                    <div class="lesStartTime">'+timeTable[lestime].st+'</div>\
                    <div class="lesEndTime">'+timeTable[lestime].ed+'</div>\
                </div>'
                tableline.appendChild(block);
            }
            for(let lesday = 1; lesday <= 5; lesday++) {
                let res = searchlesson(lessons,week,lesday,lestime);
                if(res === 0) {
                    let block = document.createElement('td');
                    block.className = 'emptyBlock';
                    let div = document.createElement('div');
                    div.className = 'emptyLines';
                    block.style.height = height + "px";
                    block.appendChild(div);
                    tableline.appendChild(block);
                }
                else if(res === 1) {
                    continue;
                }
                else {
                    let block = document.createElement('td');
                    block.className='lessonBlock';
                    block.rowSpan = res.edles-res.stles+1;
                    block.style.height = block.rowSpan*height + "px";
                    block.innerHTML = 
                    '<div>\
                        <div class="lesline">'+res.lesname+'</div>\
                        <div class="teacherline">'+res.teacher+'</div>\
                        <div class="roomline">'+res.classroom+'</div>\
                    </div>'
                    tableline.appendChild(block);
                }
            }
            weekhtml[week].appendChild(tableline);
        }
    }
}

function searchlesson(lessons,week,day,time) {
    let isget = false;
    for(let i = 1; i < lessons.length; i++) {
        if(lessons[i].week === day) {
            if(lessons[i].stweek <= week && lessons[i].edweek>=week) {
                if(lessons[i].stles <= time && lessons[i].edles>=time) {
                    if(lessons[i].stles === time)
                        return lessons[i];
                    else
                        return 1;
                }
            }
        }
    }
    return 0;
}

window.onload = function initial() {
    loadTimeTable()
        .then(() => loadLesInfo())
        .then(() => loadLesFile())
        .then(() => {
            selectWeek = countCurWeek();
            tableContainer.appendChild(weekhtml[selectWeek]);
            createSelectBar(selectWeek);
            container = tableContainer.children;
            console.log("initial success");
        })
        .catch(error => {
            alert('初始化失败: ' + error);
        });
    console.log("timeget success");
}

function switchToWeek(week) {
    if(week < 1 || week > 17) {
        alert("周数错误");
        return;
    }
    tableContainer.removeChild(container[0]);
    tableContainer.appendChild(weekhtml[week]);
    selectWeek = week;
}
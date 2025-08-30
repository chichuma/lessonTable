const timeContainer = document.getElementById("timeShower");
const weekChine = ['周天','周一','周二','周三','周四','周五'];
let currectWeek = null;
let startTime = null;
let timeTable = null;
let lesInfo = null;

function loadTimeTable() {
    return fetch('../res/timetable.json')
        .then(response => response.json())
        .then(data => {
            timeTable = data;
            console.log('时间表数据加载成功');
            return timeTable;
        })
        .catch(error => {
            console.error('载入时间表文件失败:', error);
            throw error;
        });
}

function loadLesInfo() {
    return fetch('../res/lessoninfo.json')
        .then(response => response.json())
        .then(data => {
            lesInfo = data;
            console.log('课程信息数据加载成功');
            startTime = new Date(lesInfo.stTime.year,lesInfo.stTime.month-1,lesInfo.stTime.day);
            console.log('课程起始：'+startTime.getFullYear()+'/'+(startTime.getMonth()+1)+'/'+startTime.getDate());
            return lesInfo;
        })
        .catch(error => {
            console.error('载入课程信息文件失败:', error);
            throw error;
        });
}

/*function initTime() {
    const currentTime = new Date();
    timeContainer.innerHTML = 
    '<div>\
        <div id="date">'+currentTime.getFullYear()+"/"+currentTime.getMonth()+"/"+currentTime.getDate()+'</div>\
        <div id="time">'+currentTime.getHours()+":"+currentTime.getMinutes()+":"+currentTime.getSeconds()+'</div>\
    </div>';
}*/

function updateTime() {
    const currentTime = new Date();
    document.getElementById("date").textContent = currentTime.getFullYear()+"/"+(currentTime.getMonth()+1)+"/"+currentTime.getDate();
    document.getElementById("time").textContent = currentTime.getHours()+":"+String(currentTime.getMinutes()).padStart(2,'0')+":"+String(currentTime.getSeconds()).padStart(2,'0');
}

function counTableTime(week,lesday) {
    const tableDay = new Date(startTime.getTime() + ((week - 1)*7 + lesday - 1) *24*60*60*1000);
    return (tableDay.getMonth()+1)+"/"+(tableDay.getDate());
}

function countCurWeek() {
    const currentTime = new Date();
    const timeDifference = currentTime.getTime()-startTime.getTime();
    if(timeDifference <= 0) {
        currectWeek = 1;
        return 1;
    } else {
        const weekDifference = Math.floor(timeDifference / (1000 * 60 * 60 * 24 * 7));
        currectWeek = weekDifference;
        return weekDifference;
    }
}
setInterval(updateTime, 1000);
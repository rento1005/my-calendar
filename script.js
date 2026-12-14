let currentDate = new Date();
let selectedDate = "";

// 予定を保存する
let events = JSON.parse(localStorage.getItem("events")) || {};

function showCalendar() {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    // 年月を表示
    document.getElementById("month").textContent =
        year + "年 " + (month + 1) + "月";

    const days = document.getElementById("days");
    days.innerHTML = "";

    // 月の最初の曜日
    const firstDay = new Date(year, month, 1).getDay();

    // 月の最後の日
    const lastDate = new Date(year, month + 1, 0).getDate();

    // 月初めまでの空白
    for (let i = 0; i < firstDay; i++) {
        days.innerHTML += "<div></div>";
    }

    // 日付を表示
    for (let i = 1; i <= lastDate; i++) {
        const day = document.createElement("div");

        day.className = "day";
        day.textContent = i;

        // 予定がある日には●を表示
        const date = year + "-" +
            String(month + 1).padStart(2, "0") + "-" +
            String(i).padStart(2, "0");

        if (events[date] && events[date].length > 0) {
            day.textContent += " ●";
        }

        day.onclick = function () {
            selectedDate = year + "-" +
                String(month + 1).padStart(2, "0") + "-" +
                String(i).padStart(2, "0");

            document.getElementById("selectedDate").textContent =
                selectedDate;

            showCalendar();
            //選択した日の予定を表示
            showEvents();
        };

        if (selectedDate === year + "-" +
            String(month + 1).padStart(2, "0") + "-" +
            String(i).padStart(2, "0")) {
            day.classList.add("selected");
        }

        days.appendChild(day);
    }
}

// 月を変更
function changeMonth(value) {
    currentDate.setMonth(currentDate.getMonth() + value);
    showCalendar();
}

// カレンダーを最初に表示
showCalendar();

// 予定を追加する


async function addEvent() {
    const text = document.getElementById("eventInput").value;
    const start = document.getElementById("startTime").value;
    const end = document.getElementById("endTime").value;

    if (selectedDate === "") {
        alert("日付を選択してください");
        return;
    }

    if (text === "") {
        alert("予定を入力してください");
        return;
    }

    if (start === "" || end === "") {
        alert("開始時間と終了時間を選択してください");
        return;
    }

    if (start >= end) {
        alert("終了時間は開始時間より後にしてください");
        return;
    }

    const formData = new FormData();
    formData.append("date", selectedDate);
    formData.append("title", text);
    formData.append("start", start);
    formData.append("end", end);

    try {
        const response = await fetch("add_event.php", {
            method: "POST",
            body: formData
        });

        const result = await response.text();

        if (!response.ok) {
            throw new Error(result);
        }

        alert(result);

        document.getElementById("eventInput").value = "";
        document.getElementById("startTime").value = "";
        document.getElementById("endTime").value = "";

        showCalendar();
        showEvents();

    } catch (error) {
        alert("予定の保存に失敗しました：" + error.message);
    }
}



// 予定を表示する
function showEvents() {
    const list = document.getElementById("eventList");

    list.innerHTML = "";

    const eventArray = events[selectedDate] || [];

    eventArray.forEach(function (event, index) {
        const li = document.createElement("li");

        li.textContent =
            event.start + "～" + event.end + " " + event.name + " ";

        const button = document.createElement("button");
        button.textContent = "削除";

        button.onclick = function () {
            events[selectedDate].splice(index, 1);

            localStorage.setItem("events", JSON.stringify(events));

            showCalendar();
            showEvents();
        };

        li.appendChild(button);
        list.appendChild(li);
    });
}




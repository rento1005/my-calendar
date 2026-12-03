# カレンダーの作成
現在の日付を取得
new Date()

年月を取得
const year = currentDate.getFullYear();
const month = currentDate.getMonth();

年月を画面に表示
document.getElementById("month").textContent =
    year + "年 " + (month + 1) + "月";
JavaScriptでは月(month)が0から始まるため表示するときにプラス１をしておく
("month")はHTMLのid="month"のところに表示している

日付を表示する場所を取得
const days = document.getElementById("days");
days.innerHTML = "";
月を切り替えたときに前の月の日付が残らないようにするためにinnerHTML = "";で中身を空にする

月初めの曜日を取得
const firstDay = new Date(year, month, 1).getDay();
1日が何曜日なのかを取得する

月の最後の日を取得
const lastDate = new Date(year, month + 1, 0).getDate();
month+1で次の月を指定し、日付を０にする
JavaScriptでは翌月の0日を指定すると、前月の最後の日になってしまう

月初めまで空白を作成
for (let i = 0; i < firstDay; i++) {
    days.innerHTML += "<ｄiv></ｄiv>";}
1日が水曜日なら、日月火の３つの空白を作る
i<firstday・・・曜日の数だけ繰り返す
 <ｄiｖ ></ｄiv>で空白のマスを作成

日付を表示する
for (let i = 1; i <= lastDate; i++) {
    const day = document.createElement("div");

    day.className = "day";
    day.textContent = i;

    days.appendChild(day);
}

(let i = 1; i <= lastDate; i++)・・・日付の分だけ繰り返す
day.className = "day";・・・CSS用に要素に名前を付ける
    day.textContent = i;・・・１,２,３.........という日付の設定
days.appendChild(day);・・・作った日付をカレンダーに表示

月を変更する機能
function changeMonth(value) {
    currentDate.setMonth(currentDate.getMonth() + value);
    showCalendar();
}
changemonth(1)で翌月に移動
changemonth(-1)で前月に移動
setmonth()で月を変更する
showcalendarで変更後のカレンダーを再表示する

# 日付をクリックして選択
選択した日付を保存する
selectedDate = year + "-" +
    String(month + 1).padStart(2, "0") + "-" +
    String(i).padStart(2, "0");
例えば2026年11月1日を選択した場合selectedDate = "2026-11-26";になる
year : 年(2026)  
month+1 : 月(11)javascriptでは１月が０になるため１を足す。
i : 日(26)　String() : 数字を文字列に変換する
`padStart(2, "0")`：月日が1桁の場合、先頭に0を付けて2桁にする。
3月5日の場合、03-05となる

選んだ日付を画面に表示する
document.getElementById("selectedDate").textContent =
    selectedDate;
`getElementById("selectedDate")`：HTMLからselectedDateというIDの要素を取得する。    
`textContent`：その要素に文字を表示する。
`selectedDate`：先ほど保存した日付。

カレンダーの更新
showCalendar();  選択した日付に合わせてカレンダーの表示を更新できる。

選択した日付に色を付ける
if (selectedDate === year + "-" +
    String(month + 1).padStart(2, "0") + "-" +
    String(i).padStart(2, "0")) {
    day.classList.add("selected");
}
classList.add("selected")：selectedというCSSクラスを追加する。

日付をカレンダーに追加
days.appendChild(day);によって画面上に日付が表示される。

# 予定の追加
日付ごとに予定を保持する
if (!events[selectedDate]) {
    events[selectedDate] = [];
}
events[selectedDate]で選択した日付の予定を確認する
選んだ日付にまだ予定が追加されていなければ、新しい予定リストを作成するという意味
例
11月26日を初めて選択した場合events["2026-11-26"] = [];となる。

予定に配列を追加する
events[selectedDate].push(text);

予定をひとつづつ表示
eventArray.forEach(function(event) {
    const li = document.createElement("li");

    li.textContent = event;

    list.appendChild(li);
});


# 削除ボタン
        const button = document.createElement("button");
        button.textContent = "削除";　：ボタンの文字
        button.onclick = function () {　：クリックで処理
            events[selectedDate].splice(index, 1);　：予定を削除する
            localStorage.setItem("events", JSON.stringify(events));

            showEvents();
        };解説



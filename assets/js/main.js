const year = 2027
const months = ["一月","二月","三月","四月","五月","六月","七月","八月","九月","十月","十一月","十二月"]
// const days = ["日曜日","月曜日","火曜日","水曜日","木曜日","金曜日","土曜日"]
const days = ["日","月","火","水","木","金","土"]
// const days = ["月曜日","火曜日","水曜日","木曜日","金曜日","土曜日","日曜日"] Starting on monday

// optional (?) Gotta do something with these someday
const monthsFurigana = ["いちがつ","にがつ","さんがつ","しがつ","ごがつ","ろくがつ","しちがつ","はちがつ","くがつ","じゅうがつ","じゅういちがつ","じゅうにがつ"]
const daysFurigana = ["にちようび","げつようび","かようび","すいようび","もくようび","きんようび","どようび"]
// const daysFurigana = ["げつようび","かようび","すいようび","もくようび","きんようび","どようび","にちようび",] Starting on monday
//

const cal = document.getElementById("calendar")

for(let m = 0; m < 12; m++) {
    const firstDay = new Date(year, m, 1).getDay()
    const startOffset = firstDay;
    const daysInMonth = new Date(year, m+1, 0).getDate()

    //first opens the html these are the opening tags the closing ones are far away
    let html = `<div><div class="month-title"><ruby>${months[m]}<rt>${monthsFurigana[m]}</rt></ruby></div><table><thead><tr>`
    days.forEach(d => html += `<th>${d}</th>`)
    html += `</tr></thead><tbody><tr>`

    //this lines up the first day of the month to its correct day
    for(let i = 0; i < startOffset; i++) html += `<td></td>`

    for(let d = 1; d <= daysInMonth; d++) {
        html += `<td>${d}</td>`
        if ((d + startOffset) % 7 === 0 && d !== daysInMonth) html += `</tr><tr>`;
    }

    //closing tags & sending it to the actual html
    html += `</tr></tbody></table></div>`;
    cal.innerHTML += html
}
var today = new Date();

var currentMonth = today.getMonth();
var currentYear = today.getFullYear();

function generateCalendar() {

    var firstDay = new Date(currentYear, currentMonth, 1).getDay();

    var totalDays = new Date(currentYear, currentMonth + 1, 0).getDate();

    var calendar = document.getElementById("calendar");

    var monthName = new Date(currentYear, currentMonth).toLocaleString("en-US", {
        month: "long"
    });

    document.getElementById("month").innerHTML = monthName + " " + currentYear;

    var days = "";
    var date = 1;

    for (var i = 0; i < 6; i++) {

        days += "<tr>";

        for (var j = 0; j < 7; j++) {

            if (i == 0 && j < firstDay) {
                days += "<td></td>";
            }

            else if (date <= totalDays) {

                if (date == today.getDate() &&
                    currentMonth == today.getMonth() &&
                    currentYear == today.getFullYear()) {

                    days += "<td style='background: yellow;'>" + date + "</td>";
                }

                else {
                    days += "<td>" + date + "</td>";
                }

                date++;
            }

            else {
                days += "<td></td>";
            }
        }

        days += "</tr>";
    }

    calendar.innerHTML = days;
}

function previousMonth() {

    currentMonth--;

    if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    }

    generateCalendar();
}

function nextMonth() {

    currentMonth++;

    if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    }

    generateCalendar();
}

generateCalendar();
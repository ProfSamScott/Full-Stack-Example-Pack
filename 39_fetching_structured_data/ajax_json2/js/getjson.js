/**
 * Gets a JSON-encoded list of user objects.
 * 
 * Sam Scott, McMaster University, 2026
 */
window.addEventListener("load", function () {

    /**
     * Gets a user object and converts it to HTML for inclusion on the page.
     * @param {User} user 
     */
    function userToHtml(user) {
        let html = "<div>";
        html += "<h3>" + user.lastname + ",  " + user.firstname + "</h3>";
        html += "<p>Final Exam: " + user.finalexam + "</p>";
        html += "</div>";
        return html;
    }
    /**
     * This function should be called when the AJAX call is complete
     * and the json-encoded array has been extracted from the response.
     * @param {Array} users
     */
    function showUsers(users) {
        // build an html string and compute the average grade
        console.log(users)
        let students = "";
        let sum = 0;
        for (let i = 0; i < users.length; i++) {
            students += userToHtml(users[i]);
            sum += users[i].finalexam;
        }
        let avg = sum / users.length;

        // output the summary
        const span = document.getElementById("target");
        span.innerHTML = users.length + " users. Average Grade: " + avg + ".";

        // output the students
        document.getElementById("students").innerHTML = students;

        console.log(users); // debug
    }

    const button = document.getElementById("clickme");
    button.addEventListener("click", async function () {

        // construct the url (try both)
        const url = "server/userlist.php";
        //const url = "server/userlist2.php";

        console.log(url); // debug

        // do the fetch
        const response = await fetch(url);
        if (response.status == 200) {
            showUsers(await response.json());
        } else {
            console.log("SOMETHING WENT WRONG (" + response.status + " " + response.statusText + ")");
        }
    });
});

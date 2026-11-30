/**
 * Sends an AJAX request to checknum.php and updates the message.
 * 
 * Sam Scott, McMaster University, 2026
 */
window.addEventListener("load", function () {
    document.getElementById("check").addEventListener("click", async function () {

        // Fetch request to checknum.php
        const response = await fetch("checknum.php", { credentials: 'include' });
        let msg;
        if (response.status == 200) {
            const data = await response.json();
            if (data === -1) {
                // if response is -1, there is no session.
                msg = "YOU'RE DONE! KINDLY LEAVE THE STORE.";
            } else {
                // Otherwise, give them a progress report
                msg = "You have moved " + data.movedup + " spots.";
                switch (data.position) {
                    case 0:
                        msg += "You're being served!";
                        break;
                    case 1:
                        msg += "You're next!";
                        break;
                    default:
                        msg += "You're number " + data.position + " in line.";
                        break;
                }
            }
        } else {
            msg = "ERROR " + response.status + " (" + response.statusText + ")";
        }
        // put the message on the page
        document.getElementById("message").innerHTML = msg;
    });
});

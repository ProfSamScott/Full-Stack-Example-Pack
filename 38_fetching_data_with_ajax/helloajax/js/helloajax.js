/**
 * A simple demonstration of the Fetch API.
 * 
 * Sam Scott, McMaster University, 2026
 */
window.addEventListener("load", function () {

    const button = document.getElementById("clickme");

    button.addEventListener("click", async function () {

        const span = document.getElementById("target");

        const response = await fetch("hello2.txt"); // send the request and wait

        if (response.status == 200) {               // check the result
            const text = await response.text();     // retrieves the response text
            span.innerHTML = text;                  // places the text on the page 
            console.log(text);      // debug
        } else {
            span.innerHTML = "SOMETHING WENT WRONG (" + response.status + " " + response.statusText + ")";
        }
    });
});

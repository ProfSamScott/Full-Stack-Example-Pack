/**
 * A demonstration of the Fetch API for receiving a JSON-encoded
 * array as a response.
 * 
 * Sam Scott, McMaster University, 2026
 */
window.addEventListener("load", function () {

    /**
     * This function should be called when the AJAX call is complete
     * and the json-encoded array has been extracted from the response.
     * @param {Array} a 
     */
    function showNums(a) {
        const span = document.getElementById("target");

        let sum = 0;
        for (let i = 0; i < a.length; i++) {
            sum += a[i];
        }
        let avg = sum / a.length;
        span.innerHTML = a.length + " ints recieved, average value: " + avg;

        console.log(a); // debug
    }

    const button = document.getElementById("clickme");
    button.addEventListener("click", async function () {


        // get the inputs
        const min = document.getElementById("min").value;
        const max = document.getElementById("max").value;
        const num = document.getElementById("num").value;

        // construct the url with parameters
        const url = "server/randomlist.php?min=" + min + "&max=" + max + "&num=" + num;
        console.log(url); // debug

        // do the fetch
        // do the fetch
        const response = await fetch(url);
        if (response.status == 200) {
            showNums(await response.json());
        } else {
            console.log("SOMETHING WENT WRONG (" + response.status + " " + response.statusText + ")");
        }
    });
});

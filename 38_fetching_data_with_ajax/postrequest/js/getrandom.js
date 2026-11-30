/**
 * A demonstration of the Fetch API for POST, using 2 parameters.
 * 
 * Sam Scott, McMaster University, 2026
 */
window.addEventListener("load", function () {

    /**
     * This function should be called when the AJAX call is complete
     * and the text has been extracted from the response.
     * @param {String} text 
     */
    function success(text) {
        span.innerHTML = span.innerHTML + text + " ";
        console.log(text); //debug
    }

    const button = document.getElementById("clickme");
    button.addEventListener("click", async function () {

        const span = document.getElementById("target");

        // get the inputs
        const min = document.getElementById("min").value;
        const max = document.getElementById("max").value;

        // construct the parameter string
        // we're using the same style as GET params
        const params = "min=" + min + "&max=" + max;
        const config = {
            method: 'POST',
            headers: { "Content-Type": "application/x-www-form-urlencoded" }, // parameter format
            body: params // POST params are sent in the body
        };
        console.log(params); // debug

        // do the fetch
        const response = await fetch("random.php", config);
        if (response.status == 200) {
            const text = await response.text();
            span.innerHTML = text;
        } else {
            span.innerHTML = "SOMETHING WENT WRONG (" + response.status + " " + response.statusText + ")";
        }

    });
});

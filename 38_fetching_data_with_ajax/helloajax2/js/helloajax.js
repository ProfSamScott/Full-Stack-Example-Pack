/**
 * A simple demonstration of the Fetch API with a GET parameter.
 * 
 * Sam Scott, McMaster University, 2026
 */
window.addEventListener("load", function () {

    const button = document.getElementById("clickme");
    button.addEventListener("click", async function () {

        const span = document.getElementById("target");

        // get the name
        const name = document.getElementById("name").value;

        // construct the URL with parameters
        const url = "hello.php?nameparam=" + name;
        console.log(url); // debug

        // do the fetch
        const response = await fetch(url);
        if (response.status == 200) {
            const text = await response.text();
            span.innerHTML = text;
        } else {
            span.innerHTML = "SOMETHING WENT WRONG (" + response.status + " " + response.statusText + ")";
        }

    });
});

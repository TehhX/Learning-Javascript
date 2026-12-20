// Sends an HTTP request to a webpage, displays response
// First argument should be webpage URL eg. http://127.0.0.0:8080

const response = await fetch(process.argv[2],
    {
        method: "GET",
        headers:
        [
            [ "Header-1", "Alpha" ],
            [ "Header-2",  "Beta" ]
        ],
        body: null
    }
)

console.log(await response.text())

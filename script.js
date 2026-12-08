fetch("https://v2.jokeapi.dev/joke/Programming?type=twopart&safe-mode")
.then((response) => {
    if (!response.ok) {
        throw new Error("Something went wrong");
    }

    return response.json();
})
.then((data) => {
    console.log(data.setup);
    console.log(data.delivery);
})
.catch((error) => {
    console.log("Error:", error);
});
document.addEventListener("DOMContentLoaded", () => {

    let btn = document.getElementById("btn");
    let paraDiv = document.getElementById("para");

    const fetchQuote = async () => {

        paraDiv.innerHTML = "<p>Fetching...💥</p>";

        let res = await fetch(
            "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=AIzaSyAC4sK8-g_8AuwrBe2zJrNHjmoztnnwcvM",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    contents: [{
                        parts: [{
                            text: "Generate one short motivational quote only."
                        }]
                    }]
                })
            }
        );

        let data = await res.json();

        console.log(data);

        let quote =
            data.candidates[0]?.content?.parts[0]?.text;

        paraDiv.innerText = quote;
    };

    btn.addEventListener("click", fetchQuote);

});
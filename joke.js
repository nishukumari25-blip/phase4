let input = document.getElementById("int");
let btn = document.getElementById("btn");
let resultDiv = document.getElementById("result");

btn.addEventListener("click", generateJokes);
async function generateJokes() {
    resultDiv.innerHTML = "<p>Generating...</p>";
    let response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=AIzaSyBk01xmEiDqQ0ytVpdtqEzJOm4deIIfCHY", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            contents: [{
                parts: [{
                    text: `Generate jokes according to ${input.value},
                    don't give in asterisk,
                    when input field is empty then show error,
                    don't show error when input value is there`
                }]
            }]
        })
    })
    let data = await response.json();
    let output = data.candidates[0]?.content?.parts[0]?.text;
    resultDiv.innerHTML = `<pre>${output}</pre>`;
  }
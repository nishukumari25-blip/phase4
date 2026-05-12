 let input = document.getElementById("int");
let btn = document.getElementById("btn");
let outputDiv = document.getElementById("output");

btn.addEventListener("click", generateQuiz);
async function generateQuiz() {
    outputDiv.innerHTML = "<p>Generating...</p>";
    let res = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=AIzaSyB9a4LO53EpyUvGyZwoh5VoJ1dXEE_i1fo", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            contents: [{
                parts: [{
                    text: `Generate quiz with options and give correct answer also according to ${input.value},
                    don't give in asterisk`
                }]
            }]
        })
    })
    let data = await res.json();
    let result = data.candidates[0]?.content?.parts[0]?.text;
    outputDiv.innerHTML = `<pre>${result}</pre>`
}




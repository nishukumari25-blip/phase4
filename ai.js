let result = document.getElementById("result");

async function callGemini(prompt){

    result.innerHTML = "Typing...";

    const API_KEY="AIzaSyCufDhtNYwOXGlYzm1rS9Wjayzk7LPdpkg"
    let response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
        {
            method: "POST",

            headers:{
                "Content-Type":"application/json"
            },

            body: JSON.stringify({
                contents:[
                    {
                        parts:[
                            {
                                text: prompt
                            }
                        ]
                    }
                ]
            })
        }
    );
    let data = await response.json();

    let output =
    data.candidates[0]?.content?.parts[0]?.text;

    result.innerText = output;
}

function generateContent(){

    let input =
    document.getElementById("contentInput").value;

    callGemini(`Write detailed content about ${input} in simple language`);
}

function summarizeText(){

    let input =
    document.getElementById("summaryInput").value;

    callGemini(`Summarize this in short and easy points: ${input}`);
}

function generateIdeas(){

    let input =
    document.getElementById("ideaInput").value;

    callGemini(`Give me 5 creative ideas about ${input}`);
}

function findDefinition(){

    let input =
    document.getElementById("defineInput").value;

    callGemini(`Explain ${input} in simple words`);
}
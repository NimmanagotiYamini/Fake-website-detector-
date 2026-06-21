function checkWebsite() {

    let url =
        document.getElementById("urlInput").value;

    let score = 0;

    if (!url.startsWith("https://")) {
        score++;
    }

    let suspiciousWords = [
        "login",
        "verify",
        "update",
        "secure",
        "account",
        "bank"
    ];

    for(let word of suspiciousWords){
        if(url.toLowerCase().includes(word)){
            score++;
        }
    }

    let result =
        document.getElementById("result");

    if(score === 0){
        result.innerHTML =
        "✅ Safe Website";
    }
    else if(score <= 2){
        result.innerHTML =
        "⚠️ Suspicious Website";
    }
    else{
        result.innerHTML =
        "❌ Potential Fake Website";
    }
}
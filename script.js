function updateLen(){
    const len = document.getElementById("len").value;

    document.getElementById("showLen").innerHTML = len;
}

function passwordGenerate(){
    const len = document.getElementById("len").value;
    const alpha = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdrfghijklmnopqrstuvwxyz1234567890@$";
    let pw = "";

    if(len <= 0){
        alert("Enter valid length between 1 to 20");
        return;
    }

    for(let i=0; i<len; i++){
        const idx = Math.floor(Math.random() * alpha.length);
        pw += alpha[idx];
    }
    

    document.getElementById("password").value = pw;
}
function generateID(type) {
    let prefix = type == "silver" ? "sil" :
    type == "gold" ? "gol" :
    type == "platinum" ? "pla" :
    let random = Math.floor(1000 + Math.random() * 90000);
    return prefix + random;
}

document.getElementById("reqForm")?.addEventListener("submit", function(e) {
    e.preventDefault();
    
    let member = {
        name: name.value,
        age: age.value,
        weight: wight.value,
        gender: gender.value,
        membership: membership.value,
        id: generateID(membership.value)
    };

    let members = JSON.parse(localStorage.getItem("members")) || [];
    members.push(member);
    localStorage.setItem("members", JSON.stringify(members));

    document.getElementById("result").innerHTML = "Registration Successful !"<br>Your Member ID: <b>" + member.id + "</b>

});
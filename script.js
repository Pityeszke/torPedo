function tábla(){
    const táblák = document.getElementById("táblák");
    //táblák generálása
    for (let j = 0; j < 2; j++) {
        const tábla = document.createElement("table");
        //sorok generálása
        for (let i = 0; i < 5; i++) {
            var sor = document.createElement("tr");
            //cellák generálása
            for (let k = 0; k < 5; k++) {
                var cella = document.createElement("td");
                cella.onclick = mukszik;
                sor.appendChild(cella);
            }
            tábla.appendChild(sor);
    }
        táblák.appendChild(tábla);
        }

}
function mukszik(){
    alert("mukszik");
}
tábla();
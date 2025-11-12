function tábla(){
    const táblák = document.getElementById("táblák");
    //táblák generálása
    for (let j = 0; j < 2; j++) {
        const tábla = document.createElement("table");
        //sorok generálása
        for (let i = 0; i < 5; i++) {
            if (j == 0){
                tábla.id = "játékos_tábla";
            }
            else{
                tábla.id = "ellenfél_tábla";
            }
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
function bomba_gen(){
    for (let i = 0; i< 3; i++){
        var sor = Math.floor(Math.random() * 5);
        var oszlop = Math.floor(Math.random() * 5);
        var bomba_cella = játékos_tábla.rows[sor].cells[oszlop]
        bomba_cella.classList.add("bomba");
        bomba_cella.innerText = "💣";
    }
}
function mukszik(){
    if (this.classList.contains("bomba")){
        alert("Bumm!");
    }
}
tábla();
bomba_gen();
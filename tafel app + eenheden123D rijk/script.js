function toonTafel()
{
    if (oefeningActief) {
        return;
    }

    let tafelvan = document.getElementById("inputTafel").value;
    //let teller = 1;
    let output = "";
    let uitkomst = 0;
    for (let teller = 1; teller < 11; teller++){
        uitkomst = teller * tafelvan;
        output += teller + " x " + tafelvan + " = " + uitkomst + "<br>";
    }
    // while (teller < 21){
    //     uitkomst = teller * tafelvan;
    //     output += teller + " x " + tafelvan + " = " + uitkomst + "<br>";
    //     teller++;
    // }
    document.getElementById("outputTafel").innerHTML = output;
    //alert("Hij doet het! " + tafelvan)
}

let oefenTafel;
let oefenFactor;
let aantalGoed = 0;
let aantalVragen = 0;
let oefeningActief = false;

function toonHomeScherm()
{
    document.getElementById("homeScherm").classList.remove("d-none");
    document.getElementById("keuzeScherm").classList.add("d-none");
    document.getElementById("tafelScherm").classList.add("d-none");
    document.getElementById("eenhedenScherm").classList.add("d-none");
    document.getElementById("schermSchakelaar").classList.add("d-none");
    document.getElementById("homeSchermKnop").className = "btn btn-outline-primary";
    document.getElementById("tafelSchermKnop").className = "btn btn-outline-primary";
    document.getElementById("eenhedenSchermKnop").className = "btn btn-outline-primary";
    document.getElementById("homeSchermKnop").setAttribute("aria-pressed", "false");
    document.getElementById("tafelSchermKnop").setAttribute("aria-pressed", "false");
    document.getElementById("eenhedenSchermKnop").setAttribute("aria-pressed", "false");
}

function toonKeuzeScherm()
{
    document.getElementById("homeScherm").classList.add("d-none");
    document.getElementById("keuzeScherm").classList.remove("d-none");
    document.getElementById("tafelScherm").classList.add("d-none");
    document.getElementById("eenhedenScherm").classList.add("d-none");
    document.getElementById("schermSchakelaar").classList.add("d-none");
}

function toonTafelScherm()
{
    document.getElementById("homeScherm").classList.add("d-none");
    document.getElementById("keuzeScherm").classList.add("d-none");
    document.getElementById("tafelScherm").classList.remove("d-none");
    document.getElementById("eenhedenScherm").classList.add("d-none");
    document.getElementById("schermSchakelaar").classList.remove("d-none");
    document.getElementById("homeSchermKnop").className = "btn btn-outline-primary";
    document.getElementById("tafelSchermKnop").className = "btn btn-primary";
    document.getElementById("eenhedenSchermKnop").className = "btn btn-outline-primary";
    document.getElementById("homeSchermKnop").setAttribute("aria-pressed", "false");
    document.getElementById("tafelSchermKnop").setAttribute("aria-pressed", "true");
    document.getElementById("eenhedenSchermKnop").setAttribute("aria-pressed", "false");
}

function toonEenhedenScherm()
{
    document.getElementById("homeScherm").classList.add("d-none");
    document.getElementById("keuzeScherm").classList.add("d-none");
    document.getElementById("tafelScherm").classList.add("d-none");
    document.getElementById("eenhedenScherm").classList.remove("d-none");
    document.getElementById("schermSchakelaar").classList.remove("d-none");
    document.getElementById("homeSchermKnop").className = "btn btn-outline-primary";
    document.getElementById("tafelSchermKnop").className = "btn btn-outline-primary";
    document.getElementById("eenhedenSchermKnop").className = "btn btn-primary";
    document.getElementById("homeSchermKnop").setAttribute("aria-pressed", "false");
    document.getElementById("tafelSchermKnop").setAttribute("aria-pressed", "false");
    document.getElementById("eenhedenSchermKnop").setAttribute("aria-pressed", "true");
    nieuweEenhedenSom();
}

const eenheden = ["mm", "cm", "dm", "m", "dam", "hm", "km"];
let eenhedenAntwoord;
let eenhedenDoel;

function nieuweEenhedenSom()
{
    const dimensie = Number(document.getElementById("eenhedenSoort").value);
    const eenhedenMacht = dimensie === 2 ? "²" : dimensie === 3 ? "³" : "";
    const index = Math.floor(Math.random() * (eenheden.length - 1));
    const naarGroter = Math.random() < 0.5;
    const vanIndex = naarGroter ? index : index + 1;
    const naarIndex = naarGroter ? index + 1 : index;
    const aantal = Math.floor(Math.random() * 9) + 1;

    eenhedenDoel = eenheden[naarIndex] + eenhedenMacht;
    eenhedenAntwoord = aantal * Math.pow(10, (vanIndex - naarIndex) * dimensie);
    document.getElementById("eenhedenSom").value =
        `${aantal} ${eenheden[vanIndex]}${eenhedenMacht} naar ${eenhedenDoel}`;
    document.getElementById("eenhedenAntwoord").value = "";
    document.getElementById("eenhedenFeedback").textContent = "";
}

function controleerEenhedenAntwoord(event)
{
    event.preventDefault();
    const antwoord = Number(document.getElementById("eenhedenAntwoord").value);
    const feedback = document.getElementById("eenhedenFeedback");

    if (Math.abs(antwoord - eenhedenAntwoord) < 0.000001) {
        feedback.textContent = "Goed gedaan!";
    } else {
        feedback.textContent = `Helaas, het goede antwoord is ${eenhedenAntwoord} ${eenhedenDoel}.`;
    }
}

function startOefenen()
{
    const invoer = document.getElementById("inputTafel").value;
    oefenTafel = Number(invoer);

    if (invoer === "" || !Number.isFinite(oefenTafel)) {
        document.getElementById("oefenForm").classList.add("d-none");
        document.getElementById("volgendeVraagKnop").classList.add("d-none");
        document.getElementById("oefenVraag").textContent = "Vul eerst een tafel in.";
        return;
    }

    aantalGoed = 0;
    aantalVragen = 0;
    oefeningActief = true;
    document.getElementById("outputTafel").classList.add("d-none");
    document.getElementById("oefenStartKnop").classList.add("d-none");
    document.getElementById("oefenStopKnop").classList.remove("d-none");
    document.getElementById("oefenForm").classList.remove("d-none");
    volgendeVraag();
}

function stopOefenen()
{
    oefeningActief = false;
    document.getElementById("outputTafel").classList.remove("d-none");
    document.getElementById("oefenStartKnop").classList.remove("d-none");
    document.getElementById("oefenStopKnop").classList.add("d-none");
    document.getElementById("oefenForm").classList.add("d-none");
    document.getElementById("volgendeVraagKnop").classList.add("d-none");
    document.getElementById("oefenVraag").textContent = "";
    document.getElementById("oefenFeedback").textContent = "";
}

function volgendeVraag()
{
    oefenFactor = Math.floor(Math.random() * 10) + 1;
    document.getElementById("oefenVraag").textContent =
        `${oefenFactor} x ${oefenTafel} = ? (Goed: ${aantalGoed} van ${aantalVragen})`;
    document.getElementById("oefenAntwoord").value = "";
    document.getElementById("oefenAntwoord").disabled = false;
    document.getElementById("controleerKnop").disabled = false;
    document.getElementById("volgendeVraagKnop").classList.add("d-none");
    document.getElementById("oefenFeedback").textContent = "";
    document.getElementById("oefenAntwoord").focus();
}

function controleerAntwoord(event)
{
    event.preventDefault();
    const antwoord = Number(document.getElementById("oefenAntwoord").value);
    const goed = oefenFactor * oefenTafel;
    aantalVragen++;

    if (antwoord === goed) {
        aantalGoed++;
        document.getElementById("oefenFeedback").textContent = "Goed gedaan!";
    } else {
        document.getElementById("oefenFeedback").textContent = `Helaas, het goede antwoord is ${goed}.`;
    }

    document.getElementById("oefenVraag").textContent =
        `${oefenFactor} x ${oefenTafel} = ? (Goed: ${aantalGoed} van ${aantalVragen})`;
    document.getElementById("oefenAntwoord").disabled = true;
    document.getElementById("controleerKnop").disabled = true;
    document.getElementById("volgendeVraagKnop").classList.remove("d-none");
    document.getElementById("volgendeVraagKnop").focus();
}
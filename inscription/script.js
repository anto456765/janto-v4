// Activer le bon paramètre
if (document.body.id === "page-principale-index") {
    const vers_inscription = document.getElementById("inscription-btn");
    const vers_connexion = document.getElementById("connexion-btn");
    vers_inscription.addEventListener("click", (e) => {
        sessionStorage.setItem("action", "inscription");
        window.location.href = "inscription/inscription.html";
    });

    vers_connexion.addEventListener("click", () => {
        sessionStorage.setItem("action", "connexion");
        window.location.href = "inscription/inscription.html";
    });
}


// Afficher le bon affichage en fonction du paramètre
if (document.body.id === "page-inscription") {
    // Récupérer taille div pour height parent
    const div_c = document.getElementById("form-c");
  
    const rect = div_c.getBoundingClientRect();
    const largeur = rect.width;
    const hauteur = rect.height;

    console.log("Largeur:", largeur, "px");
    console.log("Hauteur:", hauteur, "px");
    div_c.style.setProperty("--div-width", `${hauteur}px`);



    const para_inscription = document.getElementById("btn-i");
    const para_connexion = document.getElementById("btn-c");
    const form_i_div = document.getElementById("form-i-div");
    const form_c_div = document.getElementById("form-c-div");
    const div_form = document.getElementById("div-form");

    const action = sessionStorage.getItem("action");

    if (action == "inscription") {
        para_inscription.classList.add("active");
        form_i_div.classList.add("active");
    } else if (action == "connexion") {
        para_connexion.classList.add("active");
        form_c_div.classList.add("active");
    } else {
        para_inscription.classList.add("active");
        form_i_div.classList.add("active");
    }

    para_inscription.addEventListener("click", () => {
        if (!para_inscription.classList.contains("active")) {
            if (para_connexion.classList.contains("active")) {
                para_connexion.classList.remove("active");
            }
            if (form_c_div.classList.contains("active")) {
                form_c_div.classList.remove("active");
            }
            if (!div_form.classList.contains("i")) {
                div_form.classList.add("i");
            }
            
            para_inscription.classList.add("active");
            form_i_div.classList.add("active");
        }
    });

    para_connexion.addEventListener("click", () => {
        if (!para_connexion.classList.contains("active")) {
            if (para_inscription.classList.contains("active")) {
                para_inscription.classList.remove("active");
            }
            if (form_i_div.classList.contains("active")) {
                form_i_div.classList.remove("active");
            }
            if (div_form.classList.contains("i")) {
                div_form.classList.remove("i");
            }
            para_connexion.classList.add("active");
            form_c_div.classList.add("active");
        }
    });

}
function showProfile(profile) {

    let message = "";

    if (profile === "Ritesh") {
        message = "Ritesh enjoys building responsive websites.";
    }

    else if (profile === "Riya") {
        message = "Riya loves creating beautiful designs.";
    }

    else if (profile === "Akhilesh") {
        message = "Akhilesh enjoys learning new programming languages.";
    }

    document.getElementById(profile).innerHTML = message;

}
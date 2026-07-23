const uploadButton = document.getElementById("uploadBtn");

uploadButton.addEventListener("click", async function () {

    const fileInput = document.getElementById("fileInput");

    const file = fileInput.files[0];

    if (!file) {
        alert("Please select a file.");
        return;
    }

    const reader = new FileReader();

    reader.onload = async function () {

        const base64 = reader.result.split(",")[1];

        const formData = new URLSearchParams();

        formData.append("fileName", file.name);
        formData.append("mimeType", file.type);
        formData.append("data", base64);

        const response = await fetch(
            "https://script.google.com/macros/s/AKfycbz_GiVDZ9vqsKOwm3VpeTGNr6EF7-td1jdG0t0135Upqx3oafUwyGdsJBXJRVCXGHRI/exec",
            {
                method: "POST",
                body: formData
            }
        );

        const result = await response.json();

        console.log(result);

        if (result.success) {

            alert("Upload Successful!");

        } else {

            alert(result.error);

        }

    };

    reader.readAsDataURL(file);

});
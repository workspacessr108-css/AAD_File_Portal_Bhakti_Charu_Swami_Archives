const chooseBtn = document.getElementById("chooseBtn");
const fileInput = document.getElementById("fileInput");
const selectedFile = document.getElementById("selectedFile");
const uploadButton = document.getElementById("uploadBtn");
const dropZone = document.getElementById("dropZone");

// Open File Explorer
chooseBtn.addEventListener("click", function () {
    fileInput.click();
});

// Display selected file name
fileInput.addEventListener("change", function () {

    if (fileInput.files.length > 0) {
        selectedFile.textContent = fileInput.files[0].name;
    }

});

// Highlight drop zone while dragging
dropZone.addEventListener("dragover", function (event) {

    event.preventDefault();
    dropZone.classList.add("dragover");

});

// Remove highlight when leaving the drop zone
dropZone.addEventListener("dragleave", function () {

    dropZone.classList.remove("dragover");

});

// Handle dropped file
dropZone.addEventListener("drop", function (event) {

    event.preventDefault();

    dropZone.classList.remove("dragover");

    fileInput.files = event.dataTransfer.files;

    if (fileInput.files.length > 0) {
        selectedFile.textContent = fileInput.files[0].name;
    }

});

// Upload file
uploadButton.addEventListener("click", async function () {

    const file = fileInput.files[0];

    if (!file) {
        alert("Please select a file.");
        return;
    }

    const reader = new FileReader();

    reader.onload = async function () {

        try {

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

        }
        catch (error) {

            console.error(error);
            alert("Upload Failed.");

        }

    };

    reader.readAsDataURL(file);

});

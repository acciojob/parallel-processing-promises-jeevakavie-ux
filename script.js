//your JS code here. If required.
const output = document.getElementById("output");
const error = document.getElementById("error");
const loading = document.getElementById("loading");

const imageUrls = [
    "https://picsum.photos/200/200?random=1",
    "https://picsum.photos/200/200?random=2",
    "https://picsum.photos/200/200?random=3"
];

function downloadImage(url) {
    return new Promise((resolve, reject) => {
        const img = new Image();

        img.onload = function () {
            resolve(img);
        };

        img.onerror = function () {
            reject(new Error("Failed to download image"));
        };

        img.src = url;
    });
}



loading.style.display = "block";
loading.innerHTML = "Loading...";

output.innerHTML = "";
error.innerHTML = "";


Promise.all(imageUrls.map(downloadImage))
    .then((images) => {

        
        loading.style.display = "none";

        images.forEach((img) => {
            output.appendChild(img);
        });
    })
    .catch((err) => {

        loading.style.display = "none";
        error.innerHTML = err.message;
    });
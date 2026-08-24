//your JS code here. If required.
const imageUrls = [
   "https://picsum.photos/200/200?random=1",
   "https://picsum.photos/200/200?random=2",
   "https://picsum.photos/200/200?random=3",
];

const output = document.getElementById("output");
const error = document.getElementById("error");
const loading = document.getElementById("loading");

function downloadImage(url) {
	return new promise((resolve, reject) => {
		const img = new Image();

		img.onload = function () {
			resolve(img);
		};

		img.onerror = function () {
			reject(new Error("Failed to download image: " + url));
		};

		img.src = url;
	});
}

function downloadImage() {
	loading.innerHTML = "Loading...";
	error.innerHTML = "";
	output.innerHTML = "";

	promise.all(imageUrls.map(downloadImage))
	     .then((images) => {
			 loading.innerHTML = "";

			 images.forEach((img) => {
				 output.appendChild(img);
			 });
		 })
	     .catch((err) => {
			 loading.innerHTML = "";
			 error.innerHTML = err.message;
		 });
}

downloadImages();
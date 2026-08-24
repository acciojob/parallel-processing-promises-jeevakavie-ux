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

		img.onload = () => resolve(img); {
			
		img.onerror = () => {
			reject(new Error("Failed to download image")); 
		};

		img.src = url;
	});
}

function downloadImages() {

	loading.style.display = "block";
	loading.innerHTML = "Loading...";
	
	 output.innerHTML = "";
	 error.innerHTML = "";
	

	promise.all(imageUrls.map(downloadImage))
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
}

downloadImages();
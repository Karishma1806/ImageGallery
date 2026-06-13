let images = [
    "img1.jpg",
    "img2.jpg",
    "img3.jpg"
];

let current = 0;

function openLightbox(index){
    current = index;
    document.getElementById("lightbox").style.display="flex";
    document.getElementById("lightbox-img").src=images[current];
}

function closeLightbox(){
    document.getElementById("lightbox").style.display="none";
}

function nextImage(){
    current=(current+1)%images.length;
    document.getElementById("lightbox-img").src=images[current];
}

function prevImage(){
    current=(current-1+images.length)%images.length;
    document.getElementById("lightbox-img").src=images[current];
}
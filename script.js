
 fotos = [
    "./bilder/bild14.jpeg",
    "./bilder/bild15.jpeg",
    "./bilder/bild16.jpeg",
    "./bilder/bild17.jpeg",
    "./bilder/bild18.jpeg",
    "./bilder/bild19.jpeg",
    "./bilder/bild1.jpeg",
    "./bilder/bild2.jpeg",
    "./bilder/bild4.jpeg",
    "./bilder/bild5.jpeg",
    "./bilder/bild6.jpeg",
    "./bilder/bild7.jpeg",
    "./bilder/bild8.jpeg",
    "./bilder/bild9.jpeg",
    "./bilder/bild10.jpeg",
    "./bilder/bild11.jpeg",
    "./bilder/bild12.jpeg",
    "./bilder/bild13.jpeg",
    "./bilder/bild3.jpeg"
]

 fotoCollection = document.getElementById("fotoCollection");
 

 function renderImages(){
    for (let i = 0 ; i < fotos.length; i++){
        document.getElementById("fotoCollection").innerHTML += `<img  src="${fotos[i]}" onClick="openPopUp(${i})">`;   // Foto in div eingefügt
    }
 }

 renderImages()

let currentIndex = 0;
 function openPopUp(i){
    currentIndex = i;
    document.getElementById("dispayImg").src = fotos[i];            // 
     document.getElementById("popUp").style.display = "flex";      // popUp sichtbar gemacht
    

 }

 function closePopUp(){
    document.getElementById("popUp").style.display = "none";
 }

 function nextImg(){
    currentIndex = currentIndex + 1;

    if(currentIndex == fotos.length){
        currentIndex = 0;
    }

    document.getElementById("dispayImg").src = fotos[currentIndex];

 }

 function previousImg(){
    currentIndex = currentIndex - 1;

    if(currentIndex == fotos.length){
        currentIndex = 0;
    }

    if(currentIndex < 0){
        currentIndex = fotos.length -1;
    }

    document.getElementById("dispayImg").src = fotos[currentIndex];

 }
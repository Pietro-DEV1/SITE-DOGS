// fetch('https://dog.ceo/api/breeds/image/random')
// .then((response) => response.json())
// .then((data) => console.log (data))
// .catch((error) => console.error("erro ao buscar os dados", error));

// async/await

async function CarregarUsuarios() {
    try {
        let response = await fetch('https://dog.ceo/api/breeds/image/random')
        let data = await response.json()
        let img = document.querySelector("Img")
        img.src = data.message
    }
    catch (error) {
        console.error("erro ao buscar os dados:", error);
    }
}
setInterval(CarregarUsuarios, 2000);

let botão = document.getElementById('botao').addEventListener



function startConfes(){
document.getElementById('cover').classList.add('hidden');
document.getElementById('content').classList.remove('hidden');


const music = document.getElementById('music');
music.volume = 0;
music.play();


let vol = 0;
const fade = setInterval(() => {
if(vol < 0.7){ vol += 0.05; music.volume = vol; }
else clearInterval(fade);
}, 200);
}


function answer(res){
const phone = '6281234567890'; // GANTI dengan nomor WA kamu (pakai kode negara)
const message = `Aku jawab ${res} ❤️`;
const url = `https://wa.me/${+6285706817497}?text=${encodeURIComponent(message)}`;
window.open(url, '_blank');
}
// toggle class active

const navbarNav = document.querySelector
('.navbar-nav');

// ketika menu di klik
document.querySelector('#menu').onclick = () => {
  navbarNav.classList.toggle('active');
};



// klik diluar side bar untuk menghilangkan menu

const menu_bar = document.querySelector('#menu');

document.addEventListener('click', function(e){
  if(!menu_bar.contains(e.target) && !navbarNav.contains(e.target)){
    navbarNav.classList.remove('active');
  }
})


// Mengambil elemen-elemen yang diperlukan
var searchIcon = document.getElementById("search");
var searchInputContainer = document.getElementById("input");

// Menambahkan event listener untuk klik pada ikon search
searchIcon.addEventListener("click", function(event) {
  event.stopPropagation(); // Menghentikan penyebaran event ke parent elements

  // Memeriksa apakah kotak pencarian sedang ditampilkan atau tidak
  if (searchInputContainer.classList.contains("show")) {
    // Jika ditampilkan, sembunyikan kotak pencarian
    searchInputContainer.classList.remove("show");
  } else {
    // Jika tidak ditampilkan, tampilkan kotak pencarian
    searchInputContainer.classList.add("show");
  }
});

// Menambahkan event listener untuk menutup kotak pencarian saat user mengklik di luar kotak tersebut
document.addEventListener("click", function(event) {
  if (!searchInputContainer.contains(event.target) && !searchIcon.contains(event.target)) {
    // Jika user mengklik di luar kotak pencarian dan di luar ikon search, sembunyikan kotak pencarian
    searchInputContainer.classList.remove("show");
  }
});

// Menambahkan event listener untuk menutup kotak pencarian saat user mengklik di luar kotak tersebut
document.addEventListener("click", function(event) {
  if (!searchInputContainer.contains(event.target) && event.target !== searchIcon) {
    // Jika user mengklik di luar kotak pencarian dan bukan pada ikon search, sembunyikan kotak pencarian
    searchInputContainer.classList.remove("show");
  }
});
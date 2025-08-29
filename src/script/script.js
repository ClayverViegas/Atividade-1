document.getElementById("openModalBtn").onclick = function() {
    document.getElementById("myModal").style.display = "block";
  };
  
  // Cerrar el modal al hacer clic en la X
  document.querySelector(".close").onclick = function() {
    document.getElementById("myModal").style.display = "none";
  };
  
  // Cerrar el modal al hacer clic fuera de él
  window.onclick = function(event) {
    const modal = document.getElementById("myModal");
    if (event.target === modal) {
      modal.style.display = "none";
    }
  };
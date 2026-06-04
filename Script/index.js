const form = document.getElementById("guestForm");
const messageList = document.getElementById("messageList");

form.addEventListener("submit", function(event){

    event.preventDefault();

    const nama = document.getElementById("nama").value;
    const pesan = document.getElementById("pesan").value;

    const card = document.createElement("div");

    // 2 kolom di desktop
    // 1 kolom di mobile
    card.className = "col-12 col-md-6";

    card.innerHTML = `
        <div class="card shadow-sm h-100">
            <div class="card-body">
                <h6 class="text-primary fw-bold">
                    👤 ${nama}
                </h6>

                <p class="mb-0">
                    ${pesan}
                </p>
            </div>
        </div>
    `;

    messageList.appendChild(card);

    form.reset();
});
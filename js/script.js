// Carrousel
document.addEventListener("DOMContentLoaded", function () {
    const items = document.querySelectorAll('.carousel-item');
    let currentIndex = 0;

    function showSlide(index) {
        items.forEach(item => item.classList.remove('active'));
        items[index].classList.add('active');
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % items.length;
        showSlide(currentIndex);
    }

    setInterval(nextSlide, 4000);
    showSlide(currentIndex);

    // === CARTE LEAFLET AVEC LIENS ITINÉRAIRE VERS GOOGLE MAPS ===
    const map = L.map('customMap').setView([9.9465, -9.6966], 7); // Centre sur la Guinée

    // Fond de carte OpenStreetMap
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '© OpenStreetMap'
    }).addTo(map);

    // Données des stations
    const stations = [
        { name: "KAMASAR-CENTRE", lat: 9.5230, lng: -8.7500 },
        { name: "KAMASAR-PORT", lat: 9.5150, lng: -8.7400 },
        { name: "KAYENGUISSA", lat: 9.5300, lng: -8.7800 },
        { name: "KOLABOUI", lat: 9.4800, lng: -8.7000 },
        { name: "FILIMA", lat: 9.5000, lng: -8.7300 },
        { name: "SANGAREDI", lat: 9.5500, lng: -8.7200 },
        { name: "LINSAN", lat: 9.3500, lng: -8.8500 },
        { name: "KOUNSITEL", lat: 9.3000, lng: -8.9000 },
        { name: "PITA-MACI", lat: 9.1500, lng: -9.0000 },
        { name: "KONDIANAKORO", lat: 9.0000, lng: -9.1000 },
        { name: "DJOMABANA", lat: 8.9500, lng: -9.2000 },
        { name: "KINTINIAN", lat: 8.9000, lng: -9.2500 },
        { name: "DIDI", lat: 8.8500, lng: -9.3000 },
        { name: "SITIDIA", lat: 8.8000, lng: -9.3500 },
        { name: "KISSIDOUGOU", lat: 8.7500, lng: -9.4000 },
        { name: "GUECKEDOU/GNOUMOULOU", lat: 8.7000, lng: -9.4500 }
    ];

    // Icône personnalisée orange
    const orangeMarker = L.divIcon({
        html: `<div style="
            width: 14px;
            height: 14px;
            background-color: #F78D00;
            border: 3px solid #005EAE;
            border-radius: 50%;
            transform: translate(-50%, -50%);
        "></div>`,
        className: '',
        iconSize: [14, 14],
        iconAnchor: [7, 7]
    });

    // Ajouter chaque marqueur avec lien vers Google Maps (itinéraire)
    stations.forEach(station => {
        const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(station.name + ', Guinée')}`;

        L.marker([station.lat, station.lng], { icon: orangeMarker })
            .addTo(map)
            .bindPopup(`
                <div style="text-align: center; font-family: 'Open Sans', sans-serif;">
                    <b style="font-size: 1.2em; color: #333;">${station.name}</b><br>
                    <small style="color: #555;">Guinée</small><br><br>
                    <a href="${googleMapsUrl}" target="_blank" style="
                        background-color: #F78D00;
                        color: white;
                        font-weight: 600;
                        text-decoration: none;
                        padding: 8px 16px;
                        border-radius: 30px;
                        font-size: 0.9em;
                        display: inline-block;
                        box-shadow: 0 3px 6px rgba(0,0,0,0.1);
                    ">
                        <i class="bi bi-car-front-fill"></i> Itinéraire
                    </a>
                </div>
            `);
    });

    // === FORMULAIRE DE CONTACT ===
    document.getElementById("contactForm")?.addEventListener("submit", function(e) {
        e.preventDefault();
        alert("Merci ! Votre message a été envoyé. Nous vous répondrons sous 24h.");
        this.reset();
    });

    // === SCROLL EN DOUCEUR ===
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});
// === 📨 EMAILJS - Formulaire de Contact ===
(function () {
    // 🔐 Identifiants EmailJS (à ne pas changer)
    const USER_ID = "R6GOnBiqZ1SyrNpSI";           // Ton User ID (trouvé dans ton dashboard)
    const SERVICE_ID = "service_jckygbo";     // Ton service Gmail
    const TEMPLATE_ID = "template_6r4ujhq";   // Ton template

    // Initialisation d'EmailJS
    emailjs.init(USER_ID);

    // Sélectionne le formulaire
    const form = document.getElementById('contactForm');
    if (!form) {
        console.warn("⚠️ Formulaire #contactForm non trouvé dans la page.");
        return;
    }

    // Écoute la soumission
    form.addEventListener('submit', function (event) {
        event.preventDefault(); // Bloque le rechargement

        const button = this.querySelector('button[type="submit"]');
        const originalText = button.textContent;

        // Désactive le bouton
        button.disabled = true;
        button.textContent = 'Envoi en cours...';

        // Envoie le formulaire via EmailJS
        emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, this)
            .then(() => {
                // ✅ Succès
                alert('✅ Merci ! Votre message a été envoyé avec succès.');
                form.reset(); // Vide le formulaire
            })
            .catch((error) => {
                // ❌ Erreur
                console.error('Erreur EmailJS:', error);
                alert('❌ Échec de l\'envoi. Veuillez réessayer.\nDétails : ' + error.message);
            })
            .finally(() => {
                // Réactive le bouton
                button.disabled = false;
                button.textContent = originalText;
            });
    });
})();
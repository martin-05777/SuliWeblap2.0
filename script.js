const countries = [
    // EURÓPA (44 ország)
    { name: "Albánia", cont: "Európa", cap: "Tirana", pop: "2,8M", cur: "Lek (ALL)", lang: "albán" },
    { name: "Andorra", cont: "Európa", cap: "Andorra la Vella", pop: "77e", cur: "Euró (EUR)", lang: "katalán" },
    { name: "Ausztria", cont: "Európa", cap: "Bécs", pop: "9M", cur: "Euró (EUR)", lang: "német" },
    { name: "Belgium", cont: "Európa", cap: "Brüsszel", pop: "11,5M", cur: "Euró (EUR)", lang: "holland, francia" },
    { name: "Bosznia-Hercegovina", cont: "Európa", cap: "Szarajevó", pop: "3,3M", cur: "Márka (BAM)", lang: "bosnyák, szerb" },
    { name: "Bulgária", cont: "Európa", cap: "Szófia", pop: "6,9M", cur: "Leva (BGN)", lang: "bolgár" },
    { name: "Ciprus", cont: "Európa", cap: "Nicosia", pop: "1,2M", cur: "Euró (EUR)", lang: "görög, török" },
    { name: "Csehország", cont: "Európa", cap: "Prága", pop: "10,7M", cur: "Korona (CZK)", lang: "cseh" },
    { name: "Dánia", cont: "Európa", cap: "Koppenhága", pop: "5,8M", cur: "Korona (DKK)", lang: "dán" },
    { name: "Egyesült Királyság", cont: "Európa", cap: "London", pop: "67M", cur: "Font (GBP)", lang: "angol" },
    { name: "Észtország", cont: "Európa", cap: "Tallinn", pop: "1,3M", cur: "Euró (EUR)", lang: "észt" },
    { name: "Finnország", cont: "Európa", cap: "Helsinki", pop: "5,5M", cur: "Euró (EUR)", lang: "finn, svéd" },
    { name: "Franciaország", cont: "Európa", cap: "Párizs", pop: "67M", cur: "Euró (EUR)", lang: "francia" },
    { name: "Görögország", cont: "Európa", cap: "Athén", pop: "10,4M", cur: "Euró (EUR)", lang: "görög" },
    { name: "Hollandia", cont: "Európa", cap: "Amszterdam", pop: "17,4M", cur: "Euró (EUR)", lang: "holland" },
    { name: "Horvátország", cont: "Európa", cap: "Zágráb", pop: "4M", cur: "Euró (EUR)", lang: "horvát" },
    { name: "Írország", cont: "Európa", cap: "Dublin", pop: "4,9M", cur: "Euró (EUR)", lang: "ír, angol" },
    { name: "Izland", cont: "Európa", cap: "Reykjavík", pop: "366e", cur: "Korona (ISK)", lang: "izlandi" },
    { name: "Lengyelország", cont: "Európa", cap: "Varsó", pop: "38M", cur: "Zloty (PLN)", lang: "lengyel" },
    { name: "Lettország", cont: "Európa", cap: "Riga", pop: "1,9M", cur: "Euró (EUR)", lang: "lett" },
    { name: "Litvánia", cont: "Európa", cap: "Vilnius", pop: "2,7M", cur: "Euró (EUR)", lang: "litván" },
    { name: "Luxemburg", cont: "Európa", cap: "Luxembourg", pop: "630e", cur: "Euró (EUR)", lang: "luxemburgi" },
    { name: "Magyarország", cont: "Európa", cap: "Budapest", pop: "9,7M", cur: "Forint (HUF)", lang: "magyar" },
    { name: "Málta", cont: "Európa", cap: "Valletta", pop: "514e", cur: "Euró (EUR)", lang: "máltai, angol" },
    { name: "Moldova", cont: "Európa", cap: "Chisinau", pop: "2,6M", cur: "Leu (MDL)", lang: "román" },
    { name: "Monaco", cont: "Európa", cap: "Monaco", pop: "39e", cur: "Euró (EUR)", lang: "francia" },
    { name: "Montenegró", cont: "Európa", cap: "Podgorica", pop: "622e", cur: "Euró (EUR)", lang: "montenegrói" },
    { name: "Németország", cont: "Európa", cap: "Berlin", pop: "83M", cur: "Euró (EUR)", lang: "német" },
    { name: "Norvégia", cont: "Európa", cap: "Oslo", pop: "5,3M", cur: "Korona (NOK)", lang: "norvég" },
    { name: "Olaszország", cont: "Európa", cap: "Róma", pop: "60M", cur: "Euró (EUR)", lang: "olasz" },
    { name: "Oroszország", cont: "Európa/Ázsia", cap: "Moszkva", pop: "144M", cur: "Rubel (RUB)", lang: "orosz" },
    { name: "Portugália", cont: "Európa", cap: "Lisszabon", pop: "10M", cur: "Euró (EUR)", lang: "portugál" },
    { name: "Románia", cont: "Európa", cap: "Bukarest", pop: "19M", cur: "Lej (RON)", lang: "román" },
    { name: "Spanyolország", cont: "Európa", cap: "Madrid", pop: "47M", cur: "Euró (EUR)", lang: "spanyol" },
    { name: "Svájc", cont: "Európa", cap: "Bern", pop: "8,6M", cur: "Frank (CHF)", lang: "német, francia, olasz" },
    { name: "Svédország", cont: "Európa", cap: "Stockholm", pop: "10M", cur: "Korona (SEK)", lang: "svéd" },
    { name: "Szerbia", cont: "Európa", cap: "Belgrád", pop: "6,9M", cur: "Dénár (RSD)", lang: "szerb" },
    { name: "Szlovákia", cont: "Európa", cap: "Pozsony", pop: "5,4M", cur: "Euró (EUR)", lang: "szlovák" },
    { name: "Szlovénia", cont: "Európa", cap: "Ljubljana", pop: "2M", cur: "Euró (EUR)", lang: "szlovén" },
    { name: "Ukrajna", cont: "Európa", cap: "Kijev", pop: "44M", cur: "Hrivnya (UAH)", lang: "ukrán" },

    // ÁZSIA (Rövidítve, a legfontosabbak)
    { name: "Afganisztán", cont: "Ázsia", cap: "Kabul", pop: "38,9M", cur: "Afghani (AFN)", lang: "pastu" },
    { name: "Dél-Korea", cont: "Ázsia", cap: "Szöul", pop: "51M", cur: "Won (KRW)", lang: "koreai" },
    { name: "Fülöp-szigetek", cont: "Ázsia", cap: "Manila", pop: "109M", cur: "Peso (PHP)", lang: "filippínó" },
    { name: "India", cont: "Ázsia", cap: "Új-Delhi", pop: "1,38B", cur: "Rúpia (INR)", lang: "hindi, angol" },
    { name: "Indonézia", cont: "Ázsia", cap: "Jakarta", pop: "273M", cur: "Rúpia (IDR)", lang: "indonéz" },
    { name: "Irak", cont: "Ázsia", cap: "Bagdad", pop: "40M", cur: "Dénár (IQD)", lang: "arab" },
    { name: "Irán", cont: "Ázsia", cap: "Teherán", pop: "84M", cur: "Riál (IRR)", lang: "perzsa" },
    { name: "Izrael", cont: "Ázsia", cap: "Jeruzsálem", pop: "9,2M", cur: "Sékel (ILS)", lang: "héber" },
    { name: "Japán", cont: "Ázsia", cap: "Tokió", pop: "125M", cur: "Jen (JPY)", lang: "japán" },
    { name: "Kína", cont: "Ázsia", cap: "Peking", pop: "1,4B", cur: "Jüan (CNY)", lang: "mandarin" },
    { name: "Szaúd-Arábia", cont: "Ázsia", cap: "Rijád", pop: "34M", cur: "Riyal (SAR)", lang: "arab" },
    { name: "Thaiföld", cont: "Ázsia", cap: "Bangkok", pop: "69M", cur: "Baht (THB)", lang: "thai" },
    { name: "Törökország", cont: "Európa/Ázsia", cap: "Ankara", pop: "84M", cur: "Líra (TRY)", lang: "török" },
    { name: "Vietnám", cont: "Ázsia", cap: "Hanoi", pop: "97M", cur: "Dong (VND)", lang: "vietnámi" },

    // AMERIKA
    { name: "Argentína", cont: "Dél-Amerika", cap: "Buenos Aires", pop: "45M", cur: "Peso (ARS)", lang: "spanyol" },
    { name: "Brazília", cont: "Dél-Amerika", cap: "Brazíliaváros", pop: "212M", cur: "Real (BRL)", lang: "portugál" },
    { name: "Chile", cont: "Dél-Amerika", cap: "Santiago", pop: "19M", cur: "Peso (CLP)", lang: "spanyol" },
    { name: "Kanada", cont: "Észak-Amerika", cap: "Ottawa", pop: "38M", cur: "Dollár (CAD)", lang: "angol, francia" },
    { name: "Mexikó", cont: "Észak-Amerika", cap: "Mexikóváros", pop: "128M", cur: "Peso (MXN)", lang: "spanyol" },
    { name: "Peru", cont: "Dél-Amerika", cap: "Lima", pop: "33M", cur: "Sol (PEN)", lang: "spanyol" },
    { name: "USA", cont: "Észak-Amerika", cap: "Washington D.C.", pop: "331M", cur: "Dollár (USD)", lang: "angol" },

    // AFRIKA & ÓCEÁNIA
    { name: "Egyiptom", cont: "Afrika", cap: "Kairó", pop: "102M", cur: "Font (EGP)", lang: "arab" },
    { name: "Dél-afrikai Köztársaság", cont: "Afrika", cap: "Pretoria", pop: "59M", cur: "Rand (ZAR)", lang: "zulu, angol" },
    { name: "Marokkó", cont: "Afrika", cap: "Rabat", pop: "36M", cur: "Dirham (MAD)", lang: "arab, berber" },
    { name: "Nigéria", cont: "Afrika", cap: "Abuja", pop: "206M", cur: "Naira (NGN)", lang: "angol" },
    { name: "Ausztrália", cont: "Óceánia", cap: "Canberra", pop: "25M", cur: "Dollár (AUD)", lang: "angol" },
    { name: "Új-Zéland", cont: "Óceánia", cap: "Wellington", pop: "5M", cur: "Dollár (NZD)", lang: "angol, maori" }
];

// --- LOGIKA ---
countries.sort((a, b) => a.name.localeCompare(b.name, 'hu'));

const container = document.getElementById('Places');
const searchInput = document.getElementById('countrySearch');
const clearSearchBtn = document.getElementById('clearSearch');
const historyBox = document.getElementById('searchHistory');
const clearHistoryBtn = document.getElementById('clearAllHistory');

function saveHistory(term) {
    if (!term || term.trim().length < 2) return;
    let history = JSON.parse(localStorage.getItem('atlas_history') || '[]');
    history = [term, ...history.filter(h => h !== term)].slice(0, 5);
    localStorage.setItem('atlas_history', JSON.stringify(history));
    renderHistory();
}

function renderHistory() {
    const history = JSON.parse(localStorage.getItem('atlas_history') || '[]');
    clearHistoryBtn.style.display = history.length > 0 ? 'inline-block' : 'none';
    historyBox.innerHTML = history.map(h => `<span class="history-tag">${h}</span>`).join('');
    document.querySelectorAll('.history-tag').forEach(tag => {
        tag.onclick = () => { searchInput.value = tag.innerText; performSearch(tag.innerText); };
    });
}

function render(list) {
    container.innerHTML = list.map(c => `
        <div class="column">
            <img src="https://picsum.photos/seed/${encodeURIComponent(c.name)}/1000/1500" alt="${c.name}">
            <div class="content">
                <p style="color:#00d4ff; font-size:0.7rem; font-weight:bold; letter-spacing:2px;">${c.cont.toUpperCase()}</p>
                <h2 style="font-size:1.8rem; margin:5px 0;">${c.name}</h2>
                <p style="font-size:0.9rem; opacity:0.8;">Főváros: ${c.cap}</p>
                <a href="details.html?country=${encodeURIComponent(c.name)}" class="btn-more" onclick="saveScroll()">ADATOK</a>
            </div>
        </div>
    `).join('');
    
    const scrollPos = sessionStorage.getItem('atlas_scroll');
    if (scrollPos) { container.scrollLeft = scrollPos; sessionStorage.removeItem('atlas_scroll'); }
}

function performSearch(val) {
    const term = val.toLowerCase().trim();
    clearSearchBtn.classList.toggle('visible', term.length > 0);
    const filtered = countries.filter(c => 
        c.name.toLowerCase().includes(term) || 
        c.cap.toLowerCase().includes(term) || 
        c.cont.toLowerCase().includes(term)
    );
    render(filtered);
}

searchInput.oninput = (e) => performSearch(e.target.value);
searchInput.onkeydown = (e) => { if(e.key === 'Enter') saveHistory(e.target.value); };
clearSearchBtn.onclick = () => { searchInput.value = ''; performSearch(''); searchInput.focus(); };

clearHistoryBtn.onclick = () => {
    if(confirm("Törlöd az előzményeket?")) {
        localStorage.removeItem('atlas_history');
        renderHistory();
    }
};

function saveScroll() { sessionStorage.setItem('atlas_scroll', container.scrollLeft); }

render(countries);
renderHistory();

function render(list) {
    if (list.length === 0) {
        container.innerHTML = `
            <div class="no-results">
                <div class="no-results-content">
                    <span>🔍</span>
                    <h2>Nincs találat a keresésre</h2>
                    <p>Próbálkozz egy másik országgal, fővárossal vagy kontinenssel!</p>
                    <button onclick="resetSearch()" class="btn-more">ÖSSZES ORSZÁG MUTATÁSA</button>
                </div>
            </div>
        `;
        return;
    }

    container.innerHTML = list.map(c => `
        <div class="column">
            <img src="https://picsum.photos/seed/${encodeURIComponent(c.name)}/1000/1500" alt="${c.name}">
            <div class="content">
                <p style="color:#00d4ff; font-size:0.7rem; font-weight:bold; letter-spacing:2px;">${c.cont.toUpperCase()}</p>
                <h2 style="font-size:1.8rem; margin:5px 0;">${c.name}</h2>
                <p style="font-size:0.9rem; opacity:0.8;">Főváros: ${c.cap}</p>
                <a href="details.html?country=${encodeURIComponent(c.name)}" class="btn-more" onclick="saveScroll()">ADATOK</a>
            </div>
        </div>
    `).join('');
    
    // Pozíció visszaállítása csak ha van találat
    const scrollPos = sessionStorage.getItem('atlas_scroll');
    if (scrollPos) { container.scrollLeft = scrollPos; sessionStorage.removeItem('atlas_scroll'); }
}

// Segédfüggvény a keresés törléséhez
function resetSearch() {
    searchInput.value = '';
    performSearch('');
    searchInput.focus();
}
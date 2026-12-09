function getCards() {
    return document.getElementsByClassName('ball-card');
}

function updateCount(visible) {
    const el = document.getElementById('ball-count');
    if (el) el.innerText = visible + (visible === 1 ? ' Dynastyball' : ' Dynastyballs');
}

function applyFilters() {
    const nameInput = document.getElementById('search-name').value.toLowerCase().trim();
    const groupSelect = document.getElementById('search-group').value;
    const cards = getCards();
    let visible = 0;

    for (let i = 0; i < cards.length; i++) {
        const cardName = (cards[i].getAttribute('data-name') || '').toLowerCase();
        const cardGroup = cards[i].getAttribute('data-group');

        const matchesName = cardName.includes(nameInput);
        const matchesGroup = (groupSelect === 'Any') || (cardGroup === groupSelect);

        if (matchesName && matchesGroup) {
            cards[i].style.display = '';
            visible++;
        } else {
            cards[i].style.display = 'none';
        }
    }
    updateCount(visible);
}

function clearFilters() {
    document.getElementById('search-name').value = '';
    document.getElementById('search-group').value = 'Any';
    applyFilters();
}

// Lee el artista de una fila por su etiqueta (Spawn / Card)
function getArtist(card, label) {
    const rows = card.querySelectorAll('.artist-info .artist-row');
    for (const row of rows) {
        const l = row.querySelector('.label');
        if (l && l.innerText.trim().toLowerCase() === label.toLowerCase()) {
            return row.querySelector('.artist').innerText;
        }
    }
    return '-';
}

function openDetail(element) {
    document.getElementById('wiki-main').style.display = 'none';
    document.getElementById('detail-view').style.display = 'block';

    const name = element.getAttribute('data-name');
    const group = element.getAttribute('data-group');
    const cardImg = element.getAttribute('data-card-img');

    // La imagen de spawn se escribe UNA sola vez: en el <img> de la tarjeta.
    // (Si algun dia quieres otra distinta en el detalle, agrega data-spawn-img y tendra prioridad.)
    const spawnImg = element.getAttribute('data-spawn-img') ||
        element.querySelector('.img-box img').getAttribute('src');

    const regime = element.getAttribute('data-regime');
    const hp = element.getAttribute('data-hp');
    const atk = element.getAttribute('data-atk');

    const fullAbility = element.getAttribute('data-ability');
    const splitIndex = fullAbility ? fullAbility.indexOf('!') : -1;
    const abilityTitle = splitIndex !== -1 ? fullAbility.substring(0, splitIndex + 1) : (fullAbility || 'Ability');
    const abilityDesc = splitIndex !== -1 ? fullAbility.substring(splitIndex + 1).trim() : '';

    const detailTitle = document.getElementById('detail-title');
    const detailGroup = document.getElementById('detail-group');

    detailTitle.innerText = name.toUpperCase();
    detailGroup.innerText = group;
    detailTitle.className = 'detail-header color-' + group.toLowerCase();
    detailGroup.className = 'info-value color-' + group.toLowerCase();

    document.getElementById('detail-card-img').src = cardImg;
    document.getElementById('detail-spawn-img').src = spawnImg;
    document.getElementById('detail-spawn-artist').innerText = getArtist(element, 'Spawn');
    document.getElementById('detail-card-artist').innerText = getArtist(element, 'Card');
    document.getElementById('detail-regime').innerText = regime;
    document.getElementById('detail-hp').innerText = hp;
    document.getElementById('detail-atk').innerText = atk;
    document.getElementById('detail-ability-title').innerText = abilityTitle;
    document.getElementById('detail-ability-desc').innerText = abilityDesc;

    window.scrollTo(0, 0);
}

function closeDetail() {
    document.getElementById('detail-view').style.display = 'none';
    document.getElementById('wiki-main').style.display = 'block';
}

// Filtro en vivo + contador inicial
document.addEventListener('DOMContentLoaded', function () {
    document.getElementById('search-name').addEventListener('input', applyFilters);
    document.getElementById('search-group').addEventListener('change', applyFilters);
    applyFilters();
});

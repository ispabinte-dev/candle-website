

let button = document.querySelector('.category-btn');

let sidebar = document.querySelector('.sidebar');

let closeBtn = document.querySelector('.closeBtn');

let overlay = document.querySelector('.overlay');


function openSidebar() {

    sidebar.classList.add('open');

    overlay.classList.add('show');

}

button.addEventListener('click', openSidebar);


function closeSidebar(event) {

    if (event.type == 'click' || event.key == 'Escape') {

        sidebar.classList.remove('open');

        overlay.classList.remove('show');

    }

}

closeBtn.addEventListener('click', closeSidebar);

overlay.addEventListener('click', closeSidebar);

window.addEventListener('keyup', closeSidebar);



//popup

let popup = document.querySelector('.welcome-popup');

let yesBtn = document.querySelector('.yes-btn');

let noBtn = document.querySelector('.no-btn');


function closePopup() {

    popup.style.display = 'none';

}


yesBtn.addEventListener('click', function() {

    closePopup();

    alert('Thank you for your interest!');

});


noBtn.addEventListener('click', closePopup);


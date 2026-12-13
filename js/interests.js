var cards = document.querySelectorAll('.card');

for (var i = 0; i < cards.length; i++) {
    // mouseover / mouseout: 마우스를 올린 카드 강조
    cards[i].addEventListener('mouseover', function () {
        this.classList.add('on');
    });
    cards[i].addEventListener('mouseout', function () {
        this.classList.remove('on');
    });

    // click: 좋아요 숫자 올리기
    var button = cards[i].querySelector('button');
    button.count = 0;
    button.addEventListener('click', function () {
        this.count = this.count + 1;
        this.textContent = '좋아요 ' + this.count;
    });
}

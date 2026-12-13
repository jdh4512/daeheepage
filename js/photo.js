var photo = document.getElementById('mainPhoto');
var caption = document.getElementById('caption');

// mouseover / mouseout: 사진 설명 보이기, 숨기기
photo.addEventListener('mouseover', function () {
    caption.textContent = '정대희 프로필 사진입니다.';
});
photo.addEventListener('mouseout', function () {
    caption.textContent = '';
});

// click: 버튼을 누르면 사진 색상 변경
var buttons = document.querySelectorAll('.filter-btn');
for (var i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener('click', function () {
        photo.style.filter = this.getAttribute('data-filter');
    });
}

// dblclick: 사진을 더블클릭하면 원본으로
photo.addEventListener('dblclick', function () {
    photo.style.filter = 'none';
});

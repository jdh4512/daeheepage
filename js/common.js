// load: 페이지가 열리면 시간에 맞는 인사말 표시
window.addEventListener('load', function () {
    var hour = new Date().getHours();
    var text = '좋은 저녁입니다!';
    if (hour < 12) {
        text = '좋은 아침입니다!';
    } else if (hour < 18) {
        text = '좋은 오후입니다!';
    }
    document.getElementById('greeting').textContent = text + ' 저의 프로필 페이지에 오신 것을 환영합니다.';
});

// click: 인사하기 버튼
document.getElementById('helloBtn').addEventListener('click', function () {
    var name = document.getElementById('visitorName').value;
    var out = document.getElementById('visitorOut');
    if (name === '') {
        out.textContent = '이름을 입력해 주세요.';
    } else {
        out.textContent = name + '님, 방문해 주셔서 감사합니다!';
    }
});

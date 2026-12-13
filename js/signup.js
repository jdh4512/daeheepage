var form = document.getElementById('signupForm');
var resultBox = document.getElementById('resultBox');

function value(id) {
    return document.getElementById(id).value;
}

// 오류 문구 표시 (문구가 없으면 통과)
function showError(id, message) {
    document.getElementById('msg-' + id).textContent = message;
    return message === '';
}

// 선택한 라디오버튼, 체크박스의 값 모으기
function getChecked(name) {
    var list = document.getElementsByName(name);
    var values = [];
    for (var i = 0; i < list.length; i++) {
        if (list[i].checked) {
            values.push(list[i].value);
        }
    }
    return values.join(', ');
}

// focus / blur: 입력 중인 칸 강조
var inputs = form.querySelectorAll('input[type=text], input[type=password], input[type=email], input[type=tel], input[type=date], select, textarea');
for (var i = 0; i < inputs.length; i++) {
    inputs[i].addEventListener('focus', function () {
        this.classList.add('focus');
    });
    inputs[i].addEventListener('blur', function () {
        this.classList.remove('focus');
    });
}

// change: 학과를 고르면 오류 문구 지우기
document.getElementById('major').addEventListener('change', function () {
    showError('major', '');
});

// submit: 필수 항목 검사 후 결과 표시
form.addEventListener('submit', function (e) {
    e.preventDefault();   // 페이지가 새로고침되지 않게 막기

    var ok = true;
    function check(id, pass, message) {
        if (!showError(id, pass ? '' : message)) ok = false;
    }
    check('name', value('name').length >= 2, '이름은 2글자 이상 입력하세요.');
    check('userid', /^[A-Za-z0-9]{4,12}$/.test(value('userid')), '아이디는 영문/숫자 4~12자로 입력하세요.');
    check('pw', /^(?=.*[A-Za-z])(?=.*[0-9]).{8,}$/.test(value('pw')), '비밀번호는 영문+숫자 8자 이상이어야 합니다.');
    check('pw2', value('pw2') !== '' && value('pw') === value('pw2'), '비밀번호가 일치하지 않습니다.');
    check('email', value('email').indexOf('@') > 0, '이메일 형식을 확인하세요.');
    check('phone', /^010-[0-9]{4}-[0-9]{4}$/.test(value('phone')), '010-0000-0000 형식으로 입력하세요.');
    check('birth', value('birth') !== '', '생년월일을 선택하세요.');
    check('major', value('major') !== '', '학과를 선택하세요.');
    check('gender', getChecked('gender') !== '', '성별을 선택하세요.');
    check('agree', document.getElementById('agree').checked, '약관에 동의해야 가입할 수 있습니다.');

    if (!ok) {
        resultBox.classList.remove('show');
        return;
    }

    document.getElementById('r-name').textContent = value('name');
    document.getElementById('r-id').textContent = value('userid');
    document.getElementById('r-email').textContent = value('email');
    document.getElementById('r-phone').textContent = value('phone');
    document.getElementById('r-birth').textContent = value('birth');
    document.getElementById('r-gender').textContent = getChecked('gender');
    document.getElementById('r-major').textContent = value('major');
    document.getElementById('r-interest').textContent = getChecked('interest') || '없음';
    document.getElementById('r-intro').textContent = value('intro') || '없음';
    resultBox.classList.add('show');
});

// reset: 오류 문구와 결과 지우기
form.addEventListener('reset', function () {
    var errors = form.querySelectorAll('.err');
    for (var i = 0; i < errors.length; i++) {
        errors[i].textContent = '';
    }
    resultBox.classList.remove('show');
});

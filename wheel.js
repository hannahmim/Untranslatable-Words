/**
 * Wheel Interaction Script
 * 중앙에 위치한 단어를 감지하여 'active' 클래스를 부여합니다.
 */

const wheel = document.querySelector('.wheel-container');
const words = document.querySelectorAll('.word-item');

const updateActiveWord = () => {
    let closestWord = null;
    let minDistance = Infinity;

    // 1. 컨테이너(스크롤 박스)의 수직 중앙 지점 계산
    const containerRect = wheel.getBoundingClientRect();
    const containerMid = containerRect.top + (containerRect.height / 2);

    words.forEach(word => {
        // 2. 각 단어의 실시간 위치와 중앙 지점 계산
        const wordRect = word.getBoundingClientRect();
        const wordMid = wordRect.top + (wordRect.height / 2);
        
        // 3. 화면 중앙과 단어 중앙 사이의 절대 거리 계산
        const distance = Math.abs(containerMid - wordMid);

        // 4. 가장 거리가 가까운(중앙에 인접한) 단어를 후보로 등록
        if (distance < minDistance) {
            minDistance = distance;
            closestWord = word;
        }
    });

    // 5. 모든 단어에서 active를 제거하고, 가장 중앙에 있는 단어에만 추가
    words.forEach(w => w.classList.remove('active'));
    
    if (closestWord) {
        closestWord.classList.add('active');
    }
};

// 스크롤이 발생할 때마다 실행
wheel.addEventListener('scroll', updateActiveWord);

// 페이지가 처음 로드될 때와 브라우저 크기가 바뀔 때도 위치를 다시 계산
window.addEventListener('load', updateActiveWord);
window.addEventListener('resize', updateActiveWord);

/**
 * 💡 팁: 
 * CSS에서 transform: scale()을 사용하면 실제 레이아웃 크기에 영향을 주지 않아
 * 마우스를 올리거나 스크롤할 때 화면이 덜덜 떨리는 현상을 방지할 수 있습니다.
 */
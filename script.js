/**
 * 1. CẤU HÌNH 5 CẤP ĐỘ PUZZLE
 */
const puzzleConfigs = {
    1: { title: "HỒI ỨC 1: QUÁN TẦN SỐ 2002", img: 'https://i.imgur.com/BewvmwR.jpeg', size: 3 },
    2: { title: "HỒI ỨC 2: GƯƠNG MẶT ĐÃ QUÊN", img: 'https://i.imgur.com/0g7qPd9.jpeg', size: 4 },
    3: { title: "HỒI ỨC 3: LỜI HỨA DƯỚI MƯA", img: 'https://i.imgur.com/UFnOn66.jpeg', size: 5 },
    4: { title: "HỒI ỨC 4: NHỮNG RẠN NỨT", img: 'https://i.imgur.com/Vqh0LHD.jpeg', size: 6 },
    5: { title: "HỒI ỨC 5: TẦN SỐ CUỐI CÙNG", img: 'https://i.imgur.com/RIV0JBC.jpeg', size: 7 }
};

/**
 * 2. MẠCH TRUYỆN (STORY DATA)
 */
const story = [
    {
        name: "Narration",
        scene: "scene-2025",
        text: "Quán cà phê nằm lọt thỏm giữa khu phố đã bị giải tỏa từ lâu. Jane đứng trước cửa quán. Hai mươi ba năm lặp lại một nghi thức cũ...",
        choices: [{ text: "Đẩy cánh cửa và bước vào...", next: 1 }]
    },
    {
        name: "Jane",
        scene: "scene-2025",
        text: "“Jane quay lại đây không phải vì hy vọng. Chỉ là… nếu Jane không đến, Jane sẽ không thể bước sang năm mới.”",
        choices: [{ text: "Tìm kiếm mảnh ký ức đầu tiên...", next: 2 }]
    },
    {
        name: "Hệ thống",
        text: "KHỞI ĐẦU. Hãy khôi phục hình ảnh quán Tần Số năm 2002.",
        isPuzzle: true, lvl: 1, next: 3
    },
    {
        name: "Narration",
        scene: "scene-2002",
        text: "Jane chạm tay vào cuốn sổ. Ánh đèn vàng bật sáng. Quán “Tần Số” trở lại nguyên vẹn. Kao đứng sau quầy bar, sống động đến mức tàn nhẫn.",
        choices: [{ text: "Nhìn Kao...", next: 4 }]
    },
    {
        name: "Kao",
        scene: "scene-2002",
        text: "(Cô gái ấy ngẩng lên, hơi cau mày) “…Jane? Jane đến trễ đấy nhé!”",
        choices: [{ text: "Tiếp tục khơi gợi kỷ niệm...", next: 5 }]
    },
    {
        name: "Hệ thống",
        text: "GIAI ĐIỆU. Bản nhạc piano mà Kao từng chơi.",
        isPuzzle: true, lvl: 2, next: 6
    },
    {
        name: "Jane",
        scene: "scene-2002",
        text: "“Là Jane đây. Nhưng không phải phiên bản mà Kao nhớ. Jane đã già đi, còn Kao thì vẫn mãi mãi ở tuổi đôi mươi.”",
        choices: [{ text: "Kao nhìn Jane đầy bối rối", next: 7 }]
    },
    {
        name: "Kao",
        scene: "scene-2002",
        text: "(Cô bước ra khỏi quầy) “Có chuyện gì vậy? Trông Jane… lạ lắm.”",
        choices: [{ text: "Hàn gắn mảnh vỡ thứ ba...", next: 8 }]
    },
    {
        name: "Hệ thống",
        text: "LEVEL 3: LỜI HỨA. Những gì cả hai đã nói đêm đó.",
        isPuzzle: true, lvl: 3, next: 9
    },
    {
        name: "Narration",
        scene: "scene-glitch",
        text: "Không gian rung nhẹ. Kao nói, giọng cô khàn đi: “Vậy ra… tôi thật sự đã không rời khỏi nơi này. Tôi đã chết vào đêm đó phải không?”",
        choices: [{ text: "Gật đầu trong đau đớn", next: 10 }]
    },
    {
        name: "Jane",
        scene: "scene-glitch",
        text: "“Kao bị kẹt lại trong đêm Giao thừa đó. Còn Jane thì bị buộc phải sống tiếp để quay lại đây tìm cô gái của mình.”",
        choices: [{ text: "Khôi phục mảnh vỡ đau thương nhất...", next: 11 }]
    },
    {
        name: "Hệ thống",
        text: "LEVEL 4: VỠ VỤN. Thời điểm vụ tai nạn xảy ra.",
        isPuzzle: true, lvl: 4, next: 12
    },
    {
        name: "Narration",
        scene: "scene-glitch",
        text: "23:55. Cuốn sổ trên quầy tự lật trang. “Mỗi Giao thừa, chỉ một người được phép rời khỏi vòng lặp.”",
        choices: [{ text: "Lựa chọn cuối cùng của Jane", next: 13 }]
    },
    {
        name: "Jane",
        scene: "scene-glitch",
        text: "“Nếu quy luật cần một người ở lại… thì năm nay Jane chọn khác. Jane sẽ ở lại, để Kao được già đi, được thấy ánh mặt trời.”",
        choices: [{ text: "Ghép lại tương lai...", next: 14 }]
    },
    {
        name: "Hệ thống",
        text: "Sự giải thoát cuối cùng.",
        isPuzzle: true, lvl: 5, next: 15
    },
    {
        name: "Narration",
        scene: "scene-dawn",
        text: "Sáng mùng 1 Tết năm 2026. Quán “Tần Số” không còn. Jane tỉnh dậy bên cạnh Kao—người giờ đây đã cùng già đi với Jane.",
        choices: [{ text: "Nắm lấy tay nhau - Kết thúc", next: 0 }]
    }
];

/**
 * 3. QUẢN LÝ TRẠNG THÁI & ÂM THANH
 */
let currentStep = 0;
let draggedPiece = null; // Dùng cho Desktop
let touchDraggedPiece = null; // Dùng cho Mobile
let PIECE_SIZE = 80;

const playSnd = (id) => {
    const snd = document.getElementById(id);
    if (snd) {
        snd.currentTime = 0;
        snd.play().catch(() => {}); 
    }
};

/**
 * 4. KHỞI CHẠY GAME
 */
document.getElementById('btn-start-game').addEventListener('click', () => {
    playSnd('snd-click');
    document.getElementById('start-screen').style.display = 'none';
    renderStep();
});

function renderStep() {
    const data = story[currentStep];
    const textEl = document.getElementById('text-content');
    const nameEl = document.getElementById('name-tag');
    const choicesEl = document.getElementById('choices-area');
    const viewport = document.getElementById('game-viewport');

    if (data.scene) viewport.className = data.scene;

    nameEl.innerText = data.name || "";
    textEl.innerText = "";
    choicesEl.innerHTML = "";

    let i = 0;
    const typing = setInterval(() => {
        if (i < data.text.length) {
            textEl.innerHTML += data.text.charAt(i);
            playSnd('snd-type');
            i++;
        } else {
            clearInterval(typing);
            if (data.isPuzzle) {
                setTimeout(() => startPuzzle(data.lvl), 1000);
            } else if (data.choices) {
                data.choices.forEach(c => {
                    const btn = document.createElement('button');
                    btn.innerText = c.text;
                    btn.onclick = () => {
                        playSnd('snd-click');
                        currentStep = c.next;
                        renderStep();
                    };
                    choicesEl.appendChild(btn);
                });
            }
        }
    }, 30);
}

/**
 * 5. LOGIC JIGSAW PUZZLE (HỖ TRỢ MOBILE & DESKTOP)
 */
function startPuzzle(lvl) {
    const style = getComputedStyle(document.documentElement);
    PIECE_SIZE = parseInt(style.getPropertyValue('--piece-size')) || 80;
    document.getElementById('puzzle-overlay').classList.remove('hidden');
    initPuzzle(lvl);
}

function initPuzzle(lvl) {
    const config = puzzleConfigs[lvl];
    const board = document.getElementById('puzzle-board');
    const bin = document.getElementById('pieces-bin');
    const title = document.getElementById('puzzle-title-display');

    board.innerHTML = '';
    bin.innerHTML = '';
    document.getElementById('message').innerText = '';
    title.innerText = config.title;

    const totalSize = config.size * PIECE_SIZE;
    board.style.width = `${totalSize}px`;
    board.style.height = `${totalSize}px`;
    board.style.gridTemplateColumns = `repeat(${config.size}, 1fr)`;

    let pieces = [];
    for (let i = 0; i < config.size * config.size; i++) {
        const slot = document.createElement('div');
        slot.className = 'slot';
        slot.dataset.index = i;
        slot.ondragover = e => e.preventDefault();
        slot.ondrop = handleDrop;
        board.appendChild(slot);

        const p = document.createElement('div');
        p.className = 'piece';
        p.draggable = true;
        p.dataset.index = i;
        p.style.backgroundImage = `url(${config.img})`;
        p.style.backgroundSize = `${totalSize}px ${totalSize}px`;
        
        const x = (i % config.size) * PIECE_SIZE;
        const y = Math.floor(i / config.size) * PIECE_SIZE;
        p.style.backgroundPosition = `-${x}px -${y}px`;

        // Desktop Events
        p.ondragstart = e => { draggedPiece = e.target; };

        // Mobile Events (Touch)
        p.addEventListener('touchstart', handleTouchStart, {passive: false});
        p.addEventListener('touchmove', handleTouchMove, {passive: false});
        p.addEventListener('touchend', handleTouchEnd, {passive: false});

        pieces.push(p);
    }

    pieces.sort(() => Math.random() - 0.5).forEach(p => bin.appendChild(p));

    document.getElementById('btn-reset-puzzle').onclick = () => {
        playSnd('snd-click');
        initPuzzle(lvl);
    };
}

/**
 * XỬ LÝ KÉO THẢ TOUCH (MOBILE)
 */
function handleTouchStart(e) {
    touchDraggedPiece = e.target;
    touchDraggedPiece.style.zIndex = "1000";
    touchDraggedPiece.style.position = "fixed";
    updateTouchPos(e);
}

function handleTouchMove(e) {
    e.preventDefault(); // Ngăn cuộn màn hình
    updateTouchPos(e);
}

function updateTouchPos(e) {
    if (!touchDraggedPiece) return;
    const touch = e.touches[0];
    touchDraggedPiece.style.left = (touch.clientX - PIECE_SIZE / 2) + 'px';
    touchDraggedPiece.style.top = (touch.clientY - PIECE_SIZE / 2) + 'px';
}

function handleTouchEnd(e) {
    if (!touchDraggedPiece) return;
    
    const touch = e.changedTouches[0];
    touchDraggedPiece.style.display = 'none'; 
    const elementBelow = document.elementFromPoint(touch.clientX, touch.clientY);
    touchDraggedPiece.style.display = 'block';

    touchDraggedPiece.style.position = 'static';
    touchDraggedPiece.style.zIndex = '1';

    const slot = elementBelow ? elementBelow.closest('.slot') : null;
    const bin = elementBelow ? elementBelow.closest('.bin') : null;

    if (slot && slot.childNodes.length === 0) {
        slot.appendChild(touchDraggedPiece);
        playSnd('snd-drop');
        checkWin();
    } else if (bin) {
        bin.appendChild(touchDraggedPiece);
    } else {
        document.getElementById('pieces-bin').appendChild(touchDraggedPiece);
    }
    
    touchDraggedPiece = null;
}

/**
 * XỬ LÝ KÉO THẢ MOUSE (DESKTOP)
 */
function handleDrop(e) {
    e.preventDefault();
    const target = e.target.closest('.slot');
    if (target && target.childNodes.length === 0) {
        target.appendChild(draggedPiece);
        playSnd('snd-drop');
        checkWin();
    }
}

// Cho phép thả ngược về kho trên Desktop
const binArea = document.getElementById('pieces-bin');
binArea.ondragover = e => e.preventDefault();
binArea.ondrop = e => {
    e.preventDefault();
    if (draggedPiece) binArea.appendChild(draggedPiece);
};

/**
 * 6. KIỂM TRA CHIẾN THẮNG
 */
function checkWin() {
    const slots = document.querySelectorAll('.slot');
    let correct = 0;
    let placed = 0;

    slots.forEach(slot => {
        const p = slot.firstChild;
        if (p) {
            placed++;
            if (parseInt(p.dataset.index) === parseInt(slot.dataset.index)) correct++;
        }
    });

    if (placed === slots.length && correct === slots.length) {
        playSnd('snd-win');
        document.getElementById('message').innerText = "HỒI ỨC ĐÃ HOÀN TẤT!";
        document.querySelectorAll('.piece').forEach(p => {
            p.draggable = false;
            // Xóa bỏ touch events sau khi thắng
            p.replaceWith(p.cloneNode(true));
        });

        setTimeout(() => {
            document.getElementById('puzzle-overlay').classList.add('hidden');
            const currentData = story[currentStep];
            currentStep = currentData.next !== undefined ? currentData.next : currentStep + 1;
            renderStep();
        }, 2000);
    }
}
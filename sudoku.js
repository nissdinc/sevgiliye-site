// Çözüm Tahtası (Basit 3x3)
const SUDOKU_BOARD = [
    [1, 2, 3],
    [3, 1, 2],
    [2, 3, 1]
];

const grid = document.getElementById('sudoku-grid');

// Sudoku Izgarasını Oluştur ve bazı ipuçlarını yerleştir
function createSudoku() {
    for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
            const cell = document.createElement('div');
            cell.className = 'sudoku-cell';
            
            // 3x3 bir tablo oluşturur
            const input = document.createElement('input');
            input.type = 'number';
            input.min = '1';
            input.max = '3';
            input.maxLength = '1';
            input.dataset.row = r;
            input.dataset.col = c;
            
            // İpuçları (Doldurulmuş hücreler)
            if ((r === 0 && c === 0) || (r === 1 && c === 1) || (r === 2 && c === 2)) {
                input.value = SUDOKU_BOARD[r][c];
                input.readOnly = true; 
                cell.style.backgroundColor = '#e0e0e0';
            }

            cell.appendChild(input);
            grid.appendChild(cell);
        }
    }
}

// Çözümü Kontrol Etme
function checkSudoku() {
    let isCorrect = true;
    const inputs = grid.querySelectorAll('input');
    const message = document.getElementById('sudoku-message');

    inputs.forEach(input => {
        const r = parseInt(input.dataset.row);
        const c = parseInt(input.dataset.col);
        const value = parseInt(input.value);

        // inputun doğru olup olmadığını kontrol et
        if (isNaN(value) || value !== SUDOKU_BOARD[r][c]) {
            input.classList.add('incorrect');
            input.classList.remove('correct');
            isCorrect = false;
        } else {
            input.classList.add('correct');
            input.classList.remove('incorrect');
        }
    });

    if (isCorrect) {
        message.textContent = "Mükemmel! Tıpkı hayatıma girdiğin an gibi doğru bir hamleydi. Son sürprize yönlendiriliyorsun...";
        setTimeout(() => {
            window.location.href = 'final.html'; 
        }, 3000);
    } else {
        message.textContent = "Tekrar Dene. Bir satırda veya sütunda aynı rakam olmamalı. 😉";
    }
}

document.addEventListener('DOMContentLoaded', createSudoku);
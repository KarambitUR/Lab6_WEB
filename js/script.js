// Лабораторна робота №6: Робота із вводом користувача у JavaScript. Частина 2
// Гра "Lights Out" — перемкни всі лампочки у вимкнений стан.

document.addEventListener("DOMContentLoaded", function () {
    console.log("DOM завантажено. Ініціалізація гри Lights Out...");

    // =============== СТАРТОВІ КОНФІГУРАЦІЇ (із завдання) ===============
    const PRESETS = {
        a: {
            grid: [
                [0, 1, 0, 0, 1],
                [0, 0, 1, 0, 0],
                [1, 0, 1, 0, 1],
                [1, 0, 1, 1, 1],
                [1, 0, 1, 0, 0]
            ],
            minSteps: 7
        },
        b: {
            grid: [
                [0, 1, 1, 1, 0],
                [0, 1, 1, 1, 1],
                [0, 0, 1, 1, 0],
                [0, 0, 1, 0, 0],
                [1, 1, 1, 1, 1]
            ],
            minSteps: 8
        },
        c: {
            grid: [
                [1, 1, 0, 0, 0],
                [1, 0, 0, 0, 0],
                [0, 1, 1, 0, 1],
                [1, 0, 0, 1, 1],
                [0, 0, 1, 1, 1]
            ],
            minSteps: 9
        }
    };

    // =============== СТАН ГРИ ===============
    let currentPreset = "a";
    let board = [];    // 5x5 масив стану (0 / 1)
    let moveCount = 0;
    let gameWon = false;

    // =============== DOM-ЕЛЕМЕНТИ ===============
    const gameBoard   = document.getElementById("game-board");
    const moveCounter = document.getElementById("move-counter");
    const lightsOn    = document.getElementById("lights-on");
    const minStepsEl  = document.getElementById("min-steps");
    const resetBtn    = document.getElementById("reset-btn");
    const winMessage  = document.getElementById("win-message");
    const winDetail   = document.getElementById("win-detail");

    const presetBtns  = document.querySelectorAll(".btn-preset");

    // =============== ІНІЦІАЛІЗАЦІЯ ===============

    /** Глибока копія матриці 5×5 */
    function copyGrid(grid) {
        return grid.map(function (row) {
            return row.slice();
        });
    }

    /** Підрахунок увімкнених лампочок */
    function countLightsOn() {
        let count = 0;
        for (let r = 0; r < 5; r++) {
            for (let c = 0; c < 5; c++) {
                if (board[r][c] === 1) count++;
            }
        }
        return count;
    }

    /** Оновлення статистики в інтерфейсі */
    function updateStats() {
        moveCounter.textContent = moveCount;
        lightsOn.textContent    = countLightsOn();
        minStepsEl.textContent  = PRESETS[currentPreset].minSteps;
    }

    /** Побудова ігрового поля (генерація 25 комірок) */
    function renderBoard() {
        gameBoard.innerHTML = "";

        for (let r = 0; r < 5; r++) {
            for (let c = 0; c < 5; c++) {
                var cell = document.createElement("div");
                cell.classList.add("cell");
                cell.dataset.row = r;
                cell.dataset.col = c;

                if (board[r][c] === 1) {
                    cell.classList.add("on");
                }

                // Обробник натискання на комірку
                cell.addEventListener("click", function () {
                    if (gameWon) return;
                    handleCellClick(parseInt(this.dataset.row), parseInt(this.dataset.col));
                });

                gameBoard.appendChild(cell);
            }
        }
    }

    /** Перемикання комірки (toggle) */
    function toggleCell(r, c) {
        if (r >= 0 && r < 5 && c >= 0 && c < 5) {
            board[r][c] = board[r][c] === 1 ? 0 : 1;
        }
    }

    /** Обробка натискання на комірку: toggle неї + сусідів */
    function handleCellClick(row, col) {
        // Перемикаємо саму комірку та її ортогональних сусідів
        toggleCell(row, col);
        toggleCell(row - 1, col); // вгору
        toggleCell(row + 1, col); // вниз
        toggleCell(row, col - 1); // ліворуч
        toggleCell(row, col + 1); // праворуч

        moveCount++;
        renderBoard();
        updateStats();
        checkWin();

        console.log("Крок #" + moveCount + " → натиснуто [" + row + "," + col + "]. Увімкнено: " + countLightsOn());
    }

    /** Перевірка умови перемоги */
    function checkWin() {
        if (countLightsOn() === 0) {
            gameWon = true;
            winMessage.classList.remove("hidden");
            winDetail.textContent = "Ви вимкнули всі лампочки за " + moveCount + " кроків (мінімум: " + PRESETS[currentPreset].minSteps + ")";
            console.log("🎉 ПЕРЕМОГА за " + moveCount + " кроків!");
        }
    }

    /** Ініціалізація нової гри з поточним пресетом */
    function initGame() {
        board     = copyGrid(PRESETS[currentPreset].grid);
        moveCount = 0;
        gameWon   = false;
        winMessage.classList.add("hidden");
        renderBoard();
        updateStats();
        console.log("Нова гра — Варіант " + currentPreset.toUpperCase() + " (мін. кроків: " + PRESETS[currentPreset].minSteps + ")");
    }

    // =============== ОБРОБНИКИ ПОДІЙ ===============

    // Кнопки вибору пресета
    presetBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
            // Активний стан кнопки
            presetBtns.forEach(function (b) { b.classList.remove("active"); });
            this.classList.add("active");

            currentPreset = this.dataset.preset;
            initGame();
        });
    });

    // Кнопка скидання
    resetBtn.addEventListener("click", function () {
        initGame();
    });

    // =============== СТАРТ ===============
    initGame();
});

// 1. Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
    mobileMenuBtn.addEventListener('click', () => {
        const opening = mobileMenu.classList.contains('hidden');
        mobileMenu.classList.toggle('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', String(opening));
    });
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            mobileMenuBtn.setAttribute('aria-expanded', 'false');
        });
    });
}

// 2. Combinatorics Helper
function nCr(n, r) {
    if (r < 0 || r > n) return 0;
    if (r === 0 || r === n) return 1;
    if (r > n / 2) r = n - r;
    let res = 1;
    for (let i = 1; i <= r; i++) {
        res = (res * (n - i + 1)) / i;
    }
    return Math.round(res);
}

// 3. Interactive Pascal's Triangle Explorer
const pascalContainer = document.getElementById('pascal-triangle-container');
const pascalSlider = document.getElementById('pascal-rows-slider');
const pascalMaxVal = document.getElementById('pascal-max-val');
const pascalHoverInfo = document.getElementById('pascal-hover-info');

function renderPascalTriangle(maxN) {
    pascalContainer.innerHTML = '';
    for (let n = 1; n <= maxN; n++) {
        const rowWrapper = document.createElement('div');
        rowWrapper.className = 'w-full flex items-center justify-between px-2 sm:px-4';

        // Left Binomial Label
        const label = document.createElement('div');
        label.className = 'w-24 text-left math-expr text-xs sm:text-sm font-semibold text-slate-600 flex-shrink-0';
        label.innerHTML = n === 1 ? '(x + y)' : `(x + y)<sup>${n}</sup>`;
        rowWrapper.appendChild(label);

        // Triangle Numbers Row
        const cellsRow = document.createElement('div');
        cellsRow.className = 'flex-1 flex items-center justify-center gap-1.5 sm:gap-2.5';

        for (let r = 0; r <= n; r++) {
            const val = nCr(n, r);
            const cell = document.createElement('button');
            cell.type = 'button';
            cell.dataset.n = n;
            cell.dataset.r = r;
            cell.dataset.val = val;
            cell.className = `pascal-cell min-w-[2.1rem] sm:min-w-[2.5rem] h-8 sm:h-9 px-1.5 rounded-lg font-mono text-xs sm:text-sm font-semibold border shadow-xs flex items-center justify-center cursor-pointer ${
                r === 0 || r === n
                    ? 'bg-white border-slate-300 text-slate-700'
                    : 'bg-brand-50 border-brand-200 text-brand-800'
            }`;
            cell.textContent = val;

            // Hover interactions to highlight parents
            cell.addEventListener('mouseenter', () => highlightPascalParents(n, r, val));
            cell.addEventListener('mouseleave', clearPascalHighlights);
            cell.addEventListener('click', () => highlightPascalParents(n, r, val));

            cellsRow.appendChild(cell);
        }
        rowWrapper.appendChild(cellsRow);

        // Right spacer for symmetry
        const rightSpacer = document.createElement('div');
        rightSpacer.className = 'hidden sm:block w-24 text-right text-xs text-slate-400 font-mono flex-shrink-0';
        rightSpacer.textContent = `n = ${n}`;
        rowWrapper.appendChild(rightSpacer);

        pascalContainer.appendChild(rowWrapper);
    }
}

function highlightPascalParents(n, r, val) {
    clearPascalHighlights();
    const currentCell = pascalContainer.querySelector(`[data-n="${n}"][data-r="${r}"]`);
    if (currentCell) {
        currentCell.classList.remove('bg-white', 'bg-brand-50', 'text-slate-700', 'text-brand-800');
        currentCell.classList.add('bg-brand-600', 'text-white', 'border-brand-700', 'ring-2', 'ring-brand-300');
    }

    if (n > 1 && r > 0 && r < n) {
        const leftParent = pascalContainer.querySelector(`[data-n="${n - 1}"][data-r="${r - 1}"]`);
        const rightParent = pascalContainer.querySelector(`[data-n="${n - 1}"][data-r="${r}"]`);
        [leftParent, rightParent].forEach(p => {
            if (p) {
                p.classList.remove('bg-white', 'bg-brand-50', 'text-slate-700', 'text-brand-800');
                p.classList.add('bg-amber-400', 'text-slate-950', 'border-amber-500', 'ring-2', 'ring-amber-200');
            }
        });
        const p1 = nCr(n - 1, r - 1);
        const p2 = nCr(n - 1, r);
        pascalHoverInfo.innerHTML = `<span class="math-expr font-semibold text-brand-700"><span class="comb-pre">${n}</span>C<span class="comb-sub">${r}</span> = ${val}</span> &mdash; Obtained by adding the two values above: <span class="px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 font-mono font-bold">${p1} + ${p2} = ${val}</span>`;
    } else {
        pascalHoverInfo.innerHTML = `<span class="math-expr font-semibold text-brand-700"><span class="comb-pre">${n}</span>C<span class="comb-sub">${r}</span> = 1</span> &mdash; Outer boundary terms of Pascal's Triangle are always <strong>1</strong>.`;
    }
}

function clearPascalHighlights() {
    pascalContainer.querySelectorAll('.pascal-cell').forEach(cell => {
        const r = parseInt(cell.dataset.r, 10);
        const n = parseInt(cell.dataset.n, 10);
        cell.className = `pascal-cell min-w-[2.1rem] sm:min-w-[2.5rem] h-8 sm:h-9 px-1.5 rounded-lg font-mono text-xs sm:text-sm font-semibold border shadow-xs flex items-center justify-center cursor-pointer ${
            r === 0 || r === n
                ? 'bg-white border-slate-300 text-slate-700'
                : 'bg-brand-50 border-brand-200 text-brand-800'
        }`;
    });
}

pascalSlider.addEventListener('input', (e) => {
    const val = parseInt(e.target.value, 10);
    pascalMaxVal.textContent = val;
    renderPascalTriangle(val);
});
renderPascalTriangle(5);

// 4. Proofs & Examples Accordion Controls
const theoremBtn = document.getElementById('toggle-theorem-proof');
const theoremContent = document.getElementById('theorem-proof-content');
const theoremIcon = document.getElementById('theorem-proof-icon');
theoremBtn.addEventListener('click', () => {
    const isHidden = theoremContent.classList.toggle('hidden');
    theoremBtn.querySelector('span').textContent = isHidden ? 'Show Combinatorial Proof' : 'Hide Combinatorial Proof';
    theoremIcon.classList.toggle('rotate-180', !isHidden);
});

const corollaryBtn = document.getElementById('toggle-corollary-proof');
const corollaryContent = document.getElementById('corollary-proof-content');
corollaryBtn.addEventListener('click', () => {
    corollaryContent.classList.toggle('hidden');
});

document.querySelectorAll('.example-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
        const card = btn.closest('.example-card');
        const body = card.querySelector('.example-body');
        const icon = btn.querySelector('svg');
        body.classList.toggle('hidden');
        icon.classList.toggle('rotate-180');
    });
});

document.getElementById('expand-all-examples').addEventListener('click', () => {
    document.querySelectorAll('.example-card').forEach(card => {
        card.querySelector('.example-body').classList.remove('hidden');
        card.querySelector('.example-toggle svg').classList.add('rotate-180');
    });
});

document.getElementById('collapse-all-examples').addEventListener('click', () => {
    document.querySelectorAll('.example-card').forEach(card => {
        card.querySelector('.example-body').classList.add('hidden');
        card.querySelector('.example-toggle svg').classList.remove('rotate-180');
    });
});

// 5. Interactive Binomial Expansion Calculator
const calcA = document.getElementById('calc-a');
const calcB = document.getElementById('calc-b');
const calcN = document.getElementById('calc-n');
const calcR = document.getElementById('calc-r');
const calcMode = document.getElementById('calc-mode');
const calcError = document.getElementById('calc-error');
const calcTermTitle = document.getElementById('calc-term-title');
const calcTermSteps = document.getElementById('calc-term-steps');
const calcTermCount = document.getElementById('calc-term-count');
const calcExpansionOutput = document.getElementById('calc-expansion-output');

function ordinal(num) {
    const s = ['th', 'st', 'nd', 'rd'];
    const v = num % 100;
    return num + (s[(v - 20) % 10] || s[v] || s[0]);
}

function formatVarPower(variable, pow) {
    if (pow === 0) return '';
    if (pow === 1) return variable;
    return `${variable}<sup>${pow}</sup>`;
}

function updateCalculator() {
    const a = Number(calcA.value);
    const b = Number(calcB.value);
    let n = Math.floor(Number(calcN.value));
    let r = Math.floor(Number(calcR.value));
    const mode = calcMode.value;

    if (isNaN(a) || isNaN(b) || isNaN(n) || n < 1 || n > 10) {
        calcError.textContent = 'Please enter valid numbers with power n between 1 and 10.';
        calcError.classList.remove('hidden');
        return;
    }
    if (isNaN(r) || r < 0 || r > n) {
        r = Math.max(0, Math.min(n, isNaN(r) ? 0 : r));
        calcR.value = r;
    }
    calcR.max = n;
    calcError.classList.add('hidden');

    // Compute General Term (r + 1)th
    const comb = nCr(n, r);
    const aPow = Math.pow(a, n - r);
    const bPow = Math.pow(b, r);
    const termCoeff = comb * aPow * bPow;

    let varPart = '';
    if (mode === 'poly') {
        varPart = formatVarPower('x', r);
    } else {
        varPart = formatVarPower('x', n - r) + formatVarPower('y', r);
    }

    calcTermTitle.textContent = `${ordinal(r + 1)} Term (r = ${r})`;
    const firstTermSymbol = mode === 'poly' ? `(${a})` : `(${a}x)`;
    const secondTermSymbol = mode === 'poly' ? `(${b}x)` : `(${b}y)`;

    calcTermSteps.innerHTML = `
        <div>(r + 1)<sup>th</sup> term = <span class="comb-pre">${n}</span>C<span class="comb-sub">${r}</span> ${firstTermSymbol}<sup>${n - r}</sup> ${secondTermSymbol}<sup>${r}</sup></div>
        <div>= (${comb}) &middot; (${aPow}) &middot; (${bPow})${varPart ? ' &middot; ' + varPart : ''}</div>
        <div class="pt-1 font-bold text-base text-brand-800">= ${termCoeff}${varPart}</div>
    `;

    // Compute Full Expansion
    calcTermCount.textContent = `${n + 1} terms`;
    const unsimplifiedParts = [];
    const simplifiedParts = [];

    for (let k = 0; k <= n; k++) {
        const c = nCr(n, k);
        const val = c * Math.pow(a, n - k) * Math.pow(b, k);
        const vStr = mode === 'poly'
            ? formatVarPower('x', k)
            : formatVarPower('x', n - k) + formatVarPower('y', k);

        unsimplifiedParts.push(`<span class="comb-pre">${n}</span>C<span class="comb-sub">${k}</span>(${a})<sup>${n - k}</sup>(${b})<sup>${k}</sup>${vStr}`);

        if (val === 0) continue;
        const absVal = Math.abs(val);
        const coeffStr = (absVal === 1 && vStr !== '') ? '' : absVal.toString();
        if (simplifiedParts.length === 0) {
            simplifiedParts.push(`${val < 0 ? '&minus;' : ''}${coeffStr}${vStr}`);
        } else {
            simplifiedParts.push(`${val < 0 ? ' &minus; ' : ' + '}${coeffStr}${vStr}`);
        }
    }

    const exprHeader = mode === 'poly'
        ? `(${a} ${b >= 0 ? '+ ' + b : '&minus; ' + Math.abs(b)}x)<sup>${n}</sup>`
        : `(${a}x ${b >= 0 ? '+ ' + b : '&minus; ' + Math.abs(b)}y)<sup>${n}</sup>`;

    calcExpansionOutput.innerHTML = `
        <div class="text-xs text-slate-500">Combinatorial Form:</div>
        <div class="text-xs sm:text-sm text-slate-700 pb-2 border-b border-slate-200/80">
            ${exprHeader} = ${unsimplifiedParts.join(' + ')}
        </div>
        <div class="text-xs text-slate-500 pt-1">Simplified Expansion:</div>
        <div class="text-base sm:text-lg font-bold text-brand-900">
            = ${simplifiedParts.length ? simplifiedParts.join('') : '0'}
        </div>
    `;
}

[calcA, calcB, calcN, calcR, calcMode].forEach(el => {
    el.addEventListener('input', updateCalculator);
});

document.querySelectorAll('.preset-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        calcA.value = btn.dataset.a;
        calcB.value = btn.dataset.b;
        calcN.value = btn.dataset.n;
        calcR.value = btn.dataset.r;
        calcMode.value = btn.dataset.mode;
        updateCalculator();
    });
});
updateCalculator();

// 6. Exercise 2.1 Practice Problems & Solutions
const q1Problems = [
    {
        id: '(a)',
        prompt: '(1 &minus; x)<sup>3</sup>',
        answer: '1 &minus; 3x + 3x<sup>2</sup> &minus; x<sup>3</sup>'
    },
    {
        id: '(b)',
        prompt: '(a + 2b)<sup>3</sup>',
        answer: 'a<sup>3</sup> + 6a<sup>2</sup>b + 12ab<sup>2</sup> + 8b<sup>3</sup>'
    },
    {
        id: '(c)',
        prompt: '(1 + <span class="frac"><span class="frac-num">2</span><span class="frac-den">3</span></span>x)<sup>3</sup>',
        answer: '1 + 2x + <span class="frac"><span class="frac-num">4</span><span class="frac-den">3</span></span>x<sup>2</sup> + <span class="frac"><span class="frac-num">8</span><span class="frac-den">27</span></span>x<sup>3</sup>'
    },
    {
        id: '(d)',
        prompt: '(1 &minus; <span class="frac"><span class="frac-num">1</span><span class="frac-den">4</span></span>x)<sup>4</sup>',
        answer: '1 &minus; x + <span class="frac"><span class="frac-num">3</span><span class="frac-den">8</span></span>x<sup>2</sup> &minus; <span class="frac"><span class="frac-num">1</span><span class="frac-den">16</span></span>x<sup>3</sup> + <span class="frac"><span class="frac-num">1</span><span class="frac-den">256</span></span>x<sup>4</sup>'
    },
    {
        id: '(e)',
        prompt: '(x + <span class="frac"><span class="frac-num">1</span><span class="frac-den">x</span></span>)<sup>4</sup>',
        answer: 'x<sup>4</sup> + 4x<sup>2</sup> + 6 + <span class="frac"><span class="frac-num">4</span><span class="frac-den">x<sup>2</sup></span></span> + <span class="frac"><span class="frac-num">1</span><span class="frac-den">x<sup>4</sup></span></span>'
    },
    {
        id: '(f)',
        prompt: '(<span class="frac"><span class="frac-num">1</span><span class="frac-den">2</span></span>x + <span class="frac"><span class="frac-num">1</span><span class="frac-den">3</span></span>y)<sup>4</sup>',
        answer: '<span class="frac"><span class="frac-num">1</span><span class="frac-den">16</span></span>x<sup>4</sup> + <span class="frac"><span class="frac-num">1</span><span class="frac-den">6</span></span>x<sup>3</sup>y + <span class="frac"><span class="frac-num">1</span><span class="frac-den">6</span></span>x<sup>2</sup>y<sup>2</sup> + <span class="frac"><span class="frac-num">2</span><span class="frac-den">27</span></span>xy<sup>3</sup> + <span class="frac"><span class="frac-num">1</span><span class="frac-den">81</span></span>y<sup>4</sup>'
    },
    {
        id: '(g)',
        prompt: '(x &minus; 2)<sup>5</sup>',
        answer: 'x<sup>5</sup> &minus; 10x<sup>4</sup> + 40x<sup>3</sup> &minus; 80x<sup>2</sup> + 80x &minus; 32'
    },
    {
        id: '(h)',
        prompt: '(<span class="frac"><span class="frac-num">1</span><span class="frac-den">2</span></span> &minus; 2x)<sup>5</sup>',
        answer: '<span class="frac"><span class="frac-num">1</span><span class="frac-den">32</span></span> &minus; <span class="frac"><span class="frac-num">5</span><span class="frac-den">8</span></span>x + 5x<sup>2</sup> &minus; 20x<sup>3</sup> + 40x<sup>4</sup> &minus; 32x<sup>5</sup>'
    },
    {
        id: '(i)',
        prompt: '(<span class="frac"><span class="frac-num">a</span><span class="frac-den">2</span></span> &minus; <span class="frac"><span class="frac-num">3</span><span class="frac-den">b</span></span>)<sup>5</sup>',
        answer: '<span class="frac"><span class="frac-num">a<sup>5</sup></span><span class="frac-den">32</span></span> &minus; <span class="frac"><span class="frac-num">15a<sup>4</sup></span><span class="frac-den">16b</span></span> + <span class="frac"><span class="frac-num">45a<sup>3</sup></span><span class="frac-den">4b<sup>2</sup></span></span> &minus; <span class="frac"><span class="frac-num">135a<sup>2</sup></span><span class="frac-den">2b<sup>3</sup></span></span> + <span class="frac"><span class="frac-num">405a</span><span class="frac-den">2b<sup>4</sup></span></span> &minus; <span class="frac"><span class="frac-num">243</span><span class="frac-den">b<sup>5</sup></span></span>'
    }
];

const q1Grid = document.getElementById('ex-q1-grid');
q1Problems.forEach(item => {
    const card = document.createElement('div');
    card.className = 'p-4 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-col justify-between space-y-3';
    card.innerHTML = `
        <div class="flex items-center justify-between">
            <span class="font-bold text-xs text-brand-700">${item.id}</span>
            <button type="button" class="toggle-ans-btn text-xs font-semibold text-brand-600 hover:text-brand-800 underline">Show Answer</button>
        </div>
        <div class="math-expr text-base font-semibold text-slate-900">${item.prompt}</div>
        <div class="ans-box hidden pt-2 border-t border-slate-200 math-expr text-xs sm:text-sm text-emerald-800 font-medium overflow-x-auto">
            = ${item.answer}
        </div>
    `;
    const btn = card.querySelector('.toggle-ans-btn');
    const box = card.querySelector('.ans-box');
    btn.addEventListener('click', () => {
        const hidden = box.classList.toggle('hidden');
        btn.textContent = hidden ? 'Show Answer' : 'Hide Answer';
    });
    q1Grid.appendChild(card);
});

const q2to5Problems = [
    {
        num: '2.',
        prompt: 'Find, in ascending powers of <span class="math-expr">x</span>, the first three terms of the expansions of <span class="math-expr">(1 &minus; 2x)<sup>4</sup></span> and <span class="math-expr">(2 + x<sup>2</sup>)<sup>5</sup></span>. Hence find the coefficient of <span class="math-expr">x<sup>2</sup></span> in the expansion of <span class="math-expr">(1 &minus; 2x)<sup>4</sup>(2 + x<sup>2</sup>)<sup>5</sup></span>.',
        solution: `
            <div>(1 &minus; 2x)<sup>4</sup> = 1 + 4(&minus;2x) + 6(&minus;2x)<sup>2</sup> + &hellip; = <strong>1 &minus; 8x + 24x<sup>2</sup> + &hellip;</strong></div>
            <div>(2 + x<sup>2</sup>)<sup>5</sup> = 2<sup>5</sup> + 5(2)<sup>4</sup>(x<sup>2</sup>) + 10(2)<sup>3</sup>(x<sup>2</sup>)<sup>2</sup> + &hellip; = <strong>32 + 80x<sup>2</sup> + 80x<sup>4</sup> + &hellip;</strong></div>
            <div class="pt-1 text-emerald-900 font-bold">Coefficient of x<sup>2</sup> = 1(80) + 24(32) = 80 + 768 = 848</div>
        `
    },
    {
        num: '3.',
        prompt: 'Find, in ascending powers of <span class="math-expr">x</span>, the first three terms of the expansions of <span class="math-expr">(1 + 2x)<sup>4</sup></span> and <span class="math-expr">(2 &minus; <span class="frac"><span class="frac-num">1</span><span class="frac-den">2</span></span>x)<sup>5</sup></span>. Hence find the coefficient of <span class="math-expr">x<sup>2</sup></span> in the expansion of <span class="math-expr">(1 + 2x)<sup>4</sup>(2 &minus; <span class="frac"><span class="frac-num">1</span><span class="frac-den">2</span></span>x)<sup>5</sup></span>.',
        solution: `
            <div>(1 + 2x)<sup>4</sup> = 1 + 4(2x) + 6(2x)<sup>2</sup> + &hellip; = <strong>1 + 8x + 24x<sup>2</sup> + &hellip;</strong></div>
            <div>(2 &minus; <span class="frac"><span class="frac-num">1</span><span class="frac-den">2</span></span>x)<sup>5</sup> = 2<sup>5</sup> + 5(2)<sup>4</sup>(&minus;<span class="frac"><span class="frac-num">1</span><span class="frac-den">2</span></span>x) + 10(2)<sup>3</sup>(&minus;<span class="frac"><span class="frac-num">1</span><span class="frac-den">2</span></span>x)<sup>2</sup> + &hellip; = <strong>32 &minus; 40x + 20x<sup>2</sup> + &hellip;</strong></div>
            <div class="pt-1 text-emerald-900 font-bold">Coefficient of x<sup>2</sup> = 1(20) + 8(&minus;40) + 24(32) = 20 &minus; 320 + 768 = 468</div>
        `
    },
    {
        num: '4.',
        prompt: 'Find, in ascending powers of <span class="math-expr">x</span>, the first three terms of the expansions of <span class="math-expr">(1 + 2x)<sup>5</sup></span> and <span class="math-expr">(3 &minus; x)<sup>5</sup></span>. Hence find the coefficient of <span class="math-expr">x<sup>2</sup></span> in the expansion of <span class="math-expr">(3 + 5x &minus; 2x<sup>2</sup>)<sup>5</sup></span>.',
        solution: `
            <div>(1 + 2x)<sup>5</sup> = 1 + 5(2x) + 10(2x)<sup>2</sup> + &hellip; = <strong>1 + 10x + 40x<sup>2</sup> + &hellip;</strong></div>
            <div>(3 &minus; x)<sup>5</sup> = 3<sup>5</sup> + 5(3)<sup>4</sup>(&minus;x) + 10(3)<sup>3</sup>(&minus;x)<sup>2</sup> + &hellip; = <strong>243 &minus; 405x + 270x<sup>2</sup> + &hellip;</strong></div>
            <div>Notice that (3 + 5x &minus; 2x<sup>2</sup>)<sup>5</sup> = [(1 + 2x)(3 &minus; x)]<sup>5</sup> = (1 + 2x)<sup>5</sup>(3 &minus; x)<sup>5</sup></div>
            <div class="pt-1 text-emerald-900 font-bold">Coefficient of x<sup>2</sup> = 1(270) + 10(&minus;405) + 40(243) = 270 &minus; 4050 + 9720 = 5940</div>
        `
    },
    {
        num: '5.',
        prompt: 'Find the value of <span class="math-expr">(x + &radic;2)<sup>4</sup> + (x &minus; &radic;2)<sup>4</sup></span>.',
        solution: `
            <div>(x + &radic;2)<sup>4</sup> = x<sup>4</sup> + 4x<sup>3</sup>(&radic;2) + 6x<sup>2</sup>(&radic;2)<sup>2</sup> + 4x(&radic;2)<sup>3</sup> + (&radic;2)<sup>4</sup> = x<sup>4</sup> + 4&radic;2x<sup>3</sup> + 12x<sup>2</sup> + 8&radic;2x + 4</div>
            <div>(x &minus; &radic;2)<sup>4</sup> = x<sup>4</sup> &minus; 4&radic;2x<sup>3</sup> + 12x<sup>2</sup> &minus; 8&radic;2x + 4</div>
            <div class="pt-1 text-emerald-900 font-bold">Sum = 2(x<sup>4</sup> + 12x<sup>2</sup> + 4) = 2x<sup>4</sup> + 24x<sup>2</sup> + 8</div>
        `
    }
];

const q2to5List = document.getElementById('ex-q2-q5-list');
q2to5Problems.forEach(item => {
    const card = document.createElement('div');
    card.className = 'bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-3';
    card.innerHTML = `
        <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div class="text-sm sm:text-base text-slate-800 leading-relaxed">
                <span class="font-bold text-slate-900 mr-1.5">${item.num}</span>
                ${item.prompt}
            </div>
            <button type="button" class="toggle-sol-btn flex-shrink-0 px-3.5 py-1.5 rounded-lg bg-brand-50 hover:bg-brand-100 text-brand-700 text-xs font-semibold transition">
                Show Solution
            </button>
        </div>
        <div class="sol-box hidden bg-emerald-50/70 border border-emerald-200 rounded-xl p-4 math-expr text-xs sm:text-sm text-slate-800 space-y-1.5 overflow-x-auto">
            ${item.solution}
        </div>
    `;
    const btn = card.querySelector('.toggle-sol-btn');
    const box = card.querySelector('.sol-box');
    btn.addEventListener('click', () => {
        const hidden = box.classList.toggle('hidden');
        btn.textContent = hidden ? 'Show Solution' : 'Hide Solution';
    });
    q2to5List.appendChild(card);
});

// 7. Full-Site Scroll, Reveal & Navigation Observer Interactions
(() => {
    const header = document.querySelector('header');
    const progress = document.getElementById('site-progress');
    const topButton = document.getElementById('back-to-top');

    // Add a stable top anchor for the footer and back-to-top links.
    if (!document.getElementById('top')) {
        const anchor = document.createElement('span');
        anchor.id = 'top';
        anchor.setAttribute('aria-hidden', 'true');
        document.body.prepend(anchor);
    }

    // Reveal lesson panels gently as they enter the viewport.
    const revealTargets = document.querySelectorAll('main > section, main .grid > div, main .space-y-6 > div');
    revealTargets.forEach((el, index) => {
        if (el.closest('.site-footer')) return;
        el.classList.add('reveal-on-scroll');
        el.style.transitionDelay = `${Math.min(index % 4, 3) * 65}ms`;
    });

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -35px 0px' });
        revealTargets.forEach(el => observer.observe(el));
    } else {
        revealTargets.forEach(el => el.classList.add('is-visible'));
    }

    const navLinks = [...document.querySelectorAll('header nav a[href^="#"]')];
    const targets = navLinks.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
    if ('IntersectionObserver' in window && targets.length) {
        const sectionObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    navLinks.forEach(link => {
                        link.classList.toggle('active-link', link.getAttribute('href') === `#${entry.target.id}`);
                    });
                }
            });
        }, { rootMargin: '-25% 0px -65% 0px' });
        targets.forEach(target => sectionObserver.observe(target));
    }

    const updateScrollUI = () => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const amount = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
        if (progress) progress.style.width = `${amount}%`;
        if (header) header.classList.toggle('is-scrolled', window.scrollY > 12);
        if (topButton) topButton.classList.toggle('visible', window.scrollY > 500);
    };
    window.addEventListener('scroll', updateScrollUI, { passive: true });
    window.addEventListener('resize', updateScrollUI);
    updateScrollUI();

    topButton?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();

// ══════════════════════════════════════════════════════════════
//  19 PROGRAM DEFINITIONS
//  Each has: name, fields[], run(values[]) → string
// ══════════════════════════════════════════════════════════════

const PROGRAMS = {

    /* 1 ─ Sum, Difference, Product */
    1: {
      name: "Two Numbers: Sum · Difference · Product",
      fields: ["First Number", "Second Number"],
      run([a, b]) {
        a = parseFloat(a); b = parseFloat(b);
        if (isNaN(a) || isNaN(b)) return err("Please enter two valid numbers.");
        return [
          `First Number  : ${a}`,
          `Second Number : ${b}`,
          `─────────────────────────`,
          `Sum           : ${a + b}`,
          `Difference    : ${a - b}`,
          `Product       : ${a * b}`,
        ].join('\n');
      }
    },
  
    /* 2 ─ Celsius → Fahrenheit */
    2: {
      name: "Celsius to Fahrenheit Converter",
      fields: ["Temperature (°C)"],
      run([c]) {
        c = parseFloat(c);
        if (isNaN(c)) return err("Please enter a valid temperature.");
        const f = (c * 9 / 5 + 32);
        return [
          `Celsius    : ${c} °C`,
          `Fahrenheit : ${f.toFixed(4)} °F`,
        ].join('\n');
      }
    },
  
    /* 3 ─ Pythagorean Hypotenuse */
    3: {
      name: "Pythagorean: Hypotenuse Calculator",
      fields: ["Side A", "Side B"],
      run([a, b]) {
        a = parseFloat(a); b = parseFloat(b);
        if (isNaN(a) || isNaN(b) || a <= 0 || b <= 0)
          return err("Please enter two positive numbers for sides A and B.");
        const hyp = Math.sqrt(a * a + b * b);
        return [
          `Side A      : ${a}`,
          `Side B      : ${b}`,
          `────────────────────────`,
          `Hypotenuse  : ${hyp.toFixed(6)}`,
          `            (c = √(a² + b²))`,
        ].join('\n');
      }
    },
  
    /* 4 ─ Area of Triangle */
    4: {
      name: "Area of Triangle Calculator",
      fields: ["Base", "Height"],
      run([base, h]) {
        base = parseFloat(base); h = parseFloat(h);
        if (isNaN(base) || isNaN(h) || base <= 0 || h <= 0)
          return err("Please enter positive values for base and height.");
        const area = 0.5 * base * h;
        return [
          `Base        : ${base}`,
          `Height      : ${h}`,
          `────────────────────────`,
          `Area        : ${area.toFixed(6)}`,
          `            (A = ½ × b × h)`,
        ].join('\n');
      }
    },
  
    /* 5 ─ Greater Than 10 */
    5: {
      name: "Two Numbers Greater Than 10",
      fields: ["First Number", "Second Number"],
      run([a, b]) {
        a = parseFloat(a); b = parseFloat(b);
        if (isNaN(a) || isNaN(b)) return err("Please enter two valid numbers.");
        const r1 = a > 10 ? `${a} ▶ IS greater than 10` : `${a} ▶ is NOT greater than 10`;
        const r2 = b > 10 ? `${b} ▶ IS greater than 10` : `${b} ▶ is NOT greater than 10`;
        return `${r1}\n${r2}`;
      }
    },
  
    /* 6 ─ Which is Larger */
    6: {
      name: "Which of the Two Numbers is Larger?",
      fields: ["First Number", "Second Number"],
      run([a, b]) {
        a = parseFloat(a); b = parseFloat(b);
        if (isNaN(a) || isNaN(b)) return err("Please enter two valid numbers.");
        if (a > b) return `${a}  >  ${b}\n\n▶ ${a} is LARGER.`;
        if (b > a) return `${b}  >  ${a}\n\n▶ ${b} is LARGER.`;
        return `${a}  =  ${b}\n\n▶ Both numbers are EQUAL.`;
      }
    },
  
    /* 7 ─ Area Calculator Extended */
    7: {
      name: "Area Calculator EXTENDED",
      fields: [
        "Shape  [ circle | rect | triangle ]",
        "Value 1  →  radius / width / base",
        "Value 2  →  height  (rect & triangle only)"
      ],
      run([shape, v1, v2]) {
        const s = (shape || '').toLowerCase().trim();
        const a = parseFloat(v1);
        const b = parseFloat(v2);
  
        if (s === 'circle') {
          if (isNaN(a) || a <= 0) return err("Enter a positive radius for a circle.");
          return [
            `Shape    : Circle`,
            `Radius   : ${a}`,
            `─────────────────────`,
            `Area     : ${(Math.PI * a * a).toFixed(6)}`,
            `         (A = π × r²)`,
          ].join('\n');
        }
  
        if (s === 'rect' || s === 'rectangle') {
          if (isNaN(a) || isNaN(b) || a <= 0 || b <= 0)
            return err("Enter positive width and height for a rectangle.");
          return [
            `Shape    : Rectangle`,
            `Width    : ${a}`,
            `Height   : ${b}`,
            `─────────────────────`,
            `Area     : ${(a * b).toFixed(6)}`,
            `         (A = w × h)`,
          ].join('\n');
        }
  
        if (s === 'triangle') {
          if (isNaN(a) || isNaN(b) || a <= 0 || b <= 0)
            return err("Enter positive base and height for a triangle.");
          return [
            `Shape    : Triangle`,
            `Base     : ${a}`,
            `Height   : ${b}`,
            `─────────────────────`,
            `Area     : ${(0.5 * a * b).toFixed(6)}`,
            `         (A = ½ × b × h)`,
          ].join('\n');
        }
  
        return err("Unknown shape. Type exactly:  circle,  rect,  or  triangle");
      }
    },
  
    /* 8 ─ Sum of 1–100 */
    8: {
      name: "Sum of 1–100",
      fields: [],
      run() {
        let sum = 0;
        const nums = [];
        for (let i = 1; i <= 100; i++) { sum += i; nums.push(i); }
        return [
          `Computing: 1 + 2 + 3 + ... + 100`,
          `────────────────────────────────────`,
          `Sum of 1 to 100 = ${sum}`,
          ``,
          `(Formula: n(n+1)/2 = 100×101/2 = ${100 * 101 / 2})`,
        ].join('\n');
      }
    },
  
    /* 9 ─ Harmonic Series */
    9: {
      name: "Harmonic Series: 1 + 1/2 + … + 1/N",
      fields: ["N  (positive integer)"],
      run([n]) {
        n = parseInt(n);
        if (isNaN(n) || n < 1) return err("N must be a positive integer (1, 2, 3, ...).");
        let sum = 0;
        const parts = [];
        for (let i = 1; i <= n; i++) {
          sum += 1 / i;
          parts.push(i === 1 ? '1' : `1/${i}`);
        }
        const display = parts.length > 6
          ? parts.slice(0, 3).join(' + ') + ' + ... + ' + parts[parts.length - 1]
          : parts.join(' + ');
        return [
          `N         : ${n}`,
          `Series    : ${display}`,
          `────────────────────────────────────`,
          `Sum H(${n}) = ${sum.toFixed(8)}`,
        ].join('\n');
      }
    },
  
    /* 10 ─ 0 to 25 table */
    10: {
      name: "0 to 25: Square, Sq Root, 4th Power, 4th Root",
      fields: [],
      run() {
        const header = `${'N'.padEnd(5)}${'N²'.padEnd(8)}${'√N'.padEnd(12)}${'N⁴'.padEnd(15)}${'⁴√N'.padEnd(12)}`;
        const divider = '─'.repeat(52);
        const rows = [header, divider];
        for (let i = 0; i <= 25; i++) {
          rows.push(
            `${String(i).padEnd(5)}` +
            `${String(i * i).padEnd(8)}` +
            `${Math.sqrt(i).toFixed(5).padEnd(12)}` +
            `${String(Math.pow(i, 4)).padEnd(15)}` +
            `${Math.pow(i, 0.25).toFixed(5)}`
          );
        }
        return rows.join('\n');
      }
    },
  
    /* 11 ─ Sum of Squares */
    11: {
      name: "Sum of Squares from 1 to N",
      fields: ["N  (positive integer)"],
      run([n]) {
        n = parseInt(n);
        if (isNaN(n) || n < 1) return err("N must be a positive integer.");
        let sum = 0;
        const parts = [];
        for (let i = 1; i <= n; i++) { sum += i * i; parts.push(`${i}²`); }
        const display = parts.length > 5
          ? parts.slice(0, 3).join(' + ') + ' + ... + ' + parts[parts.length - 1]
          : parts.join(' + ');
        return [
          `N           : ${n}`,
          `Series      : ${display}`,
          `────────────────────────────────`,
          `Sum of squares = ${sum}`,
          ``,
          `(Formula: n(n+1)(2n+1)/6 = ${n * (n + 1) * (2 * n + 1) / 6})`,
        ].join('\n');
      }
    },
  
    /* 12 ─ Factorial */
    12: {
      name: "Factorial Calculator",
      fields: ["Number  (0 – 170)"],
      run([n]) {
        n = parseInt(n);
        if (isNaN(n) || n < 0)  return err("Please enter a non-negative integer.");
        if (n > 170)             return err("Maximum supported value is 170.");
        let f = BigInt(1);
        for (let i = 2; i <= n; i++) f *= BigInt(i);
        return [
          `n    : ${n}`,
          `────────────────────────────────`,
          `${n}! = ${f.toString()}`,
        ].join('\n');
      }
    },
  
    /* 13 ─ Perfect Numbers */
    13: {
      name: "Find the 1st Three Perfect Numbers",
      fields: [],
      run() {
        const found = [];
        let n = 2;
        while (found.length < 3) {
          let divSum = 1;
          for (let i = 2; i <= Math.sqrt(n); i++) {
            if (n % i === 0) {
              divSum += i;
              if (i !== n / i) divSum += n / i;
            }
          }
          if (divSum === n) found.push(n);
          n++;
        }
        const lines = [
          `A perfect number = sum of its proper divisors.`,
          `────────────────────────────────────────────────`,
        ];
        found.forEach((p, i) => {
          // Show divisors
          const divs = [];
          for (let d = 1; d < p; d++) if (p % d === 0) divs.push(d);
          lines.push(`${i + 1}. ${p}   (divisors: ${divs.join(' + ')} = ${p})`);
        });
        return lines.join('\n');
      }
    },
  
    /* 14 ─ Integer solutions */
    14: {
      name: "Integer Solutions: 4x + 3y − 9z = 5",
      fields: ["Search range  (integer, e.g. 5)"],
      run([r]) {
        r = parseInt(r);
        if (isNaN(r) || r < 1) return err("Enter a positive integer for the search range (try 5).");
        r = Math.min(r, 12); // cap to avoid huge output
        const sols = [];
        for (let x = -r; x <= r; x++)
          for (let y = -r; y <= r; y++)
            for (let z = -r; z <= r; z++)
              if (4 * x + 3 * y - 9 * z === 5)
                sols.push(`x=${String(x).padStart(3)},  y=${String(y).padStart(3)},  z=${String(z).padStart(3)}`);
  
        if (!sols.length) return `No integer solutions found in range −${r} to ${r}.`;
        const shown = sols.slice(0, 30);
        const extra = sols.length > 30 ? `\n... and ${sols.length - 30} more solutions` : '';
        return [
          `Equation : 4x + 3y − 9z = 5`,
          `Range    : −${r} ≤ x, y, z ≤ ${r}`,
          `Total    : ${sols.length} solution(s)`,
          `────────────────────────────────────`,
          ...shown,
          extra,
        ].join('\n');
      }
    },
  
    /* 15 ─ e^x */
    15: {
      name: "e^x Calculator",
      fields: ["Exponent  x"],
      run([x]) {
        x = parseFloat(x);
        if (isNaN(x)) return err("Please enter a valid number for x.");
        const result = Math.exp(x);
        return [
          `x      : ${x}`,
          `────────────────────────────────`,
          `e^${x} = ${result.toFixed(10)}`,
          ``,
          `(e ≈ 2.71828182845904523536...)`,
        ].join('\n');
      }
    },
  
    /* 16 ─ Circle inside Square */
    16: {
      name: "Area of Circle Inside a Square",
      fields: ["Side Length of Square"],
      run([s]) {
        s = parseFloat(s);
        if (isNaN(s) || s <= 0) return err("Please enter a positive side length.");
        const r = s / 2;
        const circleArea = Math.PI * r * r;
        const squareArea = s * s;
        const remaining  = squareArea - circleArea;
        return [
          `Square side    : ${s}`,
          `Circle radius  : ${r}  (= side / 2)`,
          `────────────────────────────────────`,
          `Square area    : ${squareArea.toFixed(6)}`,
          `Circle area    : ${circleArea.toFixed(6)}`,
          `Remaining area : ${remaining.toFixed(6)}`,
          `Coverage       : ${((circleArea / squareArea) * 100).toFixed(2)}% of square`,
        ].join('\n');
      }
    },
  
    /* 17 ─ Circle area & circumference */
    17: {
      name: "Area and Circumference of Any Circle",
      fields: ["Radius"],
      run([r]) {
        r = parseFloat(r);
        if (isNaN(r) || r <= 0) return err("Please enter a positive radius.");
        return [
          `Radius         : ${r}`,
          `Diameter       : ${(2 * r).toFixed(6)}`,
          `────────────────────────────────────`,
          `Area           : ${(Math.PI * r * r).toFixed(6)}   (A = π r²)`,
          `Circumference  : ${(2 * Math.PI * r).toFixed(6)}   (C = 2πr)`,
        ].join('\n');
      }
    },
  
    /* 18 ─ Average, Min, Max */
    18: {
      name: "Average, Smallest and Largest in an Array",
      fields: ["Numbers  (comma-separated,  e.g.  4, 9, 2, 7, 5)"],
      run([input]) {
        if (!input || !input.trim()) return err("Please enter numbers separated by commas.");
        const arr = input.split(',')
          .map(s => parseFloat(s.trim()))
          .filter(n => !isNaN(n));
        if (!arr.length) return err("No valid numbers found. Use commas to separate them.");
        const sum = arr.reduce((a, b) => a + b, 0);
        const avg = sum / arr.length;
        const min = Math.min(...arr);
        const max = Math.max(...arr);
        return [
          `Input    : ${arr.join(', ')}`,
          `Count    : ${arr.length}`,
          `────────────────────────────────────`,
          `Sum      : ${sum}`,
          `Average  : ${avg.toFixed(4)}`,
          `Smallest : ${min}`,
          `Largest  : ${max}`,
        ].join('\n');
      }
    },
  
    /* 19 ─ Reverse numbers */
    19: {
      name: "Reverse 10 Input Numbers",
      fields: ["Numbers (comma-separated, up to 10)"],
      run([input]) {
        if (!input || !input.trim()) return err("Please enter numbers separated by commas.");
        const arr = input.split(',')
          .map(s => s.trim())
          .filter(Boolean)
          .slice(0, 10);
        if (!arr.length) return err("No valid numbers found.");
        const rev = [...arr].reverse();
        return [
          `Count    : ${arr.length} number(s)`,
          `────────────────────────────────────`,
          `Original : ${arr.join(', ')}`,
          `Reversed : ${rev.join(', ')}`,
        ].join('\n');
      }
    },
  
  }; // end PROGRAMS
  
  
  // ══════════════════════════════════════════════════════════════
  //  HELPERS
  // ══════════════════════════════════════════════════════════════
  
  function err(msg) {
    return '__ERR__' + msg;
  }
  
  
  // ══════════════════════════════════════════════════════════════
  //  DOM REFS
  // ══════════════════════════════════════════════════════════════
  
  const progSel    = document.getElementById('prog');
  const inputsDiv  = document.getElementById('inputs');
  const btnRow     = document.getElementById('btn-row');
  const outBox     = document.getElementById('out-box');
  const outEl      = document.getElementById('out');
  const outStatus  = document.getElementById('out-status');
  const footerProg = document.getElementById('footer-prog');
  
  
  // ══════════════════════════════════════════════════════════════
  //  SELECT → BUILD INPUTS
  // ══════════════════════════════════════════════════════════════
  
  progSel.addEventListener('change', () => {
    const id = progSel.value;
    clearOutput();
    inputsDiv.innerHTML = '';
  
    if (!id) {
      btnRow.classList.add('hidden');
      footerProg.textContent = 'NO PROGRAM SELECTED';
      return;
    }
  
    const prog = PROGRAMS[id];
    footerProg.textContent = `PROGRAM ${String(id).padStart(2, '0')} LOADED`;
  
    // Build fields
    prog.fields.forEach((label, i) => {
      const wrap = document.createElement('div');
      wrap.className = 'field-block';
      wrap.innerHTML = `
        <label>// INPUT ${i + 1}:  ${label.toUpperCase()}</label>
        <input id="f${i}" type="text" placeholder="Enter value…" autocomplete="off" spellcheck="false"/>
      `;
      inputsDiv.appendChild(wrap);
    });
  
    btnRow.classList.remove('hidden');
  
    // Auto-run programs with no input
    if (prog.fields.length === 0) {
      runCalc();
    } else {
      document.getElementById('f0')?.focus();
    }
  });
  
  
  // ══════════════════════════════════════════════════════════════
  //  RUN
  // ══════════════════════════════════════════════════════════════
  
  function runCalc() {
    const id = progSel.value;
    if (!id) return;
  
    const prog   = PROGRAMS[id];
    const values = prog.fields.map((_, i) => (document.getElementById('f' + i)?.value ?? '').trim());
  
    let result = '';
    try {
      result = prog.run(values);
    } catch (e) {
      result = '__ERR__Unexpected error: ' + e.message;
    }
  
    outBox.classList.remove('hidden');
  
    if (result.startsWith('__ERR__')) {
      outEl.textContent      = '⚠  ' + result.slice(7);
      outEl.className        = 'err-text';
      outStatus.textContent  = '● ERROR';
      outStatus.className    = 'status-err';
    } else {
      outEl.textContent      = result;
      outEl.className        = '';
      outStatus.textContent  = '● OK';
      outStatus.className    = 'status-ok';
    }
  }
  
  
  // ══════════════════════════════════════════════════════════════
  //  CLEAR
  // ══════════════════════════════════════════════════════════════
  
  function clearAll() {
    clearOutput();
    // Also clear all input fields
    inputsDiv.querySelectorAll('input').forEach(inp => inp.value = '');
    inputsDiv.querySelector('input')?.focus();
  }
  
  function clearOutput() {
    outBox.classList.add('hidden');
    outEl.textContent     = '';
    outEl.className       = '';
    outStatus.textContent = '● OK';
    outStatus.className   = 'status-ok';
  }
  
  
  // ══════════════════════════════════════════════════════════════
  //  KEYBOARD SHORTCUTS
  // ══════════════════════════════════════════════════════════════
  
  document.addEventListener('keydown', e => {
    if (e.key === 'Enter')  runCalc();
    if (e.key === 'Escape') {
      progSel.value = '';
      progSel.dispatchEvent(new Event('change'));
    }
  });
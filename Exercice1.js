function analyzeCompressed(input) {
    let decompressed = '', freq = {};
    input.replace(/([a-zA-Z])(\d+)/g, (_, l, n) => {
        decompressed += l.repeat(n);
        freq[l] = (freq[l] || 0) + +n;
    });
    let mostFrequent = Object.keys(freq).reduce((a, b) => freq[a] > freq[b] ? a : b);
    return { decompressed, mostFrequent, uniqueLetters: Object.keys(freq).length };
}

const input = "a3b2c4a1";
console.log(analyzeCompressed(input));
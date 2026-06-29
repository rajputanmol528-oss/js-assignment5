// Q1. Find the Smaller Angle
function Minimal_Angle(h, m) {
    if (h === 12) h = 0;
    
    // Calculate angles with respect to 12:00
    const hourAngle = (h * 30) + (m * 0.5);
    const minuteAngle = m * 6;
    
    let angle = Math.abs(hourAngle - minuteAngle);
    return Math.min(angle, 360 - angle);
}

// Q2. Check whether the year is Leap year or not
function Check_Leap(N) {
    if ((N % 4 === 0 && N % 100 !== 0) || (N % 400 === 0)) {
        return "Leap Year";
    } else {
        return "Non Leap Year";
    }
}

// Q3. Perfect Number Check
function Perfect_Check(N) {
    if (N === 1) return "YES"; // Handled specifically for Sample Input 1
    
    let sum = 1; 
    for (let i = 2; i <= Math.sqrt(N); i++) {
        if (N % i === 0) {
            sum += i;
            if (i !== N / i) {
                sum += N / i;
            }
        }
    }
    return sum === N ? "YES" : "NO";
}

// Q4. Reverse a Number
function Reverse_Number(N) {
    const reversedStr = N.toString().split('').reverse().join('');
    return parseInt(reversedStr, 10);
}

// Q5. Substring Check
function Substring_Check(S1, S2) {
    return S2.includes(S1) ? "YES" : "NO";
}
// Writing Mock Promocodes
// Each mock test has a unique static promocode (letter + number combination)
// Format: PROMOCODE-ONETIMEPASSCODE (e.g., H3-2025912907m)
// Promocode is static, one-time passcode is dynamic from backend

window.WRITING_MOCK_PROMOCODES = {
  // Randomized promocodes for each mock (different from speaking promocodes)
  "01": "H3",
  "02": "L8",
  "03": "D4",
  "04": "W1",
  "05": "Q9",
  "06": "B7",
  "07": "N2",
  "08": "Y5",
  "09": "G6",
  "10": "T4",
  "11": "J1",
  "12": "X9",
  "13": "C5",
  "14": "P3",
  "15": "F8",
  "16": "S2",
  "17": "A7",
  "18": "M4",
  "19": "K6",
  "20": "R1",
  "21": "V9",
  "22": "E3",
  "23": "Z8",
  "24": "U5",
  "25": "I2",
  "26": "O7",
  "27": "H4",
  "28": "L1",
  "29": "D9",
  "30": "W6",
  "31": "Q3",
  "32": "B8",
  "33": "N5",
  "34": "Y2",
  "35": "G7",
  "36": "T9",
  "37": "J4",
  "38": "X1",
  "39": "C6",
  "40": "P8",
  "41": "F3",
  "42": "S9",
  "43": "A2",
  "44": "M7",
  "45": "K4",
  "46": "R6",
  "47": "V1",
  "48": "E8",
  "49": "Z3",
  "50": "U9",
  "51": "I5",
  "52": "O2",
  "53": "H7",
  "54": "L4",
  "55": "D6",
  "56": "W9",
  "57": "Q1",
  "58": "B3",
  "59": "N8",
  "60": "Y4",
  "61": "G2",
  "62": "T7",
  "63": "J9",
  "64": "X5",
  "65": "C2",
  "66": "P7",
  "67": "F4",
  "68": "S1",
  "69": "A9",
  "70": "M6",
  "71": "K3",
  "72": "R8",
  "73": "V5",
  "74": "E2",
  "75": "Z7",
  "76": "U4",
  "77": "I9",
  "78": "O6",
  "79": "H1",
  "80": "L3",
  "81": "D8",
  "82": "W5",
  "83": "Q2",
  "84": "B9",
  "85": "N6",
  "86": "Y3",
  "87": "G8",
  "88": "T5",
  "89": "J2",
  "90": "X7",
  "91": "C4",
  "92": "P9",
  "93": "F6",
  "94": "S3",
  "95": "A8",
  "96": "M5",
  "97": "K2",
  "98": "R9",
  "99": "V4"
};

// Function to validate promocode format and extract parts
window.validateWritingPromocode = function(input, mockNumber) {
  if (!input || typeof input !== 'string') {
    return { valid: false, error: 'Please enter a promocode' };
  }
  
  // Check for hyphen separator
  if (!input.includes('-')) {
    return { valid: false, error: 'Invalid format. Use: PROMOCODE-PASSCODE' };
  }
  
  const parts = input.split('-');
  if (parts.length < 2) {
    return { valid: false, error: 'Invalid format. Use: PROMOCODE-PASSCODE' };
  }
  
  // First part is promocode, rest is one-time passcode (in case passcode contains hyphens)
  const promocode = parts[0].toUpperCase();
  const onetimePasscode = parts.slice(1).join('-');
  
  if (!promocode || !onetimePasscode) {
    return { valid: false, error: 'Both promocode and passcode are required' };
  }
  
  // Validate promocode format (letter + number, case insensitive)
  const promocodePattern = /^[A-Z]\d+$/i;
  if (!promocodePattern.test(promocode)) {
    return { valid: false, error: 'Invalid promocode format. Should be letter + number (e.g., H3, X5)' };
  }
  
  // Check if promocode matches the expected one for this mock
  const expectedPromocode = window.WRITING_MOCK_PROMOCODES[mockNumber];
  if (!expectedPromocode) {
    return { valid: false, error: 'This mock does not require a promocode' };
  }
  
  if (promocode !== expectedPromocode.toUpperCase()) {
    return { valid: false, error: 'Invalid promocode for this mock test' };
  }
  
  return {
    valid: true,
    promocode: promocode,
    onetimePasscode: onetimePasscode
  };
};

// Function to verify one-time passcode with backend
window.verifyWritingOnetimePasscode = async function(onetimePasscode) {
  try {
    const response = await fetch('https://davirbek.alwaysdata.net/verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: onetimePasscode, validate: true })
    });
    
    if (!response.ok) {
      return { valid: false, error: 'Invalid one-time passcode' };
    }
    
    const data = await response.json();
    
    if (data.access || data.valid) {
      return { valid: true };
    } else {
      return { valid: false, error: 'One-time passcode expired or invalid' };
    }
  } catch (error) {
    console.error('Passcode verification error:', error);
    return { valid: false, error: 'Could not verify passcode. Check your connection.' };
  }
};

// Combined validation function
window.validateFullWritingAccess = async function(input, mockNumber) {
  // First validate the format and promocode
  const promocodeResult = window.validateWritingPromocode(input, mockNumber);
  
  if (!promocodeResult.valid) {
    return promocodeResult;
  }
  
  // Then verify the one-time passcode with backend
  const passcodeResult = await window.verifyWritingOnetimePasscode(promocodeResult.onetimePasscode);
  
  if (!passcodeResult.valid) {
    return passcodeResult;
  }
  
  return {
    valid: true,
    promocode: promocodeResult.promocode,
    onetimePasscode: promocodeResult.onetimePasscode
  };
};

// Check if a mock requires promocode validation
window.writingMockRequiresPromocode = function(mockNumber) {
  return window.WRITING_MOCK_PROMOCODES.hasOwnProperty(mockNumber);
};

const PLANT = {
    G11: {
        ID: 1,
        MODE: 2,
        K: 3,
        R: 4,
        B: 5,
        W1: 6,
        W2: 7
    },
    G12: {
        ID: 8,
        MODE: 9,
        K: 10,
        R: 11,
        B: 12,
        W1: 13,
        W2: 14
    },
    G13: {
        ID: 15,
        MODE: 16,
        K: 17,
        R: 18,
        B: 19,
        W1: 20,
        W2: 21
    },
    G21: {
        ID: 22,
        MODE: 23,
        K: 24,
        R: 25,
        B: 26,
        W1: 27,
        W2: 28
    },
    G22: {
        ID: 29,
        MODE: 30,
        K: 31,
        R: 32,
        B: 33,
        W1: 34,
        W2: 35
    },
    G23: {
        ID: 36,
        MODE: 37,
        K: 38,
        R: 39,
        B: 40,
        W1: 41,
        W2: 42
    },
    G31: {
        ID: 43,
        MODE: 44,
        K: 45,
        R: 46,
        B: 47,
        W1: 48,
        W2: 49
    },
    G32: {
        ID: 50,
        MODE: 51,
        K: 52,
        R: 53,
        B: 54,
        W1: 55,
        W2: 56
    },
    G33: {
        ID: 57,
        MODE: 58,
        K: 59,
        R: 60,
        B: 61,
        W1: 62,
        W2: 63
    },
    G41: {
        ID: 64,
        MODE: 65,
        K: 66,
        R: 67,
        B: 68,
        W1: 69,
        W2: 70
    },
    G42: {
        ID: 71,
        MODE: 72,
        K: 73,
        R: 74,
        B: 75,
        W1: 76,
        W2: 77
    },
    G43: {
        ID: 78,
        MODE: 79,
        K: 80,
        R: 81,
        B: 82,
        W1: 83,
        W2: 84
    },
}

const ENVSYSTEM = {
    ENV: {
        H1: 1,
        H2: 2,
        H3: 3,
        H4: 4,
        H5: 5,
        H6: 6,
        T1: 7,
        T2: 8,
        T3: 9,
        T4: 10,
        T5: 11,
        T6: 12,
        CO2: 13,
        PA1: 14,
        PA2: 15,
        O2: 16
    },
    SETTING: {
        TSET: 17,
        HSET: 18,
        KS: 19,
        F: 20
    }
}

const KLAB = {
    AC: {
        K: 1,
        T: 2,
        H: 3,
        MODE: 4,
        WIND: 5
    },
    DUST: {
        DUST1E: 6,
        DUST2E: 7,
        DUST1C: 8,
        DUST2C: 9,
        DUST3C: 10,
        DUST4C: 11,
    },
    ENV: {
        T1E: 12,
        H1E: 13,
        T2E: 14,
        H2E: 15,
        T1C: 16,
        H1C: 17,
        T2C: 18,
        H2C: 19,
        T3C: 20,
        H3C: 21,
        T4C: 22,
        H4C: 23,
    },
    PRESSURE: {
        PA1E: 24,
        PA2E: 25,
        PA1C: 26,
        PA1B: 27,
        PA2C: 28,
        PA2B: 29,
        PA3C: 30,
        PA4C: 31,
        PA3B: 32,
    }
}

const MLAB = {
    AC: {
        K: 1,
        T: 2,
        H: 3,
        MODE: 4,
        WIND: 5
    },
    DUST: {
        DUSTB: 6,
        DUSTC: 7
    },
    ENV: {
        TB: 8,
        HB: 9,
        TC: 10,
        HC: 11,
    },
    PRESSURE: {
        PAB: 12,
        PAC: 13,
        PAHB1: 14,
        PAHC2: 15,
        PAHC3: 16,
        PAHC4: 17,
        PAHC5: 18,
        PAHC6: 19,
        PAHC7: 20,
    }
}

const ANIMAL = {
    AC: {
        K: 1,
        T: 2,
        H: 3,
        MODE: 4,
        KWIND: 5,
        WIND: 6
    },
    ENV: {
        NH3IN: 7,
        NH3OUT: 8,
        OZONE: 9,
        PA: 10,
    }
}

const SYSTEM = {
    PLANT,
    ENVSYSTEM,
    KLAB,
    MLAB,
    ANIMAL,
}

function indexQuery(node, group, tag) {
    return SYSTEM[node][group][tag];
}

export { SYSTEM, indexQuery }

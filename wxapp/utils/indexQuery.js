const PLANT = {
    G11: {
        ID: 1,
        MODE: 2,
        K: 3,
        R: 4,
        B: 5,
        W: 6
    },
    G12: {
        ID: 7,
        MODE: 8,
        K: 9,
        R: 10,
        B: 11,
        W: 12
    },
    G13: {
        ID: 13,
        MODE: 14,
        K: 15,
        R: 16,
        B: 17,
        W: 18
    },
    G21: {
        ID: 19,
        MODE: 20,
        K: 21,
        R: 22,
        B: 23,
        W: 24
    },
    G22: {
        ID: 25,
        MODE: 26,
        K: 27,
        R: 28,
        B: 29,
        W: 30
    },
    G23: {
        ID: 31,
        MODE: 32,
        K: 33,
        R: 34,
        B: 35,
        W: 36
    },
    G31: {
        ID: 37,
        MODE: 38,
        K: 39,
        R: 40,
        B: 41,
        W: 42
    },
    G32: {
        ID: 43,
        MODE: 44,
        K: 45,
        R: 46,
        B: 47,
        W: 48
    },
    G33: {
        ID: 49,
        MODE: 50,
        K: 51,
        R: 52,
        B: 53,
        W: 54
    },
    G41: {
        ID: 55,
        MODE: 56,
        K: 57,
        R: 58,
        B: 59,
        W: 60
    },
    G42: {
        ID: 61,
        MODE: 62,
        K: 63,
        R: 64,
        B: 65,
        W: 66
    },
    G43: {
        ID: 67,
        MODE: 68,
        K: 69,
        R: 70,
        B: 71,
        W: 72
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

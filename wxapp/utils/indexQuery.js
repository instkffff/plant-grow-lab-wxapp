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
        ID: 6,
        MODE: 7,
        K: 8,
        R: 9,
        B: 10,
        W: 11
    },
    G13: {
        ID: 12,
        MODE: 13,
        K: 14,
        R: 15,
        B: 16,
        W: 17
    },
    G21: {
        ID: 18,
        MODE: 19,
        K: 20,
        R: 21,
        B: 22,
        W: 23
    },
    G22: {
        ID: 24,
        MODE: 25,
        K: 26,
        R: 27,
        B: 28,
        W: 29
    },
    G23: {
        ID: 30,
        MODE: 31,
        K: 32,
        R: 33,
        B: 34,
        W: 35
    },
    G31: {
        ID: 36,
        MODE: 37,
        K: 38,
        R: 39,
        B: 40,
        W: 41
    },
    G32: {
        ID: 42,
        MODE: 43,
        K: 44,
        R: 45,
        B: 46,
        W: 47
    },
    G33: {
        ID: 48,
        MODE: 49,
        K: 50,
        R: 51,
        B: 52,
        W: 53
    },
    G41: {
        ID: 54,
        MODE: 55,
        K: 56,
        R: 57,
        B: 58,
        W: 59
    },
    G42: {
        ID: 60,
        MODE: 61,
        K: 62,
        R: 63,
        B: 64,
        W: 65
    },
    G43: {
        ID: 66,
        MODE: 67,
        K: 68,
        R: 69,
        B: 70,
        W: 71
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
    KLAB,
    MLAB,
    ANIMAL,
}

function indexQuery(node, group, tag) {
    return SYSTEM[node][group][tag];
}

/* console.log(indexQuery('KLAB', 'AC', 'K')); */

export { SYSTEM, indexQuery }

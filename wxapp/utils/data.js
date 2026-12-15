function generatePlants() {
    const result = {};
    for (let row = 1; row <= 4; row++) {
        for (let col = 1; col <= 3; col++) {
            result[`G${row}${col}`] = {
                ID: '0',
                MODE: '0',
                K: '0',
                R: '0',
                B: '0',
                W1: '0',
                W2: '0',
            };
        }
    }
    return result;
}

const PLANT = generatePlants();


const ENVSYSTEM = {
    ENV: {
        H1: '',
        H2: '',
        H3: '',
        H4: '',
        H5: '',
        H6: '',
        T1: '',
        T2: '',
        T3: '',
        T4: '',
        T5: '',
        T6: '',
        CO2: '',
        PA1: '',
        PA2: '',
        O2: ''
    },
    SETTING: {
        TSET: '',
        HSET: '',
        KS: '',
        F: ''
    }
}

const ANIMAL = {
    AC: {
        K: '',
        T: '',
        H: '',
        MODE: '',
        KWIND: '',
        WIND: ''
    },
    ENV: {
        NH3IN: '',
        NH3OUT: '',
        OZONE: '',
        PA: '',
    }
}

const KLAB = {
    AC: {
        K: '',
        T: '',
        H: '',
        MODE: '',
        WIND: ''
    },
    DUST: {
        DUST1E: '',
        DUST2E: '',
        DUST1C: '',
        DUST2C: '',
        DUST3C: '',
        DUST4C: '',
    },
    ENV: {
        T1E: '',
        H1E: '',
        T2E: '',
        H2E: '',
        T1C: '',
        H1C: '',
        T2C: '',
        H2C: '',
        T3C: '',
        H3C: '',
        T4C: '',
        H4C: '',
    },
    PRESSURE: {
        PA1E: '',
        PA2E: '',
        PA1C: '',
        PA1B: '',
        PA2C: '',
        PA2B: '',
        PA3C: '',
        PA4C: '',
        PA3B: '',
    }
}

const MLAB = {
    AC: {
        K: '',
        T: '',
        H: '',
        MODE: '',
        WIND: ''
    },
    DUST: {
        DUSTB: '',
        DUSTC: ''
    },
    ENV: {
        TB: '',
        HB: '',
        TC: '',
        HC: ''
    },
    PRESSURE: {
        PAB: '',
        PAC: '',
        PAHB1: '',
        PAHC2: '',
        PAHC3: '',
        PAHC4: '',
        PAHC5: '',
        PAHC6: '',
        PAHC7: '',
    }
}

const PLANT_index = [
    ['G11', 'ID'], ['G11', 'MODE'], ['G11', 'K'], ['G11', 'R'], ['G11', 'B'], ['G11', 'W1'], ['G11', 'W2'],
    ['G12', 'ID'], ['G12', 'MODE'], ['G12', 'K'], ['G12', 'R'], ['G12', 'B'], ['G12', 'W1'], ['G12', 'W2'],
    ['G13', 'ID'], ['G13', 'MODE'], ['G13', 'K'], ['G13', 'R'], ['G13', 'B'], ['G13', 'W1'], ['G13', 'W2'],
    ['G21', 'ID'], ['G21', 'MODE'], ['G21', 'K'], ['G21', 'R'], ['G21', 'B'], ['G21', 'W1'], ['G21', 'W2'],
    ['G22', 'ID'], ['G22', 'MODE'], ['G22', 'K'], ['G22', 'R'], ['G22', 'B'], ['G22', 'W1'], ['G22', 'W2'],
    ['G23', 'ID'], ['G23', 'MODE'], ['G23', 'K'], ['G23', 'R'], ['G23', 'B'], ['G23', 'W1'], ['G23', 'W2'],
    ['G31', 'ID'], ['G31', 'MODE'], ['G31', 'K'], ['G31', 'R'], ['G31', 'B'], ['G31', 'W1'], ['G31', 'W2'],
    ['G32', 'ID'], ['G32', 'MODE'], ['G32', 'K'], ['G32', 'R'], ['G32', 'B'], ['G32', 'W1'], ['G32', 'W2'],
    ['G33', 'ID'], ['G33', 'MODE'], ['G33', 'K'], ['G33', 'R'], ['G33', 'B'], ['G33', 'W1'], ['G33', 'W2'],
    ['G41', 'ID'], ['G41', 'MODE'], ['G41', 'K'], ['G41', 'R'], ['G41', 'B'], ['G41', 'W1'], ['G41', 'W2'],
    ['G42', 'ID'], ['G42', 'MODE'], ['G42', 'K'], ['G42', 'R'], ['G42', 'B'], ['G42', 'W1'], ['G42', 'W2'],
    ['G43', 'ID'], ['G43', 'MODE'], ['G43', 'K'], ['G43', 'R'], ['G43', 'B'], ['G43', 'W1'], ['G43', 'W2'],
]

const ENVSYSTEM_index = [
    ['ENV', 'H1'], ['ENV', 'H2'], ['ENV', 'H3'], ['ENV', 'H4'], ['ENV', 'H5'], ['ENV', 'H6'],
    ['ENV', 'T1'], ['ENV', 'T2'], ['ENV', 'T3'], ['ENV', 'T4'], ['ENV', 'T5'], ['ENV', 'T6'],
    ['ENV', 'CO2'], ['ENV', 'PA1'], ['ENV', 'PA2'], ['ENV', 'O2'],
    ['SETTING', 'TSET'], ['SETTING', 'HSET'], ['SETTING', 'KS'], ['SETTING', 'F'],
]

const ANIMAL_index = [
    ['AC', 'K'], ['AC', 'T'], ['AC', 'H'], ['AC', 'MODE'], ['AC', 'KWIND'], ['AC', 'WIND'],
    ['ENV', 'NH3IN'], ['ENV', 'NH3OUT'], ['ENV', 'OZONE'], ['ENV', 'PA'],
]

const KLAB_index = [
    ['AC', 'K'], ['AC', 'T'], ['AC', 'H'], ['AC', 'MODE'], ['AC', 'WIND'],
    ['DUST', 'DUST1E'], ['DUST', 'DUST2E'], ['DUST', 'DUST1C'], ['DUST', 'DUST2C'], ['DUST', 'DUST3C'], ['DUST', 'DUST4C'],
    ['ENV', 'T1E'], ['ENV', 'H1E'], ['ENV', 'T2E'], ['ENV', 'H2E'],
    ['ENV', 'T1C'], ['ENV', 'H1C'], ['ENV', 'T2C'], ['ENV', 'H2C'],
    ['ENV', 'T3C'], ['ENV', 'H3C'], ['ENV', 'T4C'], ['ENV', 'H4C'],
    ['PRESSURE', 'PA1E'], ['PRESSURE', 'PA2E'], ['PRESSURE', 'PA1C'], ['PRESSURE', 'PA1B'],
    ['PRESSURE', 'PA2C'], ['PRESSURE', 'PA2B'], ['PRESSURE', 'PA3C'], ['PRESSURE', 'PA4C'],
    ['PRESSURE', 'PA3B'],
]

const MLAB_index = [
    ['AC', 'K'], ['AC', 'T'], ['AC', 'H'], ['AC', 'MODE'], ['AC', 'WIND'],
    ['DUST', 'DUSTB'], ['DUST', 'DUSTC'],
    ['ENV', 'TB'], ['ENV', 'HB'], ['ENV', 'TC'], ['ENV', 'HC'],
    ['PRESSURE', 'PAB'], ['PRESSURE', 'PAC'],
    ['PRESSURE', 'PAHB1'], ['PRESSURE', 'PAHC2'], ['PRESSURE', 'PAHC3'], ['PRESSURE', 'PAHC4'],
    ['PRESSURE', 'PAHC5'], ['PRESSURE', 'PAHC6'], ['PRESSURE', 'PAHC7'],
]

export {
    PLANT,
    ENVSYSTEM,
    ANIMAL,
    KLAB,
    MLAB,
    PLANT_index,
    ENVSYSTEM_index,
    ANIMAL_index,
    KLAB_index,
    MLAB_index
}
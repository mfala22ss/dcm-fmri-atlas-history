// Region centres as published. ATT and AUD: Friston, Harrison and Penny 2003 (Talairach). DMN: the SPM manual's
// spectral DCM example (MNI). All in millimetres: x left to right, y back to front, z bottom to top.
export const ATT = { V1: [6, -84, -6], V5: [45, -81, 5], SPC: [18, -57, 66], IFG: [54, 18, 30] };
export const AUD = { A1: [-50, -26, 8], A2: [-64, -18, 2], WA: [-56, -48, 6] };
export const DMN = { PCC: [0, -52, 26], mPFC: [3, 54, -2], LIPC: [-50, -63, 32], RIPC: [48, -69, 35] };
export const nodesOf = (set, extra = {}) => Object.entries(set).map(([id, p]) => ({ id, p, ...extra }));

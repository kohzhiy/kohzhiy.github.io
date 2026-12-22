import type { FlowerConfig } from "../types/flower";
import { createSakuraPath } from "../math/sakura";

export const sakuraConfig: FlowerConfig = {
    createPath: createSakuraPath,

    primaryColor: '--antique-rose',
    secondaryColor: '--dusty-rose',

    scale: 300,
    layers: 16,
    scaleStep: 0.045,
    rotationStep: 0.055,

    breathingAmplitude: 0.025,
    breathingSpeed: 0.7,
    rotationAmplitude: 0.030,
    rotationSpeed: 0.6,
    phaseShift: 0.15,

    mouseRotationStrength: 0.20,
    mouseSpacingStrength: 0.004,
    smoothingSpeed: 4
}
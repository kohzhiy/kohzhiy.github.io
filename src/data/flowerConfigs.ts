import type { FlowerConfig } from "../types/flower";
import { createSakuraPath } from "../math/sakura";
import { createHibiscusPath } from "../math/hibiscus";
import type { FlowerType } from "./languages";
import { createBluebellPath } from "../math/bluebell";
import { createOrchidPath } from "../math/orchid";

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

export const hibiscusConfig: FlowerConfig = {
    createPath: createHibiscusPath,

    primaryColor: '--deep-rose',
    secondaryColor: '--antique-rose',

    scale: 300,
    layers: 3,
    scaleStep: 0.04,
    rotationStep: 0.015,

    breathingAmplitude: 0.03,
    breathingSpeed: 0.65,
    rotationAmplitude: 0.025,
    rotationSpeed: 0.5,
    phaseShift: 0.2,

    mouseRotationStrength: 0.20,
    mouseSpacingStrength: 0.004,
    smoothingSpeed: 4
}

export const bluebellConfig: FlowerConfig = {
    createPath: createBluebellPath,

    primaryColor: '--faded-denim',
    secondaryColor: '--sky-mist',

    scale: 280,
    layers: 3,
    scaleStep: 0.04,
    rotationStep: 0.015,

    breathingAmplitude: 0.03,
    breathingSpeed: 0.65,
    rotationAmplitude: 0.025,
    rotationSpeed: 0.5,
    phaseShift: 0.2,

    mouseRotationStrength: 0.20,
    mouseSpacingStrength: 0.004,
    smoothingSpeed: 4,

    baseRotation: Math.PI / 10
}

export const orchidConfig: FlowerConfig = {
    createPath: createOrchidPath,

    primaryColor: '--muted-rose',
    secondaryColor: '--almond-milk',

    scale: 300,
    layers: 7,
    scaleStep: 0.04,
    rotationStep: 0.015,

    breathingAmplitude: 0.03,
    breathingSpeed: 0.65,
    rotationAmplitude: 0.025,
    rotationSpeed: 0.5,
    phaseShift: 0.2,

    mouseRotationStrength: 0.20,
    mouseSpacingStrength: 0.004,
    smoothingSpeed: 4,
}


export const flowerConfigs: Partial<Record<FlowerType, FlowerConfig>> = {
    sakura: sakuraConfig,
    hibiscus: hibiscusConfig,
    bluebell: bluebellConfig,
    orchid: orchidConfig,
}
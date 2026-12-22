export interface FlowerConfig {
    // math geometry
    createPath: (scale: number) => Path2D

    // appearance 
    primaryColor: string
    secondaryColor: string

    // flower configuration
    scale: number
    layers: number
    scaleStep: number
    rotationStep: number

    // animation
    breathingAmplitude: number
    breathingSpeed: number
    rotationAmplitude: number
    rotationSpeed: number
    phaseShift: number

    // mouse interaction 
    mouseRotationStrength: number
    mouseSpacingStrength: number
    smoothingSpeed: number 

    baseRotation?: number
}
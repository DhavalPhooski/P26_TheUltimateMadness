import * as PIXI from 'pixi.js';
import { Resources } from '../ResourceManager';

export class FullWaterMill extends PIXI.Container {
    constructor() {
        super();

        // 1. BASE (Static)
        // Coords: x=831, y=875, w=699, h=949
        const baseTex = Resources.getSubTexture('spritesheet', 0, 875, 831, 949);
        this.baseSprite = new PIXI.Sprite(baseTex);
        this.baseSprite.zIndex= 5;
        
        // Anchor at bottom-center (0.5, 1.0)
        this.baseSprite.anchor.set(0.5, 1);
        this.baseSprite.x = 0;
        this.baseSprite.y = 0;

        // 2. WINGS (Rotating)
        // Coords: x=0, y=425, w=470, h=450
        const innerWheel = Resources.getSubTexture('spritesheet', 1530, 425,570, 450);
        this.innerWheelSprite = new PIXI.Sprite(innerWheel);
        this.innerWheelSprite.scale.set(1);
        this.baseSprite.zIndex= 4;
        
        // Anchor at center (0.5, 0.5) for rotation
        this.innerWheelSprite.anchor.set(0.5);
        this.innerWheelSprite.x = -130;
        this.innerWheelSprite.y =-350; // Adjust this to match the "hub" height

        const outerWheel = Resources.getSubTexture('spritesheet', 831, 425,699, 450);
        this.outerWheelSprite = new PIXI.Sprite(outerWheel);
        this.outerWheelSprite.scale.set(1.3);
        
        // Anchor at center (0.5, 0.5) for rotation
        this.outerWheelSprite.anchor.set(0.5);
        this.outerWheelSprite.x = -190;
        this.outerWheelSprite.y = -360; // Adjust this to match the "hub" height

// In your constructor, initialize a counter
this.waterTimer = 0;
         const water = Resources.getSubTexture('spritesheet', 3700, 0,340, 600);
        this.waterSprite = new PIXI.Sprite(water);
        this.waterSprite.scale.set(2);
        this.waterSprite.zIndex= 6;
        
        // Anchor at center (0.5, 0.5) for rotation
        this.waterSprite.anchor.set(0.5,0);
        this.waterSprite.x = -340;
        this.waterSprite.y =-950;
        // Add to container
        this.addChild(this.baseSprite);
        this.addChild(this.innerWheelSprite);
        this.addChild(this.outerWheelSprite);
        this.addChild(this.waterSprite);
    }
    



// In your update(delta) function
update(delta) {
    this.innerWheelSprite.rotation -= 0.007 * delta;
    this.outerWheelSprite.rotation -= 0.01 * delta;

    // 1. Increment the timer
    this.waterTimer += 0.05 * delta;

    // 2. Calculate new scale
    // This oscillates scale.y between ~1.8 and ~2.2
    const baseScale = 2;
    const variation = Math.sin(this.waterTimer) * 0.05;
    this.waterSprite.scale.y = baseScale + variation;
}
}
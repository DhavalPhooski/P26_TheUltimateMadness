import * as PIXI from 'pixi.js';
import { Resources } from '../ResourceManager';

export class BaseClouds extends PIXI.Container {
    constructor() {
        super();

        // 1. BASE (Static)
        // Coords: x=831, y=875, w=699, h=949
        const baseCloud = Resources.getSubTexture('spritesheet', 2100, 0, 1525, 425);
        this.baseSprite = new PIXI.Sprite(baseCloud);
        
        // Anchor at bottom-center (0.5, 1.0)
        this.baseSprite.anchor.set(0.5, 1);
        this.baseSprite.x = 0;
        this.baseSprite.y = 0;
            //   this.wingsSprite.scale.set(2);



        // Add to container
        this.addChild(this.baseSprite);
    }

    // update(delta) {
    //     this.wingsSprite.rotation += 0.01 * delta;
    // }
}
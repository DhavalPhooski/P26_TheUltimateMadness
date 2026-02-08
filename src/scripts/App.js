import * as PIXI from 'pixi.js';
import { Resources } from './ResourceManager';
import { Windmill } from './objects/Windmill';
import { BaseClouds } from './objects/BaseClouds';
import { FullWaterMill } from './objects/FullWaterMill';

export class PixiApp {
    constructor(containerId) {
        // We save the ID to use it later
        this.containerId = containerId;
        this.logicalWidth = 1920; 

        // Start the async initialization
        this._init();
    }

async _init() {
        const container = document.getElementById(this.containerId);
        if (!container) {
            console.error("Pixi Container not found!");
            return;
        }

        this.app = new PIXI.Application();

        // 1. Initialize Pixi to match the container's dimensions (which we'll set to 300vh in CSS)
        await this.app.init({
            background: '#87CEEB',
            resizeTo: container, // Crucial: Resize to the tall div, not the window
            antialias: true,
            autoDensity: true,
            resolution: window.devicePixelRatio || 1,
        });

        container.appendChild(this.app.canvas);

        this.world = new PIXI.Container();
        this.app.stage.addChild(this.world);

        await this.loadGame();
    }

    async loadGame() {
        try {
            // Load resources
            await Resources.loadAll();

            // Create World Objects
            this.baseClouds = new BaseClouds();
            this.world.addChild(this.baseClouds);
            this.windmill = new Windmill();
            this.world.addChild(this.windmill);
            this.watermill = new FullWaterMill();
            this.world.addChild(this.watermill);


            // Setup Resize
            window.addEventListener('resize', this.onResize.bind(this));
            this.onResize(); // Initial scaling

            // Start Loop
            this.app.ticker.add((ticker) => {
                // In v8, ticker is passed as an object. 
                // Use ticker.deltaTime for smooth animation
                this.windmill.update(ticker.deltaTime);
                this.watermill.update(ticker.deltaTime);
                
            });

        } catch (error) {
            console.error("Game Load Failed:", error);
        }
    }

    onResize() {
        const screenW = window.innerWidth;
        const screenH = window.innerHeight;

        // Scale Logic
        const scale = screenW / this.logicalWidth;
        this.world.scale.set(scale);

        // Positioning Logic
        const heroSectionH = screenH / scale;
        const marginBytes = 10; 
        
        // Ensure windmill exists before trying to move it
        if (this.windmill) {
            this.windmill.scale.set(0.4);
            this.windmill.y = heroSectionH - 220;
            this.windmill.x = 300; 
            this.windmill.zIndex = 1;
        }
        if(this.baseClouds){
            this.baseClouds.y=heroSectionH;
            this.baseClouds.x = this.logicalWidth/2; 
            this.baseClouds.scale.set(1.4);
            this.baseClouds.zIndex = 2;
        }
        if(this.watermill){
                        this.watermill.scale.set(.5);
            this.watermill.y = heroSectionH - 220;
            this.watermill.x = this.logicalWidth-150; 
            this.watermill.zIndex = 1;
        }
    }
}
        // const screenW = window.innerWidth;
        // const screenH = window.innerHeight*3;
        // const heroSectionH = window.innerHeight;
        // // Scale Logic
        // const scale = screenW / this.logicalWidth;
        // this.world.scale.set(scale);

        // // Positioning Logic
        // const logicalHeight = screenH / scale;
        // const marginBytes = 10; 
        
        // // Ensure windmill exists before trying to move it
        // if (this.windmill) {
        //     this.windmill.scale.set(0.4);
        //     this.windmill.y = heroSectionH - 220;
        //     this.windmill.x = 300; 
        //     this.windmill.zIndex = 1;
        // }
        // if(this.baseClouds){
        //     this.baseClouds.y=heroSectionH;
        //     this.baseClouds.x = this.logicalWidth/2; 
        //     this.baseClouds.scale.set(1.4);
        //     this.baseClouds.zIndex = 2;
        // }
        // if(this.watermill){
        //                 this.watermill.scale.set(.5);
        //     this.watermill.y = heroSectionH - 220;
        //     this.watermill.x = this.logicalWidth-150; 
        //     this.watermill.zIndex = 1;
        // }
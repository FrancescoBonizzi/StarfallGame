import { Point } from "pixi.js";
import StarfallAssets from "../../assets/StarfallAssets.ts";
import Camera from "../../world/Camera.ts";
import BadGem from "../BadGem.ts";
import { createBadGem } from "../GemFactory.ts";
import IBadGemBatchGenerator from "./IBadGemBatchGenerator.ts";

// Game height, to convert a screen Y (0 = top) to a world Y (0 = bottom): worldY = screenY - GAME_H
const GAME_H = 480;

// Screen positions: 50px from the top and 80px from the bottom
const SCREEN_Y_TOP = 50;
const SCREEN_Y_BOTTOM = 400;

class BadGemScreenBorderStraightLineGenerator implements IBadGemBatchGenerator {
  private readonly _camera: Camera;
  private readonly _assets: StarfallAssets;

  constructor(camera: Camera, assets: StarfallAssets) {
    this._camera = camera;
    this._assets = assets;
  }

  generateGems(gemVelocityX: number): BadGem[] {
    const startX = this._camera.x + this._camera.width + 31;

    return [
      createBadGem(
        this._camera,
        this._assets,
        new Point(startX + 100, SCREEN_Y_TOP - GAME_H), // y = -430
        2,
        gemVelocityX,
      ),
      createBadGem(
        this._camera,
        this._assets,
        new Point(startX + 100, SCREEN_Y_BOTTOM - GAME_H), // y = -80
        2,
        gemVelocityX,
      ),
    ];
  }
}

export default BadGemScreenBorderStraightLineGenerator;

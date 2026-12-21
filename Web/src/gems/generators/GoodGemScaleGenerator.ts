import { Point } from "pixi.js";
import StarfallAssets from "../../assets/StarfallAssets.ts";
import IHasCollisionRectangle from "../../IHasCollisionRectangle.ts";
import Numbers from "../../services/Numbers.ts";
import Camera from "../../world/Camera.ts";
import { createGoodGem } from "../GemFactory.ts";
import GoodGem from "../GoodGem.ts";
import IGoodGemBatchGenerator from "./IGoodGemBatchGenerator.ts";

// Game height, to convert a screen Y (0 = top) to a world Y (0 = bottom): worldY = screenY - GAME_H
const GAME_H = 480;

// Starting screen Y for the diagonal
const SCREEN_Y_START = 70;

// Number of gems in the staircase
const GEM_COUNT = 8;

class GoodGemScaleGenerator implements IGoodGemBatchGenerator {
  private readonly _camera: Camera;
  private readonly _assets: StarfallAssets;
  private readonly _player: IHasCollisionRectangle;

  constructor(
    camera: Camera,
    assets: StarfallAssets,
    player: IHasCollisionRectangle,
  ) {
    this._camera = camera;
    this._assets = assets;
    this._player = player;
  }

  generateGems(gemVelocityX: number): GoodGem[] {
    const baseX = this._camera.x + this._camera.width + 31;
    let x = baseX;
    let y = SCREEN_Y_START - GAME_H; // -410

    const gems: GoodGem[] = [];

    for (let i = 0; i < GEM_COUNT; i++) {
      x += 200;
      // Per-gem random xSpeed (30-60 units/sec)
      const perGemXSpeed = gemVelocityX - Numbers.randomBetween(30, 60);
      gems.push(
        createGoodGem(
          this._camera,
          this._assets,
          new Point(x, y),
          this._player,
          Numbers.randomBetween(2, 4),
          perGemXSpeed,
        ),
      );
      y += 30; // step toward ground (Y increases toward ground)
    }

    return gems;
  }
}

export default GoodGemScaleGenerator;

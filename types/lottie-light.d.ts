/**
 * `lottie-web` types only its main entry. The light build is the same player
 * without the canvas and HTML renderers and without expressions, which is all
 * the preloader needs, so it is given the same types.
 */
declare module "lottie-web/build/player/lottie_light" {
  import type { LottiePlayer } from "lottie-web";

  const lottie: LottiePlayer;
  export default lottie;
}

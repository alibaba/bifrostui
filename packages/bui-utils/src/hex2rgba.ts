/*
 * @Author: @跃知
 * @Date: 2021-12-30 20:30:48
 * @LastEditors: @跃知
 * @LastEditTime: 2021-12-30 20:35:26
 * @Description: 颜色处理
 */
const convertHexToRGBA = (hexCode: string, opacity?: number) => {
  let hex = hexCode.replace('#', '');

  if (hex.length === 3 || hex.length === 4) {
    hex = hex
      .split('')
      .map((char) => `${char}${char}`)
      .join('');
  }

  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  // #RRGGBBAA carries its own alpha. An explicit opacity still wins, which
  // keeps callers that pass a fixed opacity for borders or backgrounds.
  let a = hex.length === 8 ? parseInt(hex.substring(6, 8), 16) / 255 : 1;

  if (opacity !== undefined) {
    a = opacity;
    /* Backward compatibility for whole number based opacity values. */
    if (opacity > 1 && opacity <= 100) {
      a = opacity / 100;
    }
  }

  return `rgba(${r},${g},${b},${a})`;
};

export default convertHexToRGBA;

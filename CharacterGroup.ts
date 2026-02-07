import { ISortable } from "./ISortable";

export class CharacterGroup implements ISortable {
  constructor(public data: string) {}

  get length(): number {
    return this.data.length;
  }

 compare(leftPos: number, rightPos: number): boolean {
  return this.data[leftPos].toLowerCase() > this.data[rightPos].toLowerCase();
}

  swap(leftPos: number, rightPos: number): void {
    const chars = this.data.split("");

    const temp = chars[leftPos];
    chars[leftPos] = chars[rightPos];
    chars[rightPos] = temp;

    this.data = chars.join("");
  }
}
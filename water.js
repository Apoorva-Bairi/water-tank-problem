
function calculateWater(heights) {
  if (
    !Array.isArray(heights) ||
    !heights.every(
      (height) => Number.isSafeInteger(height) && height >= 0
    )
  ) {
    throw new Error(
      "Block heights must be non-negative integers."
    );
  }

  const water = new Array(heights.length).fill(0);

  let left = 0;
  let right = heights.length - 1;
  let leftMax = 0;
  let rightMax = 0;
  let total = 0;

  while (left <= right) {
    if (heights[left] <= heights[right]) {
      leftMax = Math.max(leftMax, heights[left]);
      water[left] = leftMax - heights[left];
      total += water[left];
      left++;
    } else {
      rightMax = Math.max(rightMax, heights[right]);
      water[right] = rightMax - heights[right];
      total += water[right];
      right--;
    }
  }

  return { total, water };
}

// Export for Node.js automated testing.
if (typeof module !== "undefined" && module.exports) {
  module.exports = { calculateWater };
}

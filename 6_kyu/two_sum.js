function twoSum(nums, target) {
  let numsMap = new Map()

  for (let i = 0; i < nums.length; i++) {
    let num = nums[i]
    if (numsMap.has(target - num)) return [numsMap.get(target - num), i]
    else numsMap.set(num, i)
  }

  return [];
}
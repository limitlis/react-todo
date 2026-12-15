// A todo without a priority counts as medium.
export const PRIORITY_RANK = { high: 3, medium: 2, low: 1 };
export const priorityRank = (todo) => PRIORITY_RANK[todo.priority] ?? PRIORITY_RANK.medium;

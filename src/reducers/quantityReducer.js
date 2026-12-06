export function quantityReducer(quantity, action) {
    switch (action.type) {
        case "added":
            return quantity + action.amount;
        case "removed":
            return Math.max(0, quantity - 1);
        case "cleared":
            return 0;
        default:
            throw new Error(`Неизвестное действие: ${action.type}`);
    }
}

import { createContext, useContext, useReducer } from "react";
import { quantityReducer } from "../reducers/quantityReducer";

const CartContext = createContext(null);

function Product() {
    const { dispatch } = useContext(CartContext);
    return (
        <div>
            <h3>Блокнот</h3>
            <button onClick={() => dispatch({ type: "added", amount: 1 })}>
                Добавить в корзину
            </button>
        </div>
    );
}

function CartSummary() {
    const { quantity, dispatch } = useContext(CartContext);
    return (
        <>
            <p aria-live="polite">Блокнотов в корзине: {quantity}</p>
            <button
                disabled={quantity === 0}
                onClick={() => dispatch({ type: "cleared" })}
            >
                Очистить корзину
            </button>
        </>
    );
}

function Shop() {
    return (
        <div className="grid gap-3 sm:grid-cols-2">
            <Product />
            <CartSummary />
        </div>
    );
}

export function SharedCartDemo() {
    const [quantity, dispatch] = useReducer(quantityReducer, 0);

    return (
        <section>
            <h2>useReducer + useContext · Общая корзина</h2>
            <CartContext.Provider value={{ quantity, dispatch }}>
                <Shop />
            </CartContext.Provider>
        </section>
    );
}

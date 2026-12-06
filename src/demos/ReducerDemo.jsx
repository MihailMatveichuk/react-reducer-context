import { useReducer } from "react";
import { quantityReducer } from "../reducers/quantityReducer";

export function ReducerDemo() {
    const [quantity, dispatch] = useReducer(quantityReducer, 0);

    return (
        <section>
            <h2>useReducer · Количество товара</h2>
            <p>Единиц в заказе: {quantity}</p>
            <button onClick={() => dispatch({ type: "added", amount: 3 })}>Добавить три</button>
            <button onClick={() => dispatch({ type: "removed" })}>Убрать одну</button>
            <button onClick={() => dispatch({ type: "cleared" })}>Очистить</button>
        </section>
    );
}

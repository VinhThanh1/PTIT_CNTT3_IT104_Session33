import type { Product } from '../../interface/interface';
import { data } from '../../components/ProductList';

const initialState: Product[] = [

];
interface Action {
    type: string;
    payload: any;
}
export const reducerCart = (state = initialState, action: Action) => {
    switch (action.type) {
        // định nghĩa case "ADD"
        /**
         * check xem giỏ hàng đã có sản phẩm thêm vào chưa dựa id
         * nếu tồn tại thì cộng + quantity
         * nếu không thì tạo {} mới
         * return về state sau khi đã thay đổi
         */
        case 'ADD': {
            console.log('payload = ', action.payload);
            const newState = [...state];
            // kiểm tra xem sản phẩm có tồn tại hay không
            const cartItem = newState.find((e) => e.id === action.payload.id);
            // có thì phải thay đối quantity
            if (cartItem) {
                cartItem.quantity += action.payload.quantity;
            } else {
                // tìm sản phẩm thông qua id
                newState.push(action.payload);
            }
            return newState;
        }
        case "DELETE": {
            const newState = state.filter(item => item.id !== action.payload)
            return newState;
        }

        case "UPDATE": {
            const newState = state.map(item =>
                item.id === action.payload.id
                    ? { ...item, quantity: action.payload.quantity }
                    : item
            );
            return newState;
        }

        default:
            return state;
    }
};
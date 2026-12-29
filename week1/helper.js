export const formatVND = (amount) => `${amount.toLocaleString("vi-VN")}đ`;
export const add = (a,b) => a + b;
export const calcCartTotal = (cart) => {
	const [first, second] = cart;
    return formatVND(add(first.price, second.price));
}